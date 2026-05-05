package com.smartcity.service;

import com.smartcity.dto.PaymentDto;
import com.smartcity.exception.ResourceNotFoundException;
import com.smartcity.model.Payment;
import com.smartcity.model.User;
import com.smartcity.repository.PaymentRepository;
import com.smartcity.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
@RequiredArgsConstructor
public class PaymentService {

    private final PaymentRepository paymentRepository;
    private final UserRepository userRepository;

    public PaymentDto.Response pay(PaymentDto.Request request, String email) {
        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new ResourceNotFoundException("User not found"));
        Payment payment = Payment.builder()
                .billType(request.getBillType())
                .amount(request.getAmount())
                .status(Payment.PaymentStatus.SUCCESS) // simulated
                .user(user)
                .build();
        return toResponse(paymentRepository.save(payment));
    }

    public List<PaymentDto.Response> getMyPayments(String email) {
        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new ResourceNotFoundException("User not found"));
        return paymentRepository.findByUserIdOrderByCreatedAtDesc(user.getId())
                .stream().map(this::toResponse).toList();
    }

    public List<PaymentDto.Response> getAll() {
        return paymentRepository.findAllByOrderByCreatedAtDesc()
                .stream().map(this::toResponse).toList();
    }

    private PaymentDto.Response toResponse(Payment p) {
        return PaymentDto.Response.builder()
                .id(p.getId()).billType(p.getBillType()).amount(p.getAmount())
                .status(p.getStatus()).transactionId(p.getTransactionId())
                .userName(p.getUser().getName()).createdAt(p.getCreatedAt())
                .build();
    }
}
