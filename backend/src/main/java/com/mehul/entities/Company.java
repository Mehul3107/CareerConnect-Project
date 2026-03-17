package com.mehul.entities;

import java.time.LocalDateTime;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.OneToOne;
import jakarta.validation.constraints.NotBlank;
import lombok.Data;

@Entity
@Data
public class Company {
	
	@Id
	@GeneratedValue(strategy = GenerationType.IDENTITY)
	private int id;
	
	@OneToOne
	@JoinColumn(name= "user_id", nullable = false, unique = true)
	private User user;
	
	@NotBlank
	private String companyName;
	
	@NotBlank
	private String industry;
	
	@NotBlank
	private String website;
	
	@NotBlank
	private String location;
	
	private String companyDescription;
	
	private LocalDateTime createdAt = LocalDateTime.now();
	
}
