package com.mehul.services;

import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;

import com.mehul.entities.Certification;
import com.mehul.entities.JobSeekerProfile;
import com.mehul.repositories.CertificationRepository;
import com.mehul.repositories.JobSeekerProfileRepository;
import com.mehul.response.UniversalResponse;

@Service
public class CertificationService {
	
	@Autowired
	CertificationRepository certificationRepository;
	
	@Autowired
	UniversalResponse response;
	
	@Autowired
	JobSeekerProfileRepository jobSeekerProfileRepository;
	
	public ResponseEntity<?> addCertification(int profile_id, Certification certification)
	{
		Optional<JobSeekerProfile> existingProfile = jobSeekerProfileRepository.findById(profile_id);
		if(existingProfile.isPresent())
		{
			certification.setJobSeekerProfile(existingProfile.get());
			Certification savedCertification = certificationRepository.save(certification);
			return response.send("Certification added", savedCertification, HttpStatus.CREATED);			
		}
		else
		{
			return response.send("There is no profile for given user", null, HttpStatus.NOT_FOUND);
		}
	}
	
	
	
	
	
	
	
	
	
	
	
	
	
	
	
}
