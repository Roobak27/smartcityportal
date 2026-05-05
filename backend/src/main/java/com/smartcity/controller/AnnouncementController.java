package com.smartcity.controller;

import com.smartcity.dto.AnnouncementDto;
import com.smartcity.service.AnnouncementService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/v1/announcements")
@RequiredArgsConstructor
public class AnnouncementController {

    private final AnnouncementService announcementService;

    @GetMapping
    public ResponseEntity<List<AnnouncementDto.Response>> getAll() {
        return ResponseEntity.ok(announcementService.getAll());
    }
}
