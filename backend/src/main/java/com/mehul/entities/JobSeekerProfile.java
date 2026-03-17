package com.mehul.entities;

import java.util.List;

import com.fasterxml.jackson.annotation.JsonIgnoreProperties;

import jakarta.persistence.CascadeType;
import jakarta.persistence.Entity;
import jakarta.persistence.FetchType;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.JoinTable;
import jakarta.persistence.ManyToMany;
import jakarta.persistence.OneToMany;
import jakarta.persistence.OneToOne;
import jakarta.validation.constraints.NotBlank;
import lombok.Data;

@Entity
@Data
@JsonIgnoreProperties({"hibernateLazyInitializer", "handler"})
public class JobSeekerProfile {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private int id;

    @OneToOne
    @JoinColumn(name = "user_id", unique = true, nullable = false)
    private User user;

    private String resumeFileName;

    @NotBlank
    private String preferredJobType;

    private String linkedinProfile;

    @ManyToMany
    @JoinTable(
        name = "jobSeekerSkill",
        joinColumns = @JoinColumn(name = "job_seeker_profile_id"),
        inverseJoinColumns = @JoinColumn(name = "skill_id")
    )
    private List<Skill> skills;

    
    @OneToMany(mappedBy = "jobSeekerProfile", cascade = CascadeType.ALL, fetch = FetchType.EAGER)
    @JsonIgnoreProperties("jobSeekerProfile")
    private List<Certification> certifications;

    
    @OneToMany(mappedBy = "jobSeekerProfile", cascade = CascadeType.ALL, fetch = FetchType.EAGER)
    @JsonIgnoreProperties("jobSeekerProfile")
    private List<Education> educations;

    
    @OneToMany(mappedBy = "jobSeekerProfile", cascade = CascadeType.ALL, fetch = FetchType.EAGER)
    @JsonIgnoreProperties("jobSeekerProfile")
    private List<Experience> experiences;
}