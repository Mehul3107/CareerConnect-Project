package com.mehul.services;

import java.util.List;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;
import com.mehul.entities.Company;
import com.mehul.entities.JobSeekerProfile;
import com.mehul.entities.Rating;
import com.mehul.repositories.CompanyRepository;
import com.mehul.repositories.JobSeekerProfileRepository;
import com.mehul.repositories.RatingRepository;
import com.mehul.response.UniversalResponse;

@Service
public class RatingService {

    @Autowired
    private RatingRepository ratingRepository;

    @Autowired
    private UniversalResponse response;

    @Autowired
    private CompanyRepository companyRepository;

    @Autowired
    private JobSeekerProfileRepository jobSeekerProfileRepository;

    public ResponseEntity<?> addRating(int company_id, int profile_id, Rating rating) {
        Optional<Company> existingCompany = companyRepository.findById(company_id);
        if (existingCompany.isEmpty()) {
            return response.send("Company does not exist", null, HttpStatus.NOT_FOUND);
        }
        Optional<JobSeekerProfile> existingProfile = jobSeekerProfileRepository.findById(profile_id);
        if (existingProfile.isEmpty()) {
            return response.send("There is no user profile to give rating", null, HttpStatus.NOT_FOUND);
        }

        
        boolean alreadyReviewed = ratingRepository
            .existsByCompanyIdAndJobSeekerProfileId(company_id, profile_id);
        if (alreadyReviewed) {
            return response.send("You have already reviewed this company", null, HttpStatus.CONFLICT);
        }

        rating.setCompany(existingCompany.get());
        rating.setJobSeekerProfile(existingProfile.get());
        Rating savedRating = ratingRepository.save(rating);
        return response.send("Rating has been saved", savedRating, HttpStatus.CREATED);
    }
    
    public ResponseEntity<?> getRatingsByCompany(int company_id) {
        Optional<Company> existingCompany = companyRepository.findById(company_id);
        if (existingCompany.isEmpty()) {
            return response.send("Company does not exist", null, HttpStatus.NOT_FOUND);
        }
        List<Rating> ratings = ratingRepository.findByCompanyId(company_id);
        if (ratings.isEmpty()) {
            return response.send("No ratings yet", null, HttpStatus.NOT_FOUND);
        }
        return response.send("Ratings fetched", ratings, HttpStatus.OK);
    }
}
