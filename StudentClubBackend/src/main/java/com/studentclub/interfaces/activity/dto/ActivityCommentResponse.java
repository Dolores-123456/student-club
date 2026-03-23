package com.studentclub.interfaces.activity.dto;

import java.time.LocalDateTime;

public class ActivityCommentResponse {
    private Long id;
    private Long activityId;
    private Long userId;
    private String username;
    private String content;
    private LocalDateTime createTime;

    public ActivityCommentResponse(Long id, Long activityId, Long userId, String username, String content, LocalDateTime createTime) {
        this.id = id;
        this.activityId = activityId;
        this.userId = userId;
        this.username = username;
        this.content = content;
        this.createTime = createTime;
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public Long getActivityId() {
        return activityId;
    }

    public void setActivityId(Long activityId) {
        this.activityId = activityId;
    }

    public Long getUserId() {
        return userId;
    }

    public void setUserId(Long userId) {
        this.userId = userId;
    }

    public String getUsername() {
        return username;
    }

    public void setUsername(String username) {
        this.username = username;
    }

    public String getContent() {
        return content;
    }

    public void setContent(String content) {
        this.content = content;
    }

    public LocalDateTime getCreateTime() {
        return createTime;
    }

    public void setCreateTime(LocalDateTime createTime) {
        this.createTime = createTime;
    }
}