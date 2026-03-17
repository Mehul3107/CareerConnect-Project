package com.mehul.repositories;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.mehul.entities.Certification;

@Repository
public interface CertificationRepository extends JpaRepository<Certification, Integer> {

}
