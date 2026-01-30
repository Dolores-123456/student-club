package com.studentclub.interfaces.user.dto;

import com.studentclub.domain.user.UserRole;
import lombok.Data;

@Data
public class UserRegisterRequest {
    private String username;
    private String password;
    private UserRole role;
}
