package com.studentclub.interfaces;

import com.studentclub.interfaces.common.ApiResponse;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.HashMap;
import java.util.Map;

@RestController
public class RootController {

    @GetMapping("/")
    public ApiResponse<Map<String, String>> index() {
        Map<String, String> response = new HashMap<>();
        response.put("status", "UP");
        response.put("message", "Welcome to Student Club Management System API");
        response.put("endpoints", "/api/clubs, /api/users, /api/activities");
        return ApiResponse.success("Welcome", response);
    }
}
