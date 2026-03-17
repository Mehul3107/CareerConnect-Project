package com.mehul.entities;

import java.time.LocalDate;

import com.mehul.enums.SubscriptionPlan;

import jakarta.persistence.Entity;
import jakarta.persistence.EnumType;
import jakarta.persistence.Enumerated;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.OneToOne;
import jakarta.persistence.PrePersist;
import jakarta.validation.constraints.NotNull;
import lombok.Data;

@Entity
@Data
public class Subscription {
	@Id
	@GeneratedValue(strategy = GenerationType.IDENTITY)
	private int id;
	
	@OneToOne
	@JoinColumn(name = "user_id", unique = true, nullable = false)
	private User user;
	
	@Enumerated(EnumType.STRING)
	@NotNull
	private SubscriptionPlan planType;
	
	
	private LocalDate startDate = LocalDate.now();
	
	private LocalDate endDate;
	
	private boolean isActive;
	
	@PrePersist
	public void onCreate()
	{
		if(this.planType == SubscriptionPlan.PRO)
		{
			this.endDate = startDate.plusMonths(6);
			this.isActive = true;
		}
		else
		{
			this.endDate = startDate.plusYears(100);
			this.isActive = true;
		}
	}
	
	
}
