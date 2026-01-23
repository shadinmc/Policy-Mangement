package com.insurance.policymanagement.controller;

import com.insurance.policymanagement.model.Policy;
import com.insurance.policymanagement.service.PolicyAcquisitionService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api")
@RequiredArgsConstructor
public class PolicyAcquisitionController {

    private final PolicyAcquisitionService acquisitionService;

    // CUSTOMER
    @PostMapping("/acquire")
    public String acquirePolicy(
            @RequestParam String userId,
            @RequestParam String policyId) {

        acquisitionService.acquirePolicy(userId, policyId);
        return "Policy acquired successfully";
    }

    // CUSTOMER
    @GetMapping("/my-policies/{userId}")
    public List<Policy> getMyPolicies(
            @PathVariable String userId) {

        return acquisitionService.getMyPolicies(userId);
    }

    // ADMIN
    @GetMapping("/admin/customer-policies/{customerId}")
    public List<Policy> getCustomerPolicies(
            @PathVariable String customerId) {

        return acquisitionService.getCustomerPolicies(customerId);
    }
}
