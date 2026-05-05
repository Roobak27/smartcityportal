package com.smartcity.controller;

import com.smartcity.dto.ComplaintDto;
import com.smartcity.model.Complaint;
import com.smartcity.service.ComplaintService;
import com.smartcity.util.FileStorageUtil;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.authority.SimpleGrantedAuthority;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;
import java.io.IOException;
import java.util.List;

@RestController
@RequestMapping("/api/v1/complaints")
@RequiredArgsConstructor
public class ComplaintController {

    private final ComplaintService complaintService;
    private final FileStorageUtil fileStorageUtil;

    @PostMapping
    public ResponseEntity<ComplaintDto.Response> create(
            @Valid @RequestPart("data") ComplaintDto.Request request,
            @RequestPart(value = "image", required = false) MultipartFile image,
            @RequestPart(value = "audio", required = false) MultipartFile audio,
            Authentication auth) throws IOException {
        if (image != null) request.setImageUrl(fileStorageUtil.store(image));
        if (audio != null) request.setAudioUrl(fileStorageUtil.store(audio));
        return ResponseEntity.ok(complaintService.create(request, auth.getName()));
    }

    @GetMapping("/my")
    public ResponseEntity<List<ComplaintDto.Response>> myComplaints(Authentication auth) {
        return ResponseEntity.ok(complaintService.getMyComplaints(auth.getName()));
    }

    @GetMapping("/{id}")
    public ResponseEntity<ComplaintDto.Response> getById(@PathVariable Long id) {
        return ResponseEntity.ok(complaintService.getById(id));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable Long id, Authentication auth) {
        boolean isAdmin = auth.getAuthorities().contains(new SimpleGrantedAuthority("ROLE_ADMIN"));
        complaintService.delete(id, auth.getName(), isAdmin);
        return ResponseEntity.noContent().build();
    }
}
