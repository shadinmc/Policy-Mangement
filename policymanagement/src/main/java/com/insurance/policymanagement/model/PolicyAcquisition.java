package com.insurance.policymanagement.model;

import lombok.*;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;

import java.time.LocalDateTime;

@Document(collection = "policy_acquisitions")
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class PolicyAcquisition {

    @Id
    private String id;

    private String userId;

    private String policyId;

    private LocalDateTime acquiredDate;
}
