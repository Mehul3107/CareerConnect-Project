package com.mehul.services;

import java.util.Optional;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;
import com.mehul.entities.Subscription;
import com.mehul.entities.User;
import com.mehul.enums.SubscriptionPlan;
import com.mehul.repositories.SubscriptionRepository;
import com.mehul.repositories.UserRepository;
import com.mehul.response.UniversalResponse;

@Service
public class SubscriptionService {

    @Autowired
    private SubscriptionRepository subscriptionRepository;

    @Autowired
    private UniversalResponse response;

    @Autowired
    private UserRepository userRepository;

    
    public ResponseEntity<?> addSubscription(int userId, Subscription subscription) {
        Optional<User> existingUser = userRepository.findById(userId);
        if (existingUser.isEmpty()) {
            return response.send("There is no user with provided userId", null, HttpStatus.NOT_FOUND);
        }
        subscription.setUser(existingUser.get());
        Subscription savedSubscription = subscriptionRepository.save(subscription);
        return response.send("Subscription added", savedSubscription, HttpStatus.CREATED);
    }

    
    public ResponseEntity<?> getSubscriptionByUser(int userId) {
        Optional<Subscription> subscription = subscriptionRepository.findByUserId(userId);
        if (subscription.isEmpty()) {
            return response.send("No subscription found", null, HttpStatus.NOT_FOUND);
        }
        return response.send("Subscription fetched", subscription.get(), HttpStatus.OK);
    }

    
    public ResponseEntity<?> upgradeToPro(int userId) {
        Optional<User> existingUser = userRepository.findById(userId);
        if (existingUser.isEmpty()) {
            return response.send("User not found", null, HttpStatus.NOT_FOUND);
        }

        Optional<Subscription> existingSubscription = subscriptionRepository.findByUserId(userId);

        if (existingSubscription.isPresent()) {
            
            Subscription subscription = existingSubscription.get();
            subscription.setPlanType(SubscriptionPlan.PRO);
            subscription.setStartDate(java.time.LocalDate.now());
            subscription.setEndDate(java.time.LocalDate.now().plusMonths(6));
            subscription.setActive(true);
            subscriptionRepository.save(subscription);
            return response.send("Subscription upgraded to PRO", subscription, HttpStatus.OK);
        } else {
            
            Subscription subscription = new Subscription();
            subscription.setUser(existingUser.get());
            subscription.setPlanType(SubscriptionPlan.PRO);
            subscription.setActive(true);
            subscriptionRepository.save(subscription);
            return response.send("PRO subscription created", subscription, HttpStatus.OK);
        }
    }

    
    public void createBasicSubscription(User user) {
        
        Optional<Subscription> existing = subscriptionRepository.findByUserId(user.getId());
        if (existing.isEmpty()) {
            Subscription subscription = new Subscription();
            subscription.setUser(user);
            subscription.setPlanType(SubscriptionPlan.BASIC);
            subscription.setActive(true);
            subscriptionRepository.save(subscription);
        }
    }
}