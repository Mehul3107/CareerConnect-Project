package com.mehul.repositories;

import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.mehul.entities.Company;

@Repository
public interface CompanyRepository extends JpaRepository<Company, Integer> {
	
	Optional<Company> findByUserId(int userId);
}
