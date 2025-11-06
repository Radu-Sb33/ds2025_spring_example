package com.example.demo.config;

// Eliminăm importurile de 'io.jsonwebtoken.Claims'
import jakarta.servlet.FilterChain;
import jakarta.servlet.ServletException;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.authority.SimpleGrantedAuthority;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Component;
import org.springframework.web.filter.OncePerRequestFilter;

import java.io.IOException;
import java.util.Collections;
import java.util.List;

@Component
public class JwtRequestFilter extends OncePerRequestFilter {


    public JwtRequestFilter() {

    }

    @Override
    protected void doFilterInternal(HttpServletRequest request, HttpServletResponse response, FilterChain filterChain)
            throws ServletException, IOException {


        final String userId = request.getHeader("UserId");
        final String role = request.getHeader("Role");


        if (userId != null && role != null && SecurityContextHolder.getContext().getAuthentication() == null) {
            try {

                List<SimpleGrantedAuthority> authorities = Collections.singletonList(new SimpleGrantedAuthority("ROLE_" + role));


                UsernamePasswordAuthenticationToken authToken = new UsernamePasswordAuthenticationToken(userId, null, authorities);


                SecurityContextHolder.getContext().setAuthentication(authToken);

            } catch (Exception e) {
                logger.warn("Eroare la setarea autentificarii din headerele Traefik: " + e.getMessage());
            }
        }


        filterChain.doFilter(request, response);
    }
}