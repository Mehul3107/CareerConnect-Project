package com.mehul.services;

import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;

import com.mehul.entities.Education;
import com.mehul.entities.JobSeekerProfile;
import com.mehul.repositories.EducationRepository;
import com.mehul.repositories.JobSeekerProfileRepository;
import com.mehul.response.UniversalResponse;

@Service
public class EducationService {
	@Autowired
	EducationRepository educationRepository;
	
	@Autowired
	UniversalResponse response;
	
	@Autowired
	JobSeekerProfileRepository jobSeekerProfileRepository;
	
	
	public ResponseEntity<?> addEducation(int profile_id, Education education)
	{
		Optional<JobSeekerProfile> existingProfile= jobSeekerProfileRepository.findById(profile_id);
		
		if(existingProfile.isPresent())
		{
			education.setJobSeekerProfile(existingProfile.get());
			Education savedEducation = educationRepository.save(education);
			return response.send("Education have been saved", savedEducation, HttpStatus.CREATED);
		}
		else
		{
			return response.send("Profile does not exist", null, HttpStatus.NOT_FOUND);		}
	}
	
	
	
	
	
	
	
	
}
