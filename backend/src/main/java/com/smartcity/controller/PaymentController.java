package com.smartcity.controller;

import com.smartcity.dto.PaymentDto;
import com.smartcity.service.PaymentService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/v1/payments")
@RequiredArgsConstructor
public class PaymentController {

    private final PaymentService paymentService;

    @PostMapping
    public ResponseEntity<PaymentDto.Response> pay(
            @Valid @RequestBody PaymentDto.Request request, Authentication auth) {
        return ResponseEntity.ok(paymentService.pay(request, auth.getName()));
    }

    @GetMapping("/my")
    public ResponseEntity<List<PaymentDto.Response>> myPayments(Authentication auth) {
        return ResponseEntity.ok(paymentService.getMyPayments(auth.getName()));
    }
}
