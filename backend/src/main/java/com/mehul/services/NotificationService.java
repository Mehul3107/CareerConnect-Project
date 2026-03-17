package com.mehul.services;

import java.util.List;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;

import com.mehul.entities.Notification;
import com.mehul.entities.User;
import com.mehul.enums.NotificationStatus;
import com.mehul.repositories.NotificationRepository;
import com.mehul.repositories.UserRepository;
import com.mehul.response.UniversalResponse;

@Service
public class NotificationService {

    @Autowired
    NotificationRepository notificationRepository;

    @Autowired
    UniversalResponse response;

    @Autowired
    UserRepository userRepository;

    
    public void sendNotification(User user, String message) {
        Notification notification = new Notification();
        notification.setUser(user);
        notification.setMessage(message);
        notification.setStatus(NotificationStatus.UNREAD);
        notificationRepository.save(notification);
    }

    
    public ResponseEntity<?> getNotificationsByUser(int userId) {
        Optional<User> existingUser = userRepository.findById(userId);
        if (existingUser.isEmpty()) {
            return response.send("User not found", null, HttpStatus.NOT_FOUND);
        }
        List<Notification> notifications = notificationRepository
            .findByUserIdOrderByDateCreatedDesc(userId);
        if (notifications.isEmpty()) {
            return response.send("No notifications", null, HttpStatus.NOT_FOUND);
        }
        return response.send("Notifications fetched", notifications, HttpStatus.OK);
    }

    
    public ResponseEntity<?> markAsRead(int notificationId) {
        Optional<Notification> existing = notificationRepository.findById(notificationId);
        if (existing.isEmpty()) {
            return response.send("Notification not found", null, HttpStatus.NOT_FOUND);
        }
        Notification notification = existing.get();
        notification.setStatus(NotificationStatus.READ);
        notificationRepository.save(notification);
        return response.send("Notification marked as read", notification, HttpStatus.OK);
    }

    
    public ResponseEntity<?> countUnread(int userId) {
        int count = notificationRepository.countByUserIdAndStatus(userId, NotificationStatus.UNREAD);
        return response.send("Unread count", count, HttpStatus.OK);
    }

    
    public ResponseEntity<?> addNotification(int user_id, Notification notification) {
        Optional<User> existingUser = userRepository.findById(user_id);
        if (existingUser.isPresent()) {
            notification.setUser(existingUser.get());
            Notification savedNotification = notificationRepository.save(notification);
            return response.send("Notification sent", savedNotification, HttpStatus.CREATED);
        } else {
            return response.send("User does not exist", null, HttpStatus.NOT_FOUND);
        }
    }
}