package com.smartcity.controller;

import com.smartcity.dto.FeedbackDto;
import com.smartcity.service.FeedbackService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/v1/feedback")
@RequiredArgsConstructor
public class FeedbackController {

    private final FeedbackService feedbackService;

    @PostMapping
    public ResponseEntity<FeedbackDto.Response> submit(
            @Valid @RequestBody FeedbackDto.Request request, Authentication auth) {
        return ResponseEntity.ok(feedbackService.submit(request, auth.getName()));
    }

    @GetMapping
    public ResponseEntity<List<FeedbackDto.Response>> getAll() {
        return ResponseEntity.ok(feedbackService.getAll());
    }

    @GetMapping("/rating")
    public ResponseEntity<Map<String, Double>> averageRating() {
        return ResponseEntity.ok(Map.of("average", feedbackService.getAverageRating()));
    }
}
