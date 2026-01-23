package com.insurance.policymanagement.service;

import com.insurance.policymanagement.model.Policy;

import java.util.List;

public interface PolicyService {

    Policy createPolicy(String adminId, Policy policy);

    Policy updatePolicy(String adminId, String policyId, Policy policy);

    void deletePolicy(String adminId, String policyId);

    List<Policy> getAllPolicies();

    Policy getPolicyById(String id);
}
