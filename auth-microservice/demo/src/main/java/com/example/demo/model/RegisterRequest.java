package com.example.demo.model;

import java.util.UUID;

public class RegisterRequest {

    private String name;
    private String email;
    private String password;
    private String role;

    public RegisterRequest(String password, String role, String name, String email) {
        this.password = password;
        this.role = role;
        this.name = name;
        this.email = email;
    }

    public RegisterRequest() {
    }

    public String getEmail() {
        return email;
    }

    public void setEmail(String email) {
        this.email = email;
    }

    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }

    public String getRole() {
        return role;
    }

    public void setRole(String role) {
        this.role = role;
    }


    public String getPassword() {
        return password;
    }

    public void setPassword(String password) {
        this.password = password;
    }
}
