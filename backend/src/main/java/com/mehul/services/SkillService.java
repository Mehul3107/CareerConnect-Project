package com.mehul.services;

import java.util.List;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;

import com.mehul.entities.Skill;
import com.mehul.repositories.SkillRepository;
import com.mehul.response.UniversalResponse;

@Service
public class SkillService {
	@Autowired
	SkillRepository skillRepository;
	
	@Autowired
	UniversalResponse response;
	
	public ResponseEntity<?> addSkill(Skill skill)
	{
		Optional<Skill> existingSkill= skillRepository.findBySkillNameIgnoreCase(skill.getSkillName());
		
		if(existingSkill.isPresent())
		{
			return response.send("Skill already exisit", null, HttpStatus.CONFLICT);
		}
		else
		{
		Skill savedSkill = skillRepository.save(skill);
		return response.send("Skill has been added", savedSkill, HttpStatus.CREATED);
		}
	}
	
	public ResponseEntity<?> getSkill()
	{
		List<Skill> allSkills=skillRepository.findAll();
		
		if(allSkills.isEmpty())
		{
			return response.send("Skills are not available", null, HttpStatus.NOT_FOUND);
		}
		else
		{
			return response.send("Following skills found", allSkills, HttpStatus.OK);
		}
		
	}
	
	
	
	
	
	
	
}
