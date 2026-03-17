package com.mehul.controllers;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.mehul.entities.Company;
import com.mehul.services.CompanyService;

import jakarta.validation.Valid;

@RestController
@RequestMapping("/api/v1/company")
public class CompanyController {
	@Autowired
	CompanyService companyService;
	
	@PostMapping("/addCompany/{user_id}")
	public ResponseEntity<?> addCompany(@PathVariable int user_id,@Valid @RequestBody Company company)
	{
		return companyService.addCompany(user_id, company);
	}
	
	@GetMapping("/getByUser/{user_id}")
	public ResponseEntity<?> getCompanyByUser(@PathVariable int user_id) {
	    return companyService.getCompanyByUser(user_id);
	}
	
	@GetMapping("/getById/{company_id}")
	public ResponseEntity<?> getCompanyById(@PathVariable int company_id) {
	    return companyService.getCompanyById(company_id);
	}

	@PutMapping("/update/{company_id}")
	public ResponseEntity<?> updateCompany(@PathVariable int company_id, @Valid @RequestBody Company company) {
	    return companyService.updateCompany(company_id, company);
	}
}
