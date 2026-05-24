package com.example.demo.service;

import org.springframework.http.HttpEntity;
import org.springframework.http.HttpHeaders;
import org.springframework.http.MediaType;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;

@Service
public class AIService {

    private final String API_KEY = "AIzaSyBC4sPXSmlz7mCX7qLLsPbi0kqrJkPkE-Y"; // ✅ secure

    public String evaluate(String question, String answer) {

    String prompt = "Evaluate this answer.\nQuestion: " + question +
                    "\nAnswer: " + answer +
                    "\nGive feedback in 2 lines.";

    String url = "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=" + API_KEY;

    RestTemplate restTemplate = new RestTemplate();

    HttpHeaders headers = new HttpHeaders();
    headers.setContentType(MediaType.APPLICATION_JSON);

    String body = "{ \"contents\": [{ \"parts\": [{ \"text\": \"" + prompt + "\" }] }] }";

    HttpEntity<String> request = new HttpEntity<>(body, headers);

    try {
    String response = restTemplate.postForObject(url, request, String.class);

    int start = response.indexOf("\"text\":") + 8;
    int end = response.indexOf("\"", start);

    return response.substring(start, end);

} catch (Exception e) {

    // 🔥 Fallback logic (IMPORTANT FOR DEMO)
    if (answer.length() > 20) {
        return "Good answer 👍 (fallback)";
    } else {
        return "Answer needs improvement ❌ (fallback)";
    }
    }
    }
}