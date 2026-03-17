package com.mehul.controllers;


import org.springframework.http.MediaType;
import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.multipart.MultipartFile;


import com.mehul.services.JobSeekerProfileService;



@RestController
@RequestMapping("/api/v1/profile")
@CrossOrigin("*")
public class JobSeekerProfileController {
	@Autowired
	JobSeekerProfileService jobSeekerProfileService;
	
	@PostMapping(value = "/create/{userId}",
	        consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
	public ResponseEntity<?> createProfile(
	        @PathVariable int userId,
	        @RequestParam String preferredJobType,
	        @RequestParam String linkedinProfile,
	        @RequestParam(required = false) List<Integer> skillIds,
	        @RequestParam(required = false) List<String> newSkillNames, 
	        @RequestParam MultipartFile resumeFile) {
	    return jobSeekerProfileService.createProfile(
	            userId, preferredJobType, linkedinProfile,
	            skillIds, newSkillNames, resumeFile         
	    );
	}
	@GetMapping("/getByUser/{userId}")
	public ResponseEntity<?> getProfileByUser(@PathVariable int userId) {
	    return jobSeekerProfileService.getProfileByUser(userId);
	}
	
	@PutMapping(value = "/update/{userId}", consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
	public ResponseEntity<?> updateProfile(
	        @PathVariable int userId,
	        @RequestParam String preferredJobType,
	        @RequestParam String linkedinProfile,
	        @RequestParam(required = false) List<Integer> skillIds,
	        @RequestParam(required = false) List<String> newSkillNames, 
	        @RequestParam(required = false) MultipartFile resumeFile) {
	    return jobSeekerProfileService.updateProfile(
	            userId, preferredJobType, linkedinProfile,
	            skillIds, newSkillNames, resumeFile 
	    );
	}
	
	@GetMapping("/getById/{profileId}")
	public ResponseEntity<?> getProfileById(@PathVariable int profileId) {
	    return jobSeekerProfileService.getProfileById(profileId);
	}
}
