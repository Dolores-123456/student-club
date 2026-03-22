package com.studentclub.interfaces.club.dto;

import com.fasterxml.jackson.annotation.JsonAlias;
import lombok.Data;

@Data
public class ClubRequest {
    private String name;
    private String description;
    @JsonAlias("president_id")
    private Long presidentId;
    private String image;
}
