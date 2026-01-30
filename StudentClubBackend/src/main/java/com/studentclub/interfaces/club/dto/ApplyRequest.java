package com.studentclub.interfaces.club.dto;

import lombok.Data;

@Data
public class ApplyRequest {
    private Long userId;
    private String description;
}
