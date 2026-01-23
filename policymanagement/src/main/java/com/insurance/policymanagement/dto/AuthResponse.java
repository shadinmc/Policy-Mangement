package com.insurance.policymanagement.dto;

import com.insurance.policymanagement.model.Role;
import lombok.AllArgsConstructor;
import lombok.Data;

@Data
@AllArgsConstructor
public class AuthResponse {

    private String userId;
    private String username;
    private Role role;
}
