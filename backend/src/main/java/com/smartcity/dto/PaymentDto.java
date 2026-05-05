package com.smartcity.dto;

import com.smartcity.model.Payment;
import jakarta.validation.constraints.*;
import lombok.*;
import java.math.BigDecimal;
import java.time.LocalDateTime;

public class PaymentDto {

    @Data
    public static class Request {
        @NotNull private Payment.BillType billType;
        @NotNull @DecimalMin("1.0") private BigDecimal amount;
    }

    @Data @Builder @AllArgsConstructor @NoArgsConstructor
    public static class Response {
        private Long id;
        private Payment.BillType billType;
        private BigDecimal amount;
        private Payment.PaymentStatus status;
        private String transactionId;
        private String userName;
        private LocalDateTime createdAt;
    }
}
