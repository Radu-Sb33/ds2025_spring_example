package com.example.demo.controller;

import com.example.demo.config.JWTUtil;
import com.example.demo.model.AuthResponse;
import com.example.demo.model.LoginRequest;
import com.example.demo.model.RegisterRequest;
import com.example.demo.service.AuthService;
import io.jsonwebtoken.Claims;
import jakarta.validation.ValidationException;
import org.apache.catalina.User;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.*;

import java.util.UUID;

@RestController
@RequestMapping("/auth")
@CrossOrigin("http://localhost:3000")
public class AuthController {
    private final AuthService authService;
    private final JWTUtil jwtUtil;

    public AuthController(AuthService authService, JWTUtil jwtUtil) {
        this.authService = authService;
        this.jwtUtil = jwtUtil;
    }

    @PostMapping("/register")
    public ResponseEntity<AuthResponse> register(@RequestBody RegisterRequest request) {
        System.out.println("am ajuns in auth controleeeeeeeeeerrrr");
        return ResponseEntity.ok(authService.register(request));
    }

    @PostMapping("/login")
    public ResponseEntity<AuthResponse> login(@RequestBody LoginRequest request) {
        return ResponseEntity.ok(authService.login(request));
    }

    @GetMapping("/validate")
    public ResponseEntity<Void> validateToken(@RequestHeader("Authorization") String authHeader) {
        if (authHeader == null || !authHeader.startsWith("Bearer ")) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).build();
        }

        String token = authHeader.substring(7);

        try {
            // 1. APELEZI FUNCȚIA TA DE VALIDARE
            if (!jwtUtil.validateToken(token)) {
                return ResponseEntity.status(HttpStatus.UNAUTHORIZED).build();
            }

            // 2. Extragi datele (folosind altă funcție din JWTUtil)
            Claims claims = jwtUtil.extractAllClaims(token); // Fă-o publică
            UUID userId = UUID.fromString(claims.get("userId", String.class));
            String role = claims.get("role", String.class);

            if (userId == null || role == null) {
                return ResponseEntity.status(HttpStatus.UNAUTHORIZED).build();
            }

            // 3. Trimite headerele înapoi lui Traefik
            return ResponseEntity.ok()
                    .header("UserId", userId.toString())
                    .header("Role", role)
                    .build();

        } catch (Exception e) {
            // Token invalid (expirat, malformat, etc.)
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).build();
        }
    }
}
