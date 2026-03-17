package com.mehul.controllers;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.mehul.entities.Skill;
import com.mehul.services.SkillService;

import jakarta.validation.Valid;

@RestController
@RequestMapping("/api/v1/skill")
@CrossOrigin("*")
public class SkillController {
	@Autowired
	SkillService skillService;
	
	@PostMapping("/addSkill")
	public ResponseEntity<?> addSkill(@Valid @RequestBody Skill skill)
	{
		return skillService.addSkill(skill);
	}
	
	
	@GetMapping("/all-skills")
	public ResponseEntity<?> getSkill()
	{
		return skillService.getSkill();
	}
}
