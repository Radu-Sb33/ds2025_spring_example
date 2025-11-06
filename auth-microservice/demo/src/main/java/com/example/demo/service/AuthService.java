package com.example.demo.service;

import com.example.demo.config.JWTUtil;
import com.example.demo.entity.UserInput;
import com.example.demo.model.*;
import com.example.demo.repository.UserInputRepository;
import com.example.demo.validators.EmailValidator;
import com.example.demo.validators.PasswordValidator;
import org.springframework.http.HttpEntity;
import org.springframework.http.HttpHeaders;
import org.springframework.http.MediaType;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;

import java.util.Map;
import java.util.UUID;

@Service
public class AuthService {

    private final UserInputRepository userInputRepository;
    private final JWTUtil jwtUtil;
    private final BCryptPasswordEncoder encoder = new BCryptPasswordEncoder();
    private final RestTemplate restTemplate;

    public AuthService(UserInputRepository userInputRepository, JWTUtil jwtUtil, RestTemplate restTemplate) {
        this.userInputRepository = userInputRepository;
        this.jwtUtil = jwtUtil;
        this.restTemplate = restTemplate;
    }

    public AuthResponse register(RegisterRequest request) {
        System.out.println("Register request ::::::::::::::::::::::::::::::::::"+ request);
        if (userInputRepository.findByEmail(request.getEmail()).isPresent()) {
            throw new RuntimeException("Email already exists");
        }

        UUID userId;
        try {

            String userMicroserviceUrl = "http://traefik:80/users";

            Map<String, String> userRequest = Map.of(
                    "name", request.getName(),
                    "address", request.getEmail(),
                    "role", request.getRole()
            );


            HttpHeaders headers = new HttpHeaders();
            headers.setContentType(MediaType.APPLICATION_JSON);
            headers.set("intern", "true");


            HttpEntity<Map<String, String>> entity = new HttpEntity<>(userRequest, headers);


            userId = restTemplate.postForObject(userMicroserviceUrl, entity, UUID.class);


            if (userId == null) {
                throw new RuntimeException("User creation failed, received null ID from user-microservice.");
            }

        } catch (Exception e) {

            throw new RuntimeException("Error during user creation in user-microservice: " + e.getMessage());
        }


        EmailValidator.isValidEmail(request.getEmail());
        PasswordValidator.isValidPassword(request.getPassword());

        String hashedPassword = encoder.encode(request.getPassword());

        String role = request.getRole();
        if (role == null || (!role.equals("ADMIN") && !role.equals("CLIENT"))) {
            role = "CLIENT";
        }
        UserInput input = new UserInput(request.getEmail(), hashedPassword, userId, role);
        userInputRepository.save(input);

        return new AuthResponse(null, "User registered successfully", role);
    }

    public AuthResponse login(LoginRequest request) {
        UserInput input = userInputRepository.findByEmail(request.getEmail())
                .orElseThrow(() -> new RuntimeException("Invalid username or password"));

        if (!encoder.matches(request.getPassword(), input.getPassword())) {
            throw new RuntimeException("Invalid username or password");
        }


        String token = jwtUtil.generateToken(input);

        return new AuthResponse(token, "Login successful", input.getRole());
    }
}
