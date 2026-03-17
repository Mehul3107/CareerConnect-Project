package com.mehul.dto;

import java.util.List;

import com.mehul.enums.JobStatus;
import com.mehul.enums.JobType;
import com.mehul.enums.WorkMode;

import lombok.Data;

@Data
public class JobRequestDTO {

    private String title;
    private String description;
    private String location;
    private JobType jobType;
    private String salaryRange;
    private int requiredExperience;
    private WorkMode workMode;
    private JobStatus status;

    private List<Integer> skillIds;
    
    private List<String> newSkillNames;
    
}
