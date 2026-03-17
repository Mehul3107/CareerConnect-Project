package com.mehul.controllers;

import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.mehul.entities.JobApplication;
import com.mehul.services.JobApplicationService;

import jakarta.validation.Valid;

@RestController
@RequestMapping("/api/v1/jobApplication")
public class JobapplicationController {

    @Autowired
    JobApplicationService jobApplicationService;

    @PostMapping("/addApplication/{job_id}/{profile_id}")
    public ResponseEntity<?> addJobApplication(
            @PathVariable int job_id,
            @PathVariable int profile_id,
            @Valid @RequestBody JobApplication jobApplication) {
        return jobApplicationService.addJobApplication(job_id, profile_id, jobApplication);
    }

    @GetMapping("/getApplications/{job_id}")
    public ResponseEntity<?> getApplicationsByJob(@PathVariable int job_id) {
        return jobApplicationService.getApplicationsByJob(job_id);
    }

    @GetMapping("/downloadResume/{fileName}")
    public ResponseEntity<?> downloadResume(@PathVariable String fileName) {
        try {
            Path filePath = Paths.get("uploads/resumes/" + fileName);

            if (!Files.exists(filePath)) {
                return ResponseEntity.status(HttpStatus.NOT_FOUND)
                    .body("Resume file not found");
            }

            byte[] fileBytes = Files.readAllBytes(filePath);

            HttpHeaders headers = new HttpHeaders();
            headers.setContentType(MediaType.APPLICATION_PDF);
            headers.setContentDispositionFormData("attachment", fileName); // ✅ forces download

            return new ResponseEntity<>(fileBytes, headers, HttpStatus.OK);

        } catch (IOException e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                .body("Error downloading resume");
        }
    }
    
    @GetMapping("/myApplications/{profile_id}")
    public ResponseEntity<?> getApplicationsByProfile(@PathVariable int profile_id) {
        return jobApplicationService.getApplicationsByProfile(profile_id);
    }
    
    @PutMapping("/updateStatus/{application_id}/{status}")
    public ResponseEntity<?> updateApplicationStatus(
            @PathVariable Integer application_id,  // ✅ Integer not int
            @PathVariable String status) {
        return jobApplicationService.updateApplicationStatus(application_id, status);
    }
}