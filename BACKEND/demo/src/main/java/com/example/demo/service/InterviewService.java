package com.example.demo.service;

import java.util.Arrays;
import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

@Service
public class InterviewService {

    @Autowired
    private AIService aiService; // ✅ added

    public List<String> startInterview(String role) {

        if (role.equalsIgnoreCase("java")) {
            return Arrays.asList(
                    "What is Java?",
                    "Explain OOP concepts",
                    "What is JVM?",
                    "What is Spring Boot?"
            );
        }

        else if (role.equalsIgnoreCase("python")) {
            return Arrays.asList(
                    "What is Python?",
                    "Explain list vs tuple",
                    "What is Django?",
                    "What is Flask?"
            );
        }

        else {
            return Arrays.asList(
                    "Tell me about yourself",
                    "Why should we hire you?",
                    "What are your strengths?"
            );
        }
    }

    // ✅ UPDATED METHOD (AI-based)
    public String evaluateAnswer(String question, String answer) {
        return aiService.evaluate(question, answer);
    }
}