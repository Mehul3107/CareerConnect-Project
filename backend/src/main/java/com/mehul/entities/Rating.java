package com.mehul.entities;

import java.time.LocalDateTime;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.validation.constraints.Max;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import lombok.Data;

@Entity
@Data
public class Rating {
	
	@Id
	@GeneratedValue(strategy = GenerationType.IDENTITY)
	private Long id;
	
	@ManyToOne
	@JoinColumn(name="company_id", nullable = false)
	private Company company;
	
	@ManyToOne
	@JoinColumn(name = "profile_id", nullable = false)
	private JobSeekerProfile jobSeekerProfile;
	
	@Min(1)
	@Max(5)
	private int rating;
	
	@NotBlank
	private String comment;
	
	private LocalDateTime dateCreated = LocalDateTime.now();
}
