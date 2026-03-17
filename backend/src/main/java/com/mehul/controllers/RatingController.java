package com.mehul.controllers;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.mehul.entities.Rating;
import com.mehul.services.RatingService;

import jakarta.validation.Valid;

@RestController
@RequestMapping("/api/v1/rating")
public class RatingController {
	
	@Autowired
	RatingService ratingService;
	
	@PostMapping("/addRating/{company_id}/{profile_id}")
	public ResponseEntity<?> addRating(@PathVariable int company_id,@PathVariable int profile_id,@Valid @RequestBody Rating rating)
	{
		return ratingService.addRating(company_id, profile_id, rating);
	}
	
	@GetMapping("/getByCompany/{company_id}")
	public ResponseEntity<?> getRatingsByCompany(@PathVariable int company_id) {
	    return ratingService.getRatingsByCompany(company_id);
	}
}
