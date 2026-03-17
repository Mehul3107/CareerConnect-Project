package com.mehul.repositories;

import java.util.List;
import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.mehul.entities.JobApplication;
import com.mehul.enums.ApplicationStatus;

@Repository
public interface JobApplicationRepository extends JpaRepository<JobApplication, Integer> {

	Optional<JobApplication> findByJobIdAndJobSeekerProfileId(int jobId, int profileId);
	
	List<JobApplication> findByJobId(int jobId);
	
	List<JobApplication> findByJobSeekerProfileId(int profileId);
	
	int countByJobCompanyId(int companyId);

	int countByJobCompanyIdAndStatus(int companyId, ApplicationStatus status);
}
