package com.studentclub.interfaces.user;

import com.studentclub.application.ActivityService;
import com.studentclub.application.ClubService;
import com.studentclub.application.UserService;
import com.studentclub.domain.club.Club;
import com.studentclub.domain.user.User;
import com.studentclub.interfaces.activity.dto.ActivityResponse;
import com.studentclub.interfaces.common.ApiResponse;
import com.studentclub.interfaces.user.dto.LoginResponse;
import com.studentclub.interfaces.user.dto.ResetPasswordRequest;
import com.studentclub.interfaces.user.dto.UserInfoResponse;
import com.studentclub.interfaces.user.dto.UserLoginRequest;
import com.studentclub.interfaces.user.dto.UserRegisterRequest;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/users")
@RequiredArgsConstructor
public class UserController {

    private final UserService userService;
    private final ActivityService activityService;
    private final ClubService clubService;

    @PostMapping("/register")
    public ResponseEntity<ApiResponse<User>> register(@RequestBody UserRegisterRequest request) {
        User user = userService.register(request.getUsername(), request.getPassword(), request.getRole());
        return ResponseEntity.ok(ApiResponse.success("User registered successfully", user));
    }

    @PostMapping("/login")
    public ResponseEntity<ApiResponse<LoginResponse>> login(@RequestBody UserLoginRequest request) {
        String token = userService.login(request.getUsername(), request.getPassword());
        User user = userService.getUserByUsername(request.getUsername());
        return ResponseEntity.ok(ApiResponse.success("Login successful",
                new LoginResponse(token, user.getUsername(), user.getId())));
    }

    @GetMapping("/{id}")
    public ResponseEntity<ApiResponse<UserInfoResponse>> getUserInfo(@PathVariable Long id) {
        User user = userService.getUserById(id);
        return ResponseEntity.ok(ApiResponse.success("User info retrieved successfully",
                new UserInfoResponse(user.getId(), user.getUsername(), user.getRole().name())));
    }

    @GetMapping
    public ResponseEntity<ApiResponse<java.util.List<UserInfoResponse>>> listUsers(
            @RequestParam(required = false) String keyword) {
        java.util.List<User> users = userService.getAllUsers(keyword);
        java.util.List<UserInfoResponse> response = users.stream()
                .map(user -> new UserInfoResponse(user.getId(), user.getUsername(), user.getRole().name()))
                .collect(java.util.stream.Collectors.toList());
        return ResponseEntity.ok(ApiResponse.success("Users retrieved successfully", response));
    }

    @PostMapping("/reset-password")
    public ResponseEntity<ApiResponse<Void>> resetPassword(@RequestBody ResetPasswordRequest request) {
        userService.resetPassword(request.getUsername(), request.getUserId(), request.getNewPassword());
        return ResponseEntity.ok(ApiResponse.success("密码重置成功", null));
    }

    @GetMapping("/{id}/activities")
    public ResponseEntity<ApiResponse<java.util.List<ActivityResponse>>> getUserActivities(@PathVariable Long id) {
        java.util.List<ActivityResponse> activities = activityService.getUserActivities(id);
        return ResponseEntity.ok(ApiResponse.success("获取成功", activities));
    }

    @GetMapping("/{id}/clubs")
    public ResponseEntity<ApiResponse<java.util.List<Club>>> getUserClubs(@PathVariable Long id) {
        java.util.List<Club> clubs = clubService.getUserClubs(id);
        return ResponseEntity.ok(ApiResponse.success("获取成功", clubs));
    }
}
