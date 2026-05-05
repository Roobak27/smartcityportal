package com.smartcity.service;

import com.smartcity.dto.AnnouncementDto;
import com.smartcity.exception.ResourceNotFoundException;
import com.smartcity.model.Announcement;
import com.smartcity.model.User;
import com.smartcity.repository.AnnouncementRepository;
import com.smartcity.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
@RequiredArgsConstructor
public class AnnouncementService {

    private final AnnouncementRepository announcementRepository;
    private final UserRepository userRepository;

    public AnnouncementDto.Response create(AnnouncementDto.Request request, String adminEmail) {
        User admin = userRepository.findByEmail(adminEmail)
                .orElseThrow(() -> new ResourceNotFoundException("User not found"));
        Announcement a = Announcement.builder()
                .title(request.getTitle()).content(request.getContent()).admin(admin).build();
        return toResponse(announcementRepository.save(a));
    }

    public List<AnnouncementDto.Response> getAll() {
        return announcementRepository.findAllByOrderByCreatedAtDesc()
                .stream().map(this::toResponse).toList();
    }

    public void delete(Long id) {
        announcementRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Announcement not found"));
        announcementRepository.deleteById(id);
    }

    private AnnouncementDto.Response toResponse(Announcement a) {
        return AnnouncementDto.Response.builder()
                .id(a.getId()).title(a.getTitle()).content(a.getContent())
                .adminName(a.getAdmin().getName()).createdAt(a.getCreatedAt())
                .build();
    }
}
