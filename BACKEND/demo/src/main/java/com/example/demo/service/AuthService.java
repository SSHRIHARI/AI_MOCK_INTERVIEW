package com.example.demo.service;

import java.nio.charset.StandardCharsets;
import java.util.Base64;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.example.demo.config.JwtUtil;
import com.example.demo.model.User;
import com.example.demo.repository.UserRepository;

@Service
public class AuthService {

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private JwtUtil jwtUtil;

    // 🔐 SIMPLE ENCODER (temporary - for demo only)
    private String encodePassword(String password) {
        return Base64.getEncoder()
                .encodeToString(password.getBytes(StandardCharsets.UTF_8));
    }

    // 🔐 REGISTER
    public User register(User user) {

        // ✅ check if email already exists
        if (userRepository.findByEmail(user.getEmail()).isPresent()) {
            throw new RuntimeException("Email already exists");
        }

        // ✅ encode password before saving
        user.setPassword(encodePassword(user.getPassword()));

        return userRepository.save(user);
    }

    // 🔐 LOGIN
    public String login(String email, String password) {

        // ✅ check if user exists
        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found"));

        // ✅ compare encoded password
        String encodedInputPassword = encodePassword(password);

        if (!user.getPassword().equals(encodedInputPassword)) {
            throw new RuntimeException("Invalid password");
        }

        // ✅ generate JWT token
        return jwtUtil.generateToken(email);
    }
}