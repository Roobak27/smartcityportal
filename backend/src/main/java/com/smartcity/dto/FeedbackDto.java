package com.smartcity.dto;

import jakarta.validation.constraints.*;
import lombok.*;
import java.time.LocalDateTime;

public class FeedbackDto {

    @Data
    public static class Request {
        @NotBlank private String message;
        @Min(1) @Max(5) private int rating;
    }

    @Data @Builder @AllArgsConstructor @NoArgsConstructor
    public static class Response {
        private Long id;
        private String message;
        private int rating;
        private String userName;
        private LocalDateTime createdAt;
    }
}
