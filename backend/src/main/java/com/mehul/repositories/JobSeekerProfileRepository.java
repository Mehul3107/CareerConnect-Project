package com.mehul.repositories;

import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.mehul.entities.JobSeekerProfile;
import com.mehul.entities.User;

@Repository
public interface JobSeekerProfileRepository extends JpaRepository<JobSeekerProfile, Integer> {
	Optional<JobSeekerProfile> findByUser(User user);

    boolean existsByUser(User user);
}
