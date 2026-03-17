package com.mehul.repositories;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.mehul.entities.Rating;

@Repository
public interface RatingRepository extends JpaRepository<Rating, Long> {
	
	List<Rating> findByCompanyId(int companyId);
	boolean existsByCompanyIdAndJobSeekerProfileId(int companyId, int profileId);
}
