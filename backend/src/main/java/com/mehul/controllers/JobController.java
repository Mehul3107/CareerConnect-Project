package com.mehul.controllers;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.mehul.dto.JobRequestDTO;
import com.mehul.services.JobService;

@RestController
@RequestMapping("/api/v1/job")
@CrossOrigin("*")
public class JobController {

    @Autowired
    JobService jobService;

    @PreAuthorize("hasRole('COMPANY')")
    @PostMapping("/addJob/{company_id}")
    public ResponseEntity<?> addJob(
            @PathVariable("company_id") int company_id,
            @RequestBody JobRequestDTO jobDto) {
        return jobService.addJob(company_id, jobDto);
    }

    @GetMapping("/MyJobs/{company_id}")
    public ResponseEntity<?> getJobByCompany(@PathVariable("company_id") int company_id) {
        return jobService.getJobByCompany(company_id);
    }

   
    @GetMapping("/open")
    public ResponseEntity<?> getAllOpenJobs() {
        return jobService.getAllOpenJobs();
    }

    @GetMapping("/{jobid}")
    public ResponseEntity<?> getJobById(@PathVariable int jobid) {
        return jobService.getJobById(jobid);
    }

    @PutMapping("/close/{job_id}")
    @PreAuthorize("hasRole('COMPANY')")
    public ResponseEntity<?> closeJob(@PathVariable int job_id) {
        return jobService.closeJob(job_id);
    }
}