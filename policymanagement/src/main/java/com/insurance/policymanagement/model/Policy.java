package com.insurance.policymanagement.model;

import jakarta.validation.constraints.NotBlank;
import lombok.*;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;

@Document(collection = "policies")
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Policy {

    @Id
    private String id;

    @NotBlank
    private String policyNumber;

    @NotBlank
    private String insuranceName;

    @NotBlank
    private String policyType;

    @NotBlank
    private String price;

    private String details;
}
