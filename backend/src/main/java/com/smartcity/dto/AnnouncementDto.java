package com.smartcity.dto;

import jakarta.validation.constraints.NotBlank;
import lombok.*;
import java.time.LocalDateTime;

public class AnnouncementDto {

    @Data
    public static class Request {
        @NotBlank private String title;
        @NotBlank private String content;
    }

    @Data @Builder @AllArgsConstructor @NoArgsConstructor
    public static class Response {
        private Long id;
        private String title;
        private String content;
        private String adminName;
        private LocalDateTime createdAt;
    }
}
