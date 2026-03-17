package com.mehul.repositories;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.mehul.entities.Notification;
import com.mehul.enums.NotificationStatus;

@Repository
public interface NotificationRepository extends JpaRepository<Notification, Integer> {
	
	List<Notification> findByUserIdOrderByDateCreatedDesc(int userId);

	int countByUserIdAndStatus(int userId, NotificationStatus status);
}
