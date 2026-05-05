package com.smartcity.service;

import com.smartcity.dto.FeedbackDto;
import com.smartcity.exception.ResourceNotFoundException;
import com.smartcity.model.Feedback;
import com.smartcity.model.User;
import com.smartcity.repository.FeedbackRepository;
import com.smartcity.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
@RequiredArgsConstructor
public class FeedbackService {

    private final FeedbackRepository feedbackRepository;
    private final UserRepository userRepository;

    public FeedbackDto.Response submit(FeedbackDto.Request request, String email) {
        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new ResourceNotFoundException("User not found"));
        Feedback feedback = Feedback.builder()
                .message(request.getMessage())
                .rating(request.getRating())
                .user(user)
                .build();
        return toResponse(feedbackRepository.save(feedback));
    }

    public List<FeedbackDto.Response> getAll() {
        return feedbackRepository.findAll().stream().map(this::toResponse).toList();
    }

    public Double getAverageRating() {
        return feedbackRepository.averageRating();
    }

    private FeedbackDto.Response toResponse(Feedback f) {
        return FeedbackDto.Response.builder()
                .id(f.getId()).message(f.getMessage()).rating(f.getRating())
                .userName(f.getUser().getName()).createdAt(f.getCreatedAt())
                .build();
    }
}
