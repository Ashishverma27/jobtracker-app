package com.example.jobtracker.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.example.jobtracker.model.JobApplication;

public interface JobRepository extends JpaRepository<JobApplication, Long> {
}
