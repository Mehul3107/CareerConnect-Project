package com.mehul.repositories;

import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.mehul.entities.Skill;

@Repository
public interface SkillRepository extends JpaRepository<Skill, Integer> {
		Optional<Skill>	findBySkillNameIgnoreCase(String skillName);
		
		
	
}
