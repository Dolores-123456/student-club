package com.studentclub.domain.activity;

import lombok.Getter;

@Getter
public enum ActivityStatus {
    ACTIVE("进行中"),
    ENDED("已结束");

    private final String description;

    ActivityStatus(String description) {
        this.description = description;
    }
}
