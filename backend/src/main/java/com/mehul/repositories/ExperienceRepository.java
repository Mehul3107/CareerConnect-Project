package com.mehul.repositories;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.mehul.entities.Experience;

@Repository
public interface ExperienceRepository extends JpaRepository<Experience, Integer> {

}
