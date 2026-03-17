package com.mehul.repositories;

import java.time.LocalDateTime;
import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.mehul.entities.Job;
import com.mehul.enums.JobStatus;


@Repository
public interface JobRepository extends JpaRepository<Job, Integer> {
	
	List<Job> findByCompanyId(int companyId);
	
	List<Job> findByStatus(JobStatus status);
	
	int countByCompanyId(int companyId);

	int countByCompanyIdAndStatus(int companyId, JobStatus status);
	
	List<Job> findByStatusAndDatePostedBefore(JobStatus status, LocalDateTime dateTime);
}
