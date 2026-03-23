package com.example.jobtracker.service;

import java.util.List;

import org.springframework.stereotype.Service;

import com.example.jobtracker.model.JobApplication;
import com.example.jobtracker.repository.JobRepository;

@Service
public class JobService {

    private final JobRepository repo;

    public JobService(JobRepository repo) {
        this.repo = repo;
    }

    public JobApplication save(JobApplication job) {
        return repo.save(job);
    }

    public List<JobApplication> getAll() {
        return repo.findAll();
    }

    public void delete(Long id) {
        repo.deleteById(id);
    }
}
