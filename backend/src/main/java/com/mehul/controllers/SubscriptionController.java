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

import com.mehul.entities.Subscription;
import com.mehul.services.SubscriptionService;

import jakarta.validation.Valid;

@RestController
@RequestMapping("/api/v1/subscription")
public class SubscriptionController {

    @Autowired
    SubscriptionService subscriptionService;

    
    @PostMapping("/addSubscription/{userId}")
    public ResponseEntity<?> addSubscription(
            @PathVariable int userId,
            @Valid @RequestBody Subscription subscription) {
        return subscriptionService.addSubscription(userId, subscription);
    }

    
    @GetMapping("/getByUser/{userId}")
    public ResponseEntity<?> getSubscriptionByUser(@PathVariable int userId) {
        return subscriptionService.getSubscriptionByUser(userId);
    }

    
    @PutMapping("/upgradeToPro/{userId}")
    public ResponseEntity<?> upgradeToPro(@PathVariable int userId) {
        return subscriptionService.upgradeToPro(userId);
    }
}