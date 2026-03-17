package com.mehul.controllers;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.mehul.entities.Certification;
import com.mehul.services.CertificationService;

import jakarta.validation.Valid;

@RestController
@RequestMapping("/api/v1/certification")
public class CertificationController {
	@Autowired
	CertificationService certificationService;
	
	@PostMapping("/addCertificate/{profile_id}")
	public ResponseEntity<?> addCertification(@PathVariable int profile_id,@Valid @RequestBody Certification certification)
	{
		return certificationService.addCertification(profile_id, certification);
	}

}
