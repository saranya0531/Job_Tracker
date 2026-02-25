package com.jobtracker.controller;

import org.springframework.web.bind.annotation.*;
import lombok.RequiredArgsConstructor;
import java.util.List;
import com.jobtracker.model.Job;
import com.jobtracker.service.JobService;

@RestController
@RequestMapping("/api/jobs")
@CrossOrigin(origins = "http://localhost:3000")
@RequiredArgsConstructor
public class JobController {

    private final JobService service;

    @GetMapping
    public List<Job> getAllJobs() {
        return service.getAllJobs();
    }

    @PostMapping
    public Job addJob(@RequestBody Job job) {
        return service.saveJob(job);
    }

    @DeleteMapping("/{id}")
    public void deleteJob(@PathVariable Long id) {
        service.deleteJob(id);
    }

    @GetMapping("/status/{status}")
    public List<Job> getByStatus(@PathVariable String status) {
        return service.getByStatus(status);
    }

    @GetMapping("/search")
    public List<Job> search(@RequestParam String name) {
        return service.searchByCompany(name);
    }
}