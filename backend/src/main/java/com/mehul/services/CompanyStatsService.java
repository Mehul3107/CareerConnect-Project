package com.mehul.services;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;

import com.mehul.enums.ApplicationStatus;
import com.mehul.enums.JobStatus;
import com.mehul.repositories.JobApplicationRepository;
import com.mehul.repositories.JobRepository;
import com.mehul.response.UniversalResponse;

import java.util.HashMap;
import java.util.Map;

@Service
public class CompanyStatsService {

    @Autowired
    JobRepository jobRepository;

    @Autowired
    JobApplicationRepository jobApplicationRepository;

    @Autowired
    UniversalResponse response;

    public ResponseEntity<?> getCompanyStats(int companyId) {

        Map<String, Integer> stats = new HashMap<>();

        stats.put("totalJobs", jobRepository.countByCompanyId(companyId));
        stats.put("openJobs", jobRepository.countByCompanyIdAndStatus(companyId, JobStatus.OPEN));
        stats.put("closedJobs", jobRepository.countByCompanyIdAndStatus(companyId, JobStatus.CLOSED));
        stats.put("totalApplicants", jobApplicationRepository.countByJobCompanyId(companyId));
        stats.put("totalHired", jobApplicationRepository.countByJobCompanyIdAndStatus(companyId, ApplicationStatus.HIRED));

        return response.send("Stats fetched", stats, HttpStatus.OK);
    }
}