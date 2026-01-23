package com.insurance.policymanagement.repository;

import com.insurance.policymanagement.model.Role;
import com.insurance.policymanagement.model.User;
import org.springframework.data.mongodb.repository.MongoRepository;

import java.util.List;
import java.util.Optional;

public interface UserRepository extends MongoRepository<User, String> {

    Optional<User> findByUsername(String username);
    List<User> findByRole(Role role);

}
