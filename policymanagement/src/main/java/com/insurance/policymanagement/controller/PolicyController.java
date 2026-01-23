package com.insurance.policymanagement.controller;

import com.insurance.policymanagement.model.Policy;
import com.insurance.policymanagement.service.PolicyService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/policies")
@RequiredArgsConstructor
public class PolicyController {

    private final PolicyService policyService;

    @PostMapping
    public Policy createPolicy(
            @RequestParam String adminId,
            @Valid @RequestBody Policy policy) {

        return policyService.createPolicy(adminId, policy);
    }

    @PutMapping("/{id}")
    public Policy updatePolicy(
            @RequestParam String adminId,
            @PathVariable String id,
            @Valid @RequestBody Policy policy) {

        return policyService.updatePolicy(adminId, id, policy);
    }

    @DeleteMapping("/{id}")
    public void deletePolicy(
            @RequestParam String adminId,
            @PathVariable String id) {

        policyService.deletePolicy(adminId, id);
    }

    @GetMapping
    public List<Policy> getAllPolicies() {
        return policyService.getAllPolicies();
    }

    @GetMapping("/{id}")
    public Policy getPolicy(@PathVariable String id) {
        return policyService.getPolicyById(id);
    }
}
