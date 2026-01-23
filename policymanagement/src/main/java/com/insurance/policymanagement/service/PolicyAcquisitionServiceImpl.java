package com.insurance.policymanagement.service;

import com.insurance.policymanagement.exception.*;
import com.insurance.policymanagement.model.*;
import com.insurance.policymanagement.repository.*;
import lombok.RequiredArgsConstructor;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class PolicyAcquisitionServiceImpl
        implements PolicyAcquisitionService {

    private static final Logger log =
            LoggerFactory.getLogger(PolicyAcquisitionServiceImpl.class);

    private final PolicyAcquisitionRepository acquisitionRepository;
    private final PolicyRepository policyRepository;
    private final UserRepository userRepository;

    @Override
    public void acquirePolicy(String userId, String policyId) {

        User user = userRepository.findById(userId)
                .orElseThrow(() ->
                        new ResourceNotFoundException("User not found"));

        if (user.getRole() != Role.CUSTOMER) {
            throw new UnauthorizedException("Only customers can acquire policies");
        }

        policyRepository.findById(policyId)
                .orElseThrow(() ->
                        new ResourceNotFoundException("Policy not found"));

        if (acquisitionRepository
                .findByUserIdAndPolicyId(userId, policyId)
                .isPresent()) {

            throw new DuplicatePolicyException(
                    "Policy already acquired by customer");
        }

        PolicyAcquisition acquisition =
                PolicyAcquisition.builder()
                        .userId(userId)
                        .policyId(policyId)
                        .acquiredDate(LocalDateTime.now())
                        .build();

        acquisitionRepository.save(acquisition);

        log.info("Policy {} acquired by user {}",
                policyId, userId);
    }

    @Override
    public List<Policy> getMyPolicies(String userId) {

        userRepository.findById(userId)
                .orElseThrow(() ->
                        new ResourceNotFoundException("User not found"));

        List<PolicyAcquisition> acquisitions =
                acquisitionRepository.findByUserId(userId);

        return acquisitions.stream()
                .map(a ->
                        policyRepository.findById(a.getPolicyId())
                                .orElse(null))
                .filter(p -> p != null)
                .collect(Collectors.toList());
    }

    @Override
    public List<Policy> getCustomerPolicies(String customerId) {
        return getMyPolicies(customerId);
    }

    @Override
    public List<User> getAllCustomers() {
        return userRepository.findByRole(Role.CUSTOMER);
    }

}
