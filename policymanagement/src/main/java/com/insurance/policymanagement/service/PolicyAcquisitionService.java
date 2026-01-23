package com.insurance.policymanagement.service;

import com.insurance.policymanagement.model.Policy;
import com.insurance.policymanagement.model.User;

import java.util.List;

public interface PolicyAcquisitionService {

    void acquirePolicy(String userId, String policyId);

    List<Policy> getMyPolicies(String userId);

    List<Policy> getCustomerPolicies(String customerId);

    List<User> getAllCustomers();

}
