package com.smartcity.controller;

import com.smartcity.model.CityService;
import com.smartcity.service.CityServiceManager;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/v1/services")
@RequiredArgsConstructor
public class CityServiceController {

    private final CityServiceManager cityServiceManager;

    @GetMapping
    public ResponseEntity<List<CityService>> getAll(
            @RequestParam(required = false) String category) {
        return ResponseEntity.ok(category != null
                ? cityServiceManager.getByCategory(category)
                : cityServiceManager.getAll());
    }
}
