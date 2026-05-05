package com.smartcity.service;

import com.smartcity.dto.ComplaintDto;
import com.smartcity.exception.ResourceNotFoundException;
import com.smartcity.exception.UnauthorizedException;
import com.smartcity.model.Complaint;
import com.smartcity.model.User;
import com.smartcity.repository.ComplaintRepository;
import com.smartcity.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
@RequiredArgsConstructor
public class ComplaintService {

    private final ComplaintRepository complaintRepository;
    private final UserRepository userRepository;

    public ComplaintDto.Response create(ComplaintDto.Request request, String email) {
        User user = findUser(email);
        Complaint complaint = Complaint.builder()
                .title(request.getTitle())
                .description(request.getDescription())
                .category(request.getCategory())
                .address(request.getAddress())
                .imageUrl(request.getImageUrl())
                .audioUrl(request.getAudioUrl())
                .user(user)
                .build();
        return toResponse(complaintRepository.save(complaint));
    }

    public List<ComplaintDto.Response> getMyComplaints(String email) {
        User user = findUser(email);
        return complaintRepository.findByUserId(user.getId()).stream().map(this::toResponse).toList();
    }

    public List<ComplaintDto.Response> getAll() {
        return complaintRepository.findAll().stream().map(this::toResponse).toList();
    }

    public ComplaintDto.Response getById(Long id) {
        return toResponse(findComplaint(id));
    }

    public ComplaintDto.Response updateStatus(Long id, Complaint.Status status) {
        Complaint complaint = findComplaint(id);
        complaint.setStatus(status);
        return toResponse(complaintRepository.save(complaint));
    }

    public void delete(Long id, String email, boolean isAdmin) {
        Complaint complaint = findComplaint(id);
        if (!isAdmin && !complaint.getUser().getEmail().equals(email))
            throw new UnauthorizedException("Not authorized to delete this complaint");
        complaintRepository.delete(complaint);
    }

    private Complaint findComplaint(Long id) {
        return complaintRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Complaint not found"));
    }

    private User findUser(String email) {
        return userRepository.findByEmail(email)
                .orElseThrow(() -> new ResourceNotFoundException("User not found"));
    }

    private ComplaintDto.Response toResponse(Complaint c) {
        return ComplaintDto.Response.builder()
                .id(c.getId()).title(c.getTitle()).description(c.getDescription())
                .category(c.getCategory()).status(c.getStatus())
                .imageUrl(c.getImageUrl()).audioUrl(c.getAudioUrl()).address(c.getAddress())
                .userId(c.getUser().getId()).userName(c.getUser().getName())
                .createdAt(c.getCreatedAt()).updatedAt(c.getUpdatedAt())
                .build();
    }
}
