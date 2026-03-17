package com.mehul.entities;

import java.time.LocalDateTime;
import java.util.List;

import com.mehul.enums.JobStatus;
import com.mehul.enums.JobType;
import com.mehul.enums.WorkMode;

import jakarta.persistence.Entity;
import jakarta.persistence.EnumType;
import jakarta.persistence.Enumerated;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.JoinTable;
import jakarta.persistence.ManyToMany;
import jakarta.persistence.ManyToOne;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.Data;

@Entity
@Data
public class Job {
	
	@Id
	@GeneratedValue(strategy = GenerationType.IDENTITY)
	private int id;
	
	@ManyToOne
	@JoinColumn(name = "company_id", nullable = false)
	private Company company;
	
	@NotBlank
	private String title;
	
	@NotBlank
	private String description;
	
	@NotBlank
	private String location;
	
	@Enumerated(EnumType.STRING)
	@NotNull
	private JobType jobType;
	
	
	private String salaryRange;
	
	private int requiredExperience;	
	
	@Enumerated(EnumType.STRING)
	private WorkMode workMode;
	
	@Enumerated(EnumType.STRING)
	private JobStatus status = JobStatus.OPEN;
	
	private LocalDateTime datePosted = LocalDateTime.now();
	
	
	@ManyToMany
	@JoinTable(
			name ="job_skill",
			joinColumns = @JoinColumn(name = "job_id"),
			inverseJoinColumns = @JoinColumn(name="skill_id"))	
	private List<Skill> requiredSkill;
	
	
}
