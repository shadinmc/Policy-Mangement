package com.insurance.policymanagement.service;

import com.insurance.policymanagement.exception.*;
import com.insurance.policymanagement.model.*;
import com.insurance.policymanagement.repository.*;
import lombok.RequiredArgsConstructor;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class PolicyServiceImpl implements PolicyService {

    private static final Logger log =
            LoggerFactory.getLogger(PolicyServiceImpl.class);

    private final PolicyRepository policyRepository;
    private final UserRepository userRepository;

    private void validateAdmin(String adminId) {
        User user = userRepository.findById(adminId)
                .orElseThrow(() -> new ResourceNotFoundException("Admin not found"));

        if (user.getRole() != Role.ADMIN) {
            throw new UnauthorizedException("Admin access required");
        }
    }

    @Override
    public Policy createPolicy(String adminId, Policy policy) {

        validateAdmin(adminId);

        if (policyRepository.findByPolicyNumber(
                policy.getPolicyNumber()).isPresent()) {

            log.warn("Duplicate policy number attempted: {}",
                    policy.getPolicyNumber());

            throw new DuplicatePolicyException(
                    "Policy number already exists");
        }

        Policy saved = policyRepository.save(policy);

        log.info("Policy created successfully: {}",
                saved.getPolicyNumber());

        return saved;
    }

    @Override
    public Policy updatePolicy(
            String adminId,
            String policyId,
            Policy policy) {

        validateAdmin(adminId);

        Policy existing = policyRepository.findById(policyId)
                .orElseThrow(() ->
                        new ResourceNotFoundException("Policy not found"));

        existing.setPolicyNumber(policy.getPolicyNumber());
        existing.setInsuranceName(policy.getInsuranceName());
        existing.setPolicyType(policy.getPolicyType());
        existing.setPrice(policy.getPrice());
        existing.setDetails(policy.getDetails());

        log.info("Policy updated: {}", existing.getPolicyNumber());

        return policyRepository.save(existing);
    }

    @Override
    public void deletePolicy(String adminId, String policyId) {

        validateAdmin(adminId);

        Policy policy = policyRepository.findById(policyId)
                .orElseThrow(() ->
                        new ResourceNotFoundException("Policy not found"));

        policyRepository.delete(policy);

        log.info("Policy deleted: {}", policy.getPolicyNumber());
    }

    @Override
    public List<Policy> getAllPolicies() {
        return policyRepository.findAll();
    }

    @Override
    public Policy getPolicyById(String id) {
        return policyRepository.findById(id)
                .orElseThrow(() ->
                        new ResourceNotFoundException("Policy not found"));
    }
}
