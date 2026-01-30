package com.studentclub.domain.application;

import lombok.Getter;

@Getter
public enum ApplicationStatus {
    PENDING("申请中"),
    APPROVED("已同意"),
    REJECTED("已拒绝");

    private final String description;

    ApplicationStatus(String description) {
        this.description = description;
    }
}
