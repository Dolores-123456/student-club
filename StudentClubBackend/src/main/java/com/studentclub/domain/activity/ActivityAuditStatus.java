package com.studentclub.domain.activity;

import lombok.Getter;

@Getter
public enum ActivityAuditStatus {
    NOT_REQUIRED("无需审批"),
    REQUIRED("需要审批"),
    PASSED("审批通过"),
    REJECTED("审批拒绝");

    private final String description;

    ActivityAuditStatus(String description) {
        this.description = description;
    }
}
