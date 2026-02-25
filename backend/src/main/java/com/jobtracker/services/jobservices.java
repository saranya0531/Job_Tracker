package com.jobtracker.service;

import org.springframework.stereotype.Service;
import lombok.RequiredArgsConstructor;
import java.util.List;
import com.jobtracker.repository.JobRepository;
import com.jobtracker.model.Job;

@Service
@RequiredArgsConstructor
public class JobService {

    private final JobRepository repo;

    public List<Job> getAllJobs() {
        return repo.findAll();
    }

    public Job saveJob(Job job) {
        return repo.save(job);
    }

    public void deleteJob(Long id) {
        repo.deleteById(id);
    }

    public List<Job> getByStatus(String status) {
        return repo.findByStatus(status);
    }

    public List<Job> searchByCompany(String name) {
        return repo.findByCompanyNameContaining(name);
    }
}