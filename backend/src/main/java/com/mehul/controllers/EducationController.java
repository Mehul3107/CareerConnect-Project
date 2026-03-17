package com.mehul.controllers;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.mehul.entities.Education;
import com.mehul.services.EducationService;

import jakarta.validation.Valid;

@RestController
@RequestMapping("/api/v1/education")
public class EducationController {
	
	@Autowired
	EducationService educationService;
	
	
	@PostMapping("/addEducation/{profile_id}")
	public ResponseEntity<?> addEducation(@PathVariable int profile_id,@Valid @RequestBody Education education)
	{
		return educationService.addEducation(profile_id, education);
	}
}
