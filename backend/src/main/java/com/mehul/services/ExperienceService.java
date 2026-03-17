package com.mehul.services;

import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;

import com.mehul.entities.Experience;
import com.mehul.entities.JobSeekerProfile;
import com.mehul.repositories.ExperienceRepository;
import com.mehul.repositories.JobSeekerProfileRepository;
import com.mehul.response.UniversalResponse;

@Service
public class ExperienceService {
	@Autowired
	ExperienceRepository experienceRepository;
	
	@Autowired
	UniversalResponse response;
	
	@Autowired
	JobSeekerProfileRepository jobSeekerProfileRepository;
	
	
	public ResponseEntity<?> addExperience(int profile_id, Experience experience)
	{
		Optional<JobSeekerProfile> existingProfile = jobSeekerProfileRepository.findById(profile_id);
		
		if(existingProfile.isPresent())
		{
			experience.setJobSeekerProfile(existingProfile.get());
			
			Experience savedExperience = experienceRepository.save(experience);
			return response.send("Expereince has been saved", savedExperience, HttpStatus.CREATED);
		}
		else
		{
			return response.send("Profile does not exist", null, HttpStatus.NOT_FOUND);
		}
	}
	
	
	
	
	
	
}
