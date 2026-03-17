package com.mehul.services;

import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;

import com.mehul.entities.Company;
import com.mehul.entities.User;
import com.mehul.repositories.CompanyRepository;
import com.mehul.repositories.UserRepository;
import com.mehul.response.UniversalResponse;

@Service
public class CompanyService {
	@Autowired
	CompanyRepository companyRepository;
	
	@Autowired
	UniversalResponse response;
	
	@Autowired
	UserRepository userRepository;
	
	public ResponseEntity<?> addCompany(int user_id, Company company)
	{
		Optional<User> exisistingUser= userRepository.findById(user_id);
		if(exisistingUser.isPresent())
		{
			company.setUser(exisistingUser.get());
			Company savedCompany=companyRepository.save(company);
			return response.send("Company has been saved", savedCompany, HttpStatus.CREATED);
		}
		else
		{
			return response.send("There is no user to add company", null, HttpStatus.NOT_FOUND);
		}
	}
	
	public ResponseEntity<?> getCompanyByUser(int user_id) {
	    Optional<Company> company = companyRepository.findByUserId(user_id);
	    if (company.isPresent()) {
	        return response.send("Company found", company.get(), HttpStatus.OK);
	    } else {
	        return response.send("No company profile yet", null, HttpStatus.NOT_FOUND);
	    }
	}
	
	public ResponseEntity<?> getCompanyById(int company_id) {
	    Optional<Company> company = companyRepository.findById(company_id);
	    if (company.isPresent()) {
	        return response.send("Company found", company.get(), HttpStatus.OK);
	    } else {
	        return response.send("Company not found", null, HttpStatus.NOT_FOUND);
	    }
	}

	public ResponseEntity<?> updateCompany(int company_id, Company updatedCompany) {
	    Optional<Company> existingCompany = companyRepository.findById(company_id);
	    if (existingCompany.isEmpty()) {
	        return response.send("Company not found", null, HttpStatus.NOT_FOUND);
	    }
	    Company company = existingCompany.get();
	    company.setCompanyName(updatedCompany.getCompanyName());
	    company.setIndustry(updatedCompany.getIndustry());
	    company.setLocation(updatedCompany.getLocation());
	    company.setWebsite(updatedCompany.getWebsite());
	    company.setCompanyDescription(updatedCompany.getCompanyDescription());
	    Company saved = companyRepository.save(company);
	    return response.send("Company updated successfully", saved, HttpStatus.OK);
	}
	
	
}
