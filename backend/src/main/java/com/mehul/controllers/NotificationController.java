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

import com.mehul.entities.Notification;
import com.mehul.services.NotificationService;

import jakarta.validation.Valid;

@RestController
@RequestMapping("/api/v1/notification")
public class NotificationController {

    @Autowired
    NotificationService notificationService;

    @PostMapping("/addNotification/{user_id}")
    public ResponseEntity<?> addNotification(
            @PathVariable int user_id,
            @Valid @RequestBody Notification notification) {
        return notificationService.addNotification(user_id, notification);
    }

    
    @GetMapping("/getByUser/{userId}")
    public ResponseEntity<?> getNotificationsByUser(@PathVariable int userId) {
        return notificationService.getNotificationsByUser(userId);
    }

    
    @PutMapping("/markAsRead/{notificationId}")
    public ResponseEntity<?> markAsRead(@PathVariable int notificationId) {
        return notificationService.markAsRead(notificationId);
    }

    
    @GetMapping("/unreadCount/{userId}")
    public ResponseEntity<?> countUnread(@PathVariable int userId) {
        return notificationService.countUnread(userId);
    }
}