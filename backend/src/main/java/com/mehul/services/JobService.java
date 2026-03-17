package com.mehul.services;

import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;

import com.mehul.dto.JobRequestDTO;
import com.mehul.entities.Company;
import com.mehul.entities.Job;
import com.mehul.entities.Skill;
import com.mehul.entities.Subscription;
import com.mehul.enums.JobStatus;
import com.mehul.enums.SubscriptionPlan;
import com.mehul.repositories.CompanyRepository;
import com.mehul.repositories.JobRepository;
import com.mehul.repositories.SkillRepository;
import com.mehul.repositories.SubscriptionRepository;
import com.mehul.response.UniversalResponse;

import jakarta.transaction.Transactional;

@Service
public class JobService {

    @Autowired
    JobRepository jobRepository;

    @Autowired
    UniversalResponse response;

    @Autowired
    SkillRepository skillRepository;

    @Autowired
    CompanyRepository companyRepository;

    

    public ResponseEntity<?> getJobByCompany(int company_id) {
        List<Job> existingJob = jobRepository.findByCompanyId(company_id);
        if (!existingJob.isEmpty()) {
            return response.send("Following Jobs Found", existingJob, HttpStatus.OK);
        } else {
            return response.send("There are no jobs", null, HttpStatus.NOT_FOUND);
        }
    }

    @Transactional
    public ResponseEntity<?> addJob(int company_id, JobRequestDTO jobDto) {
        Optional<Company> existingCompany = companyRepository.findById(company_id);
        if (existingCompany.isEmpty()) {
            return response.send("There is no company to add job", null, HttpStatus.NOT_FOUND);
        }

        Job job = new Job();
        job.setTitle(jobDto.getTitle());
        job.setDescription(jobDto.getDescription());
        job.setLocation(jobDto.getLocation());
        job.setJobType(jobDto.getJobType());
        job.setSalaryRange(jobDto.getSalaryRange());
        job.setRequiredExperience(jobDto.getRequiredExperience());
        job.setWorkMode(jobDto.getWorkMode());
        job.setStatus(jobDto.getStatus());
        job.setCompany(existingCompany.get());

        List<Skill> skills = new ArrayList<>();

        if (jobDto.getSkillIds() != null && !jobDto.getSkillIds().isEmpty()) {
            List<Skill> existingSkills = skillRepository.findAllById(jobDto.getSkillIds());
            skills.addAll(existingSkills);
        }

        if (jobDto.getNewSkillNames() != null && !jobDto.getNewSkillNames().isEmpty()) {
            for (String skillName : jobDto.getNewSkillNames()) {
                if (skillName == null || skillName.isBlank()) continue;
                String cleanedName = skillName.trim().toLowerCase();
                Skill skill = skillRepository
                    .findBySkillNameIgnoreCase(cleanedName)
                    .orElseGet(() -> {
                        Skill newSkill = new Skill();
                        newSkill.setSkillName(cleanedName);
                        return skillRepository.saveAndFlush(newSkill);
                    });
                boolean alreadyAdded = skills.stream()
                    .anyMatch(s -> s.getId() == skill.getId());
                if (!alreadyAdded) {
                    skills.add(skill);
                }
            }
        }

        job.setRequiredSkill(skills);
        Job savedJob = jobRepository.save(job);
        return response.send("Following job has been added", savedJob, HttpStatus.CREATED);
    }

    
    public ResponseEntity<?> getAllOpenJobs() {
	    List<Job> jobs = jobRepository.findByStatus(JobStatus.OPEN);
	    if (jobs.isEmpty()) {
	        return response.send("No jobs available", null, HttpStatus.NOT_FOUND);
	    }
	    return response.send("Open jobs fetched", jobs, HttpStatus.OK);
    }

    public ResponseEntity<?> getJobById(int jobid) {
        Optional<Job> savedJob = jobRepository.findById(jobid);
        if (savedJob.isPresent()) {
            return response.send("Following job fetched", savedJob.get(), HttpStatus.OK);
        } else {
            return response.send("Job not found", null, HttpStatus.NOT_FOUND);
        }
    }

    public ResponseEntity<?> closeJob(int job_id) {
        Optional<Job> existingJob = jobRepository.findById(job_id);
        if (existingJob.isEmpty()) {
            return response.send("Job not found", null, HttpStatus.NOT_FOUND);
        }
        Job job = existingJob.get();
        if (job.getStatus() == JobStatus.CLOSED) {
            return response.send("Job is already closed", null, HttpStatus.BAD_REQUEST);
        }
        job.setStatus(JobStatus.CLOSED);
        jobRepository.save(job);
        return response.send("Job has been closed", job, HttpStatus.OK);
    }

    
    public ResponseEntity<?> getCompanyStats(int companyId) {
        
        return null;
    }
}