package com.mehul.services;

import java.util.List;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;

import com.mehul.entities.Job;
import com.mehul.entities.JobApplication;
import com.mehul.entities.JobSeekerProfile;
import com.mehul.enums.ApplicationStatus;
import com.mehul.repositories.JobApplicationRepository;
import com.mehul.repositories.JobRepository;
import com.mehul.repositories.JobSeekerProfileRepository;
import com.mehul.response.UniversalResponse;

@Service
public class JobApplicationService {

    @Autowired
    private JobApplicationRepository jobApplicationRepository;

    @Autowired
    private UniversalResponse response;

    @Autowired
    private JobRepository jobRepository;

    @Autowired
    private JobSeekerProfileRepository jobSeekerProfileRepository;

    @Autowired
    private NotificationService notificationService; // ✅ inject notification service

    public ResponseEntity<?> addJobApplication(int job_id, int profile_id, JobApplication jobApplication) {
        Optional<Job> existingJob = jobRepository.findById(job_id);
        if (existingJob.isEmpty()) {
            return response.send("Job does not exist", null, HttpStatus.NOT_FOUND);
        }
        Optional<JobSeekerProfile> existingProfile = jobSeekerProfileRepository.findById(profile_id);
        if (existingProfile.isEmpty()) {
            return response.send("Profile is not present", null, HttpStatus.NOT_FOUND);
        }

        Optional<JobApplication> alreadyApplied =
                jobApplicationRepository.findByJobIdAndJobSeekerProfileId(job_id, profile_id);
        if (alreadyApplied.isPresent()) {
            return response.send("You have already applied for this job", null, HttpStatus.CONFLICT);
        }

        jobApplication.setJob(existingJob.get());
        jobApplication.setJobSeekerProfile(existingProfile.get());
        JobApplication savedJobApplication = jobApplicationRepository.save(jobApplication);

        // ✅ Notify jobseeker on application
        notificationService.sendNotification(
            existingProfile.get().getUser(),
            "You have successfully applied for " + existingJob.get().getTitle() +
            " at " + existingJob.get().getCompany().getCompanyName()
        );

        return response.send("Job Application has been added", savedJobApplication, HttpStatus.CREATED);
    }

    public ResponseEntity<?> getApplicationsByJob(int job_id) {
        Optional<Job> existingJob = jobRepository.findById(job_id);
        if (existingJob.isEmpty()) {
            return response.send("Job does not exist", null, HttpStatus.NOT_FOUND);
        }
        List<JobApplication> applications = jobApplicationRepository.findByJobId(job_id);
        if (applications.isEmpty()) {
            return response.send("No applicants yet", null, HttpStatus.NOT_FOUND);
        }
        return response.send("Applicants fetched", applications, HttpStatus.OK);
    }

    public ResponseEntity<?> getApplicationsByProfile(int profile_id) {
        Optional<JobSeekerProfile> existingProfile = jobSeekerProfileRepository.findById(profile_id);
        if (existingProfile.isEmpty()) {
            return response.send("Profile not found", null, HttpStatus.NOT_FOUND);
        }
        List<JobApplication> applications = jobApplicationRepository.findByJobSeekerProfileId(profile_id);
        if (applications.isEmpty()) {
            return response.send("No applications found", null, HttpStatus.NOT_FOUND);
        }
        return response.send("Applications fetched", applications, HttpStatus.OK);
    }

    public ResponseEntity<?> updateApplicationStatus(Integer application_id, String status) {
        Optional<JobApplication> existingApplication = jobApplicationRepository.findById(application_id);
        if (existingApplication.isEmpty()) {
            return response.send("Application not found", null, HttpStatus.NOT_FOUND);
        }
        try {
            JobApplication application = existingApplication.get();
            ApplicationStatus newStatus = ApplicationStatus.valueOf(status);
            application.setStatus(newStatus);
            jobApplicationRepository.save(application);

           
            String jobTitle = application.getJob().getTitle();
            String companyName = application.getJob().getCompany().getCompanyName();
            String message = switch (newStatus) {
                case SHORTLISTED -> "Congratulations! You have been shortlisted for " + jobTitle + " at " + companyName;
                case HIRED -> "🎉 Great news! You have been hired for " + jobTitle + " at " + companyName;
                case REJECTED -> "Unfortunately, your application for " + jobTitle + " at " + companyName + " was not selected.";
                default -> "Your application status for " + jobTitle + " has been updated to " + status;
            };

            notificationService.sendNotification(
                application.getJobSeekerProfile().getUser(),
                message
            );

            return response.send("Application status updated", application, HttpStatus.OK);

        } catch (IllegalArgumentException e) {
            return response.send("Invalid status value", null, HttpStatus.BAD_REQUEST);
        }
    }
}