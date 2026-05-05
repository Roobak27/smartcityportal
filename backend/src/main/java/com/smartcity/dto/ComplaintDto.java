package com.smartcity.dto;

import com.smartcity.model.Complaint;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.*;
import java.time.LocalDateTime;

public class ComplaintDto {

    @Data
    public static class Request {
        @NotBlank private String title;
        @NotBlank private String description;
        @NotNull private Complaint.Category category;
        private String address;
        private String imageUrl;
        private String audioUrl;
    }

    @Data @Builder @AllArgsConstructor @NoArgsConstructor
    public static class Response {
        private Long id;
        private String title;
        private String description;
        private Complaint.Category category;
        private Complaint.Status status;
        private String imageUrl;
        private String audioUrl;
        private String address;
        private Long userId;
        private String userName;
        private LocalDateTime createdAt;
        private LocalDateTime updatedAt;
    }

    @Data
    public static class StatusUpdate {
        @NotNull private Complaint.Status status;
    }
}
