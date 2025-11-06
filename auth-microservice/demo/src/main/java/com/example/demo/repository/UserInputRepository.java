package com.example.demo.repository;

import com.example.demo.entity.UserInput;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;
import java.util.UUID;

@Repository
public interface UserInputRepository extends JpaRepository<UserInput, UUID> {

    Optional<UserInput> findByEmail(String email);
}
