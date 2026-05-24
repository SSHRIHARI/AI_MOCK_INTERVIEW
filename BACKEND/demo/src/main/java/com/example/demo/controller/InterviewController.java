package com.example.demo.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.example.demo.service.InterviewService;

@RestController
@RequestMapping("/api/interview")
@CrossOrigin(origins = "*")
public class InterviewController {

    @Autowired
    private InterviewService interviewService;

    @GetMapping("/start")
    public List<String> startInterview(@RequestParam String role) {
        return interviewService.startInterview(role);
    }
    @PostMapping("/answer")
public String submitAnswer(@RequestParam String question,
                           @RequestParam String answer) {

    return interviewService.evaluateAnswer(question, answer);
}
}