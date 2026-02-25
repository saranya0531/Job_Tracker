package com.jobtracker.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import com.jobtracker.model.Job;
import java.util.List;

public interface JobRepository extends JpaRepository<Job, Long> {

    List<Job> findByStatus(String status);

    List<Job> findByCompanyNameContaining(String companyName);
}