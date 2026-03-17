package com.mehul.entities;

import java.time.LocalDateTime;

import com.mehul.enums.Role;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.EnumType;
import jakarta.persistence.Enumerated;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.Size;
import lombok.Data;

@Entity
@Data
public class User {
	@Id
	@GeneratedValue(strategy = GenerationType.IDENTITY)
	private int id;
	
	@NotBlank
	private String name;
	
	@Email
	@Column(unique = true	)
	@NotBlank
	private String email;
	
	@NotBlank
	@Size(min=8, message = "min 8 characters are required")
	private String password;
	@Enumerated(EnumType.STRING)
	private Role role;
	
	 @Pattern(regexp = "^\\+?[0-9]{10,15}$", message = "minimum and maximum 10 digits are reuired")
	private String phone;
	 
	private String profilePicture;
	
	
	private LocalDateTime dateOfRegistration = LocalDateTime.now();
}
