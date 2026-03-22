package com.studentclub.interfaces.user.dto;

import lombok.Data;

@Data
public class ResetPasswordRequest {
    private String username;
    private Long userId;
    private String newPassword;
}
