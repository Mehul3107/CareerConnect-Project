package com.mehul.controllers;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.mehul.services.CompanyStatsService;

@RestController
@RequestMapping("/api/v1/stats")
public class CompanyStatsController {

    @Autowired
    CompanyStatsService companyStatsService;

    @GetMapping("/company/{companyId}")
    public ResponseEntity<?> getCompanyStats(@PathVariable int companyId) {
        return companyStatsService.getCompanyStats(companyId);
    }
}