package com.smartcity.repository;

import com.smartcity.model.Complaint;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import java.util.List;
import java.util.Map;

public interface ComplaintRepository extends JpaRepository<Complaint, Long> {
    List<Complaint> findByUserId(Long userId);
    List<Complaint> findByStatus(Complaint.Status status);
    List<Complaint> findByCategory(Complaint.Category category);

    @Query("SELECT c.status as status, COUNT(c) as count FROM Complaint c GROUP BY c.status")
    List<Map<String, Object>> countByStatus();
}
