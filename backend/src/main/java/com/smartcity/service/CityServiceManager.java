package com.smartcity.service;

import com.smartcity.exception.ResourceNotFoundException;
import com.smartcity.model.CityService;
import com.smartcity.repository.CityServiceRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
@RequiredArgsConstructor
public class CityServiceManager {

    private final CityServiceRepository cityServiceRepository;

    public List<CityService> getAll() { return cityServiceRepository.findByAvailableTrue(); }

    public List<CityService> getByCategory(String category) {
        return cityServiceRepository.findByCategory(category.toUpperCase());
    }

    public CityService create(CityService service) { return cityServiceRepository.save(service); }

    public void delete(Long id) {
        cityServiceRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Service not found"));
        cityServiceRepository.deleteById(id);
    }
}
