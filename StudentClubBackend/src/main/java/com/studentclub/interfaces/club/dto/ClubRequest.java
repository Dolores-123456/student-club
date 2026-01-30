package com.studentclub.interfaces.club.dto;

import lombok.Data;

@Data
public class ClubRequest {
    private String name;
    private String description;
    private Long presidentId;
}
