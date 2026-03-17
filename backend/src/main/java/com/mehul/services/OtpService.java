package com.mehul.services;

import java.util.HashMap;
import java.util.Map;
import java.util.Random;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.mail.SimpleMailMessage;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.stereotype.Service;

@Service
public class OtpService {

    @Autowired
    private JavaMailSender mailSender;

    
    private final Map<String, String> otpStore = new HashMap<>();

    
    public void sendOtp(String email) {
        String otp = String.valueOf(new Random().nextInt(900000) + 100000); // 6 digit OTP
        otpStore.put(email, otp);

        SimpleMailMessage message = new SimpleMailMessage();
        message.setTo(email);
        message.setSubject("CareerConnect - Email Verification OTP");
        message.setText("Your OTP for email verification is: " + otp +
                "\n\nThis OTP is valid for your current session." +
                "\n\nDo not share this OTP with anyone." +
                "\n\nRegards,\nCareerConnect Team");

        mailSender.send(message);
    }

    
    public boolean verifyOtp(String email, String otp) {
        String storedOtp = otpStore.get(email);
        if (storedOtp != null && storedOtp.equals(otp)) {
            otpStore.remove(email); 
            return true;
        }
        return false;
    }
}