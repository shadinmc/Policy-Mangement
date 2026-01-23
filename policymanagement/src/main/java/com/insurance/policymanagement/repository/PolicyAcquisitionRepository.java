package com.insurance.policymanagement.repository;

import com.insurance.policymanagement.model.PolicyAcquisition;
import org.springframework.data.mongodb.repository.MongoRepository;

import java.util.List;
import java.util.Optional;

public interface PolicyAcquisitionRepository
        extends MongoRepository<PolicyAcquisition, String> {

    List<PolicyAcquisition> findByUserId(String userId);

    Optional<PolicyAcquisition> findByUserIdAndPolicyId(
            String userId,
            String policyId
    );
}
