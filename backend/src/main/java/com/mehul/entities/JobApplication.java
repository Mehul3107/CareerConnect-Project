package com.mehul.entities;

import java.time.LocalDateTime;

import com.mehul.enums.ApplicationStatus;

import jakarta.persistence.Entity;
import jakarta.persistence.EnumType;
import jakarta.persistence.Enumerated;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.validation.constraints.NotNull;
import lombok.Data;

@Entity
@Data
public class JobApplication {
	
	@Id
	@GeneratedValue(strategy = GenerationType.IDENTITY)
	private int id;
	
	@ManyToOne
	@JoinColumn(name="job_id", nullable = false)
	private Job job;
	
	@ManyToOne
	@JoinColumn(name = "profile_id", nullable = false)
	private JobSeekerProfile jobSeekerProfile;
	
	private LocalDateTime dateApplied = LocalDateTime.now();
	
	@Enumerated(EnumType.STRING)
	@NotNull
	private ApplicationStatus status = ApplicationStatus.APPLIED;
}
