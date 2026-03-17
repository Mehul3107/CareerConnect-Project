package com.mehul.controllers;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.mehul.entities.Experience;
import com.mehul.services.ExperienceService;

import jakarta.validation.Valid;

@RestController
@RequestMapping("/api/v1/experience")
public class ExperienceController {
	@Autowired
	ExperienceService experienceService;
	
	@PostMapping("/addExperience/{profile_id}")
	public ResponseEntity<?> addExperience(@PathVariable int profile_id,@Valid @RequestBody Experience experience)
	{
		return experienceService.addExperience(profile_id, experience);
	}

}
