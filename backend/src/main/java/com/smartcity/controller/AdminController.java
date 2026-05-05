package com.smartcity.controller;

import com.smartcity.dto.*;
import com.smartcity.model.*;
import com.smartcity.service.*;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;
import java.util.*;

@RestController
@RequestMapping("/api/v1/admin")
@PreAuthorize("hasAuthority('ROLE_ADMIN')")
@RequiredArgsConstructor
public class AdminController {

    private final ComplaintService complaintService;
    private final UserService userService;
    private final AnnouncementService announcementService;
    private final PaymentService paymentService;
    private final CityServiceManager cityServiceManager;

    // Complaints
    @GetMapping("/complaints")
    public ResponseEntity<List<ComplaintDto.Response>> getAllComplaints() {
        return ResponseEntity.ok(complaintService.getAll());
    }

    @PatchMapping("/complaints/{id}/status")
    public ResponseEntity<ComplaintDto.Response> updateStatus(
            @PathVariable Long id, @RequestBody ComplaintDto.StatusUpdate body) {
        return ResponseEntity.ok(complaintService.updateStatus(id, body.getStatus()));
    }

    // Users
    @GetMapping("/users")
    public ResponseEntity<List<UserDto>> getAllUsers() {
        return ResponseEntity.ok(userService.getAll());
    }

    @PatchMapping("/users/{id}/toggle")
    public ResponseEntity<Void> toggleUser(@PathVariable Long id) {
        userService.toggleActive(id);
        return ResponseEntity.noContent().build();
    }

    // Announcements
    @PostMapping("/announcements")
    public ResponseEntity<AnnouncementDto.Response> createAnnouncement(
            @Valid @RequestBody AnnouncementDto.Request request, Authentication auth) {
        return ResponseEntity.ok(announcementService.create(request, auth.getName()));
    }

    @DeleteMapping("/announcements/{id}")
    public ResponseEntity<Void> deleteAnnouncement(@PathVariable Long id) {
        announcementService.delete(id);
        return ResponseEntity.noContent().build();
    }

    // Payments
    @GetMapping("/payments")
    public ResponseEntity<List<PaymentDto.Response>> getAllPayments() {
        return ResponseEntity.ok(paymentService.getAll());
    }

    // City Services
    @PostMapping("/services")
    public ResponseEntity<CityService> createService(@RequestBody CityService service) {
        return ResponseEntity.ok(cityServiceManager.create(service));
    }

    @DeleteMapping("/services/{id}")
    public ResponseEntity<Void> deleteService(@PathVariable Long id) {
        cityServiceManager.delete(id);
        return ResponseEntity.noContent().build();
    }

    // Dashboard stats
    @GetMapping("/stats")
    public ResponseEntity<Map<String, Object>> stats() {
        Map<String, Object> stats = new HashMap<>();
        stats.put("totalComplaints", complaintService.getAll().size());
        stats.put("totalUsers", userService.getAll().size());
        stats.put("totalPayments", paymentService.getAll().size());
        return ResponseEntity.ok(stats);
    }
}
