package com.mehul.entities;

import java.util.List;

import com.fasterxml.jackson.annotation.JsonIgnore;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.ManyToMany;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;
import lombok.Data;

@Entity
@Data
public class Skill {
	
	@Id
	@GeneratedValue(strategy = GenerationType.IDENTITY)
	private int id;
	
	
	@NotBlank
	@Size(min=2,max=50)
	private String skillName;
	
	@ManyToMany(mappedBy = "requiredSkill")
	@JsonIgnore
	private List<Job> Jobs;
	
	@ManyToMany(mappedBy = "skills")
	@JsonIgnore
	private List<JobSeekerProfile> jobSeekerProfile;
	
}
