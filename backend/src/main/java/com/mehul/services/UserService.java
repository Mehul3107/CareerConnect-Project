package com.mehul.services;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;

import com.mehul.entities.User;
import com.mehul.repositories.UserRepository;
import com.mehul.response.UniversalResponse;

@Service
public class UserService {

	@Autowired
	UserRepository userRepository;
	@Autowired
	UniversalResponse response;
	
	public ResponseEntity<?> addUser(User user)
	{
		User savedUser=userRepository.save(user);
		return response.send("Following user added", savedUser, HttpStatus.CREATED);
	}
}
