package com.mehul.services;

import java.io.File;
import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;
import java.util.ArrayList;
import java.util.List;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import com.mehul.entities.JobSeekerProfile;
import com.mehul.entities.Skill;
import com.mehul.entities.User;
import com.mehul.repositories.JobSeekerProfileRepository;
import com.mehul.repositories.SkillRepository;
import com.mehul.repositories.UserRepository;
import com.mehul.response.UniversalResponse;

import jakarta.transaction.Transactional;

@Service
public class JobSeekerProfileService {

    @Autowired
    JobSeekerProfileRepository profileRepository;

    @Autowired
    UserRepository userRepository;

    @Autowired
    SkillRepository skillRepository;

    @Autowired
    UniversalResponse response;

    private final String UPLOAD_DIR = "uploads/resumes/";

    
    private String generateFileName(MultipartFile file) {
        String timestamp = LocalDateTime.now()
            .format(DateTimeFormatter.ofPattern("yyyyMMdd_HHmmss"));
        String originalName = file.getOriginalFilename();
        return timestamp + "_" + originalName;
    }

    
    @Transactional
    public ResponseEntity<?> createProfile(int userId,
                                           String preferredJobType,
                                           String linkedinProfile,
                                           List<Integer> skillIds,
                                           List<String> newSkillNames,
                                           MultipartFile resumeFile) {

        Optional<User> existingUser = userRepository.findById(userId);

        if (existingUser.isEmpty()) {
            return response.send("User not found", null, HttpStatus.NOT_FOUND);
        }

        if (profileRepository.existsByUser(existingUser.get())) {
            return response.send("Profile already exists", null, HttpStatus.BAD_REQUEST);
        }

        JobSeekerProfile profile = new JobSeekerProfile();
        profile.setUser(existingUser.get());
        profile.setPreferredJobType(preferredJobType);
        profile.setLinkedinProfile(linkedinProfile);

        
        List<Skill> skills = new ArrayList<>();

        if (skillIds != null && !skillIds.isEmpty()) {
            skills.addAll(skillRepository.findAllById(skillIds));
        }

        if (newSkillNames != null && !newSkillNames.isEmpty()) {
            for (String skillName : newSkillNames) {
                if (skillName == null || skillName.isBlank()) continue;
                String cleanedName = skillName.trim().toLowerCase();
                if (cleanedName.length() < 2) continue;
                Skill skill = skillRepository
                    .findBySkillNameIgnoreCase(cleanedName)
                    .orElseGet(() -> {
                        Skill newSkill = new Skill();
                        newSkill.setSkillName(cleanedName);
                        return skillRepository.saveAndFlush(newSkill);
                    });
                boolean alreadyAdded = skills.stream()
                    .anyMatch(s -> s.getId() == skill.getId());
                if (!alreadyAdded) skills.add(skill);
            }
        }

        profile.setSkills(skills);

        
        if (resumeFile != null && !resumeFile.isEmpty()) {
            try {
                File directory = new File(UPLOAD_DIR);
                if (!directory.exists()) directory.mkdirs();

                String fileName = generateFileName(resumeFile); 
                Path filePath = Paths.get(UPLOAD_DIR + fileName);
                Files.write(filePath, resumeFile.getBytes());
                profile.setResumeFileName(fileName);

            } catch (IOException e) {
                return response.send("Error uploading resume", null, HttpStatus.INTERNAL_SERVER_ERROR);
            }
        }

        JobSeekerProfile savedProfile = profileRepository.save(profile);
        return response.send("Profile created successfully", savedProfile, HttpStatus.CREATED);
    }

    
    public ResponseEntity<?> getProfileByUser(int userId) {

        Optional<User> user = userRepository.findById(userId);
        if (user.isEmpty()) {
            return response.send("User not found", null, HttpStatus.NOT_FOUND);
        }

        Optional<JobSeekerProfile> profile = profileRepository.findByUser(user.get());
        if (profile.isEmpty()) {
            return response.send("Profile not found", null, HttpStatus.NOT_FOUND);
        }

        return response.send("Profile fetched successfully", profile.get(), HttpStatus.OK);
    }

    
    public ResponseEntity<?> updateProfile(int userId,
                                       String preferredJobType,
                                       String linkedinProfile,
                                       List<Integer> skillIds,
                                       List<String> newSkillNames,
                                       MultipartFile resumeFile) {

    Optional<User> user = userRepository.findById(userId);
    if (user.isEmpty()) {
        return response.send("User not found", null, HttpStatus.NOT_FOUND);
    }

    Optional<JobSeekerProfile> existingProfile = profileRepository.findByUser(user.get());
    if (existingProfile.isEmpty()) {
        return response.send("Profile not found", null, HttpStatus.NOT_FOUND);
    }

    JobSeekerProfile profile = existingProfile.get();
    profile.setPreferredJobType(preferredJobType);
    profile.setLinkedinProfile(linkedinProfile);

    
    List<Skill> skills = new ArrayList<>();

    
    if (skillIds != null && !skillIds.isEmpty()) {
        skills.addAll(skillRepository.findAllById(skillIds));
    }

    
    if (newSkillNames != null && !newSkillNames.isEmpty()) {
        for (String skillName : newSkillNames) {
            if (skillName == null || skillName.isBlank()) continue;
            String cleanedName = skillName.trim().toLowerCase();
            if (cleanedName.length() < 2) continue;
            Skill skill = skillRepository
                .findBySkillNameIgnoreCase(cleanedName)
                .orElseGet(() -> {
                    Skill newSkill = new Skill();
                    newSkill.setSkillName(cleanedName);
                    return skillRepository.saveAndFlush(newSkill);
                });
            boolean alreadyAdded = skills.stream()
                .anyMatch(s -> s.getId() == skill.getId());
            if (!alreadyAdded) skills.add(skill);
        }
    }

    profile.setSkills(skills);

    
    if (resumeFile != null && !resumeFile.isEmpty()) {
        try {
            String fileName = generateFileName(resumeFile);
            Path filePath = Paths.get(UPLOAD_DIR + fileName);
            Files.write(filePath, resumeFile.getBytes());
            profile.setResumeFileName(fileName);
        } catch (IOException e) {
            return response.send("Error updating resume", null, HttpStatus.INTERNAL_SERVER_ERROR);
        }
    }

    JobSeekerProfile updatedProfile = profileRepository.save(profile);
    return response.send("Profile updated successfully", updatedProfile, HttpStatus.OK);
}

    
    public ResponseEntity<?> deleteProfile(int userId) {

        Optional<User> user = userRepository.findById(userId);
        if (user.isEmpty()) {
            return response.send("User not found", null, HttpStatus.NOT_FOUND);
        }

        Optional<JobSeekerProfile> profile = profileRepository.findByUser(user.get());
        if (profile.isEmpty()) {
            return response.send("Profile not found", null, HttpStatus.NOT_FOUND);
        }

        profileRepository.delete(profile.get());
        return response.send("Profile deleted successfully", null, HttpStatus.OK);
    }
    
    public ResponseEntity<?> getProfileById(int profileId) {
        Optional<JobSeekerProfile> profile = profileRepository.findById(profileId);
        if (profile.isEmpty()) {
            return response.send("Profile not found", null, HttpStatus.NOT_FOUND);
        }
        return response.send("Profile fetched", profile.get(), HttpStatus.OK);
    }
}	