package com.example.demo.entity;

import jakarta.persistence.*;

import java.util.UUID;

@Entity
@Table(name = "auth")

public class UserInput {
    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    private UUID uuid;

    @Column(unique = true, nullable = false)
    private String email;

    @Column(nullable = false)
    private String password;

    @Column(nullable = false)
    private UUID userId;

    @Column(nullable = false)
    private String role;

    public UserInput(String email, String password, UUID userId, String role) {
        //this.uuid = uuid;
        this.email = email;
        this.password = password;
        this.userId = userId;
        this.role = role;
    }

    public UserInput(String email, String password, UUID userId) {
        this.email = email;
        this.password = password;
        this.userId = userId;
    }

    public UserInput() {
    }

    public String getRole() {
        return role;
    }

    public void setRole(String role) {
        this.role = role;
    }

    public UUID getUuid() {
        return uuid;
    }

    public void setUuid(UUID uuid) {
        this.uuid = uuid;
    }

    public String getEmail() {
        return email;
    }

    public void setEmail(String email) {
        this.email = email;
    }

    public String getPassword() {
        return password;
    }

    public void setPassword(String password) {
        this.password = password;
    }

    public UUID getUserId() {
        return userId;
    }

    public void setUserId(UUID userId) {
        this.userId = userId;
    }
}
