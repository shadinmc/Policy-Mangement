package com.insurance.policymanagement.repository;

import com.insurance.policymanagement.model.Policy;
import org.springframework.data.mongodb.repository.MongoRepository;

import java.util.Optional;

public interface PolicyRepository extends MongoRepository<Policy, String> {

    Optional<Policy> findByPolicyNumber(String policyNumber);
}
