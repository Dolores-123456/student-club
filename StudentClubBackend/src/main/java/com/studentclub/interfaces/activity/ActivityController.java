package com.studentclub.interfaces.activity;

import com.studentclub.application.ActivityService;
import com.studentclub.domain.activity.Activity;
import com.studentclub.domain.activity.ActivityStatus;
import com.studentclub.domain.activity.ActivityAuditStatus;
import com.studentclub.interfaces.activity.dto.ActivityCommentRequest;
import com.studentclub.interfaces.activity.dto.ActivityCommentResponse;
import com.studentclub.interfaces.activity.dto.ActivityParticipantResponse;
import com.studentclub.interfaces.activity.dto.ActivityRequest;
import com.studentclub.interfaces.activity.dto.ActivityResponse;
import com.studentclub.interfaces.activity.dto.ActivityStatisticsResponse;
import com.studentclub.interfaces.activity.dto.ActivityStatisticsGlobalResponse;
import com.studentclub.interfaces.common.ApiResponse;
import lombok.RequiredArgsConstructor;
import org.springframework.lang.NonNull;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.nio.file.*;
import java.util.UUID;

@RestController
@RequestMapping("/api/activities")
@RequiredArgsConstructor
public class ActivityController {

    private final ActivityService activityService;

    private String getCurrentUsername() {
        return SecurityContextHolder.getContext().getAuthentication().getName();
    }

    @GetMapping("/statistics")
    @org.springframework.security.access.prepost.PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<ApiResponse<ActivityStatisticsGlobalResponse>> getActivityGlobalStatistics() {
        return ResponseEntity.ok(ApiResponse.success("Activity statistics retrieved successfully",
                activityService.getActivityGlobalStatistics()));
    }

    @PostMapping
    public ResponseEntity<ApiResponse<Activity>> publishActivity(
            @RequestPart(value = "request") ActivityRequest request,
            @RequestPart(value = "image", required = false) MultipartFile imageFile) {
        
        String imageUrl = request.getImage();
        if (imageFile != null && !imageFile.isEmpty()) {
            try {
                imageUrl = saveImage(imageFile);
            } catch (IOException e) {
                return ResponseEntity.internalServerError().body(ApiResponse.error("Failed to upload image: " + e.getMessage()));
            }
        }
        
        Activity activity = activityService.publishActivity(
                request.getClubId(),
                request.getTitle(),
                request.getContent(),
                request.getStartTime(),
                request.getLocation(),
                request.getAuditStatus(),
                imageUrl);
        return ResponseEntity.ok(ApiResponse.success("Activity published successfully", activity));
    }

    @GetMapping
    public ResponseEntity<ApiResponse<Page<ActivityResponse>>> getActivities(
            @RequestParam(required = false) Long clubId,
            @RequestParam(name = "club_id", required = false) Long clubIdSnakeCase,
            @RequestParam(required = false) String keyword,
            @RequestParam(required = false) ActivityStatus status,
            @RequestParam(required = false) String auditStatus,
            @RequestParam(name = "audit_status", required = false) String auditStatusSnakeCase,
            @NonNull Pageable pageable) {
        Long actualClubId = clubId != null ? clubId : clubIdSnakeCase;
        java.util.List<ActivityAuditStatus> actualAuditStatuses = parseAuditStatuses(auditStatus, auditStatusSnakeCase);
        return ResponseEntity.ok(ApiResponse.success("Activities retrieved successfully",
                activityService.getClubActivities(actualClubId, keyword, status,
                        actualAuditStatuses.isEmpty() ? null : actualAuditStatuses, pageable)));
    }
    
    private java.util.List<ActivityAuditStatus> parseAuditStatuses(String... auditStatusParams) {
        java.util.List<ActivityAuditStatus> result = new java.util.ArrayList<>();
        for (String param : auditStatusParams) {
            if (param != null && !param.isEmpty()) {
                String cleanedParam = param;
                if (param.startsWith("[")) {
                    cleanedParam = param.replace("[", "").replace("]", "").replace("\"", "");
                }
                for (String value : cleanedParam.split(",")) {
                    if (!value.trim().isEmpty()) {
                        result.add(ActivityAuditStatus.valueOf(value.trim()));
                    }
                }
            }
        }
        return result;
    }

    @PostMapping("/{id:[0-9]+}/archive")
    public ResponseEntity<ApiResponse<Void>> archiveActivity(@PathVariable Long id) {
        activityService.archiveActivity(id);
        return ResponseEntity.ok(ApiResponse.success("Activity archived successfully"));
    }

    @GetMapping("/{id:[0-9]+}")
    public ResponseEntity<ApiResponse<ActivityResponse>> getActivity(@PathVariable Long id) {
        return ResponseEntity.ok(ApiResponse.success("Activity retrieved successfully",
                activityService.getActivityById(id)));
    }

    @PostMapping("/{id:[0-9]+}/signup")
    public ResponseEntity<ApiResponse<Void>> signUp(@PathVariable Long id) {
        activityService.signUp(id, getCurrentUsername());
        return ResponseEntity.ok(ApiResponse.success("Successfully signed up for the activity"));
    }

    @PostMapping("/{id:[0-9]+}/checkin")
    public ResponseEntity<ApiResponse<Void>> checkIn(@PathVariable Long id) {
        activityService.checkIn(id, getCurrentUsername());
        return ResponseEntity.ok(ApiResponse.success("Successfully checked in to the activity"));
    }

    @GetMapping("/{id:[0-9]+}/registrations")
    public ResponseEntity<ApiResponse<Page<ActivityParticipantResponse>>> getRegistrations(@PathVariable Long id,
            @NonNull Pageable pageable) {
        return ResponseEntity.ok(ApiResponse.success("Activity registrations retrieved successfully",
                activityService.getParticipants(id, pageable)));
    }

    @PutMapping("/{id:[0-9]+}")
    public ResponseEntity<ApiResponse<ActivityResponse>> updateActivity(
            @PathVariable Long id,
            @RequestPart(value = "request") ActivityRequest request,
            @RequestPart(value = "image", required = false) MultipartFile imageFile) {
        
        String imageUrl = request.getImage();
        if (imageFile != null && !imageFile.isEmpty()) {
            try {
                imageUrl = saveImage(imageFile);
            } catch (IOException e) {
                return ResponseEntity.internalServerError().body(ApiResponse.error("Failed to upload image: " + e.getMessage()));
            }
        }
        
        return ResponseEntity.ok(ApiResponse.success("Activity updated successfully",
                activityService.updateActivity(id, request.getTitle(), request.getContent(), request.getStartTime(),
                        request.getLocation(), request.getAuditStatus(), getCurrentUsername(), imageUrl)));
    }

    @PostMapping("/{id:[0-9]+}/approve")
    @org.springframework.security.access.prepost.PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<ApiResponse<Void>> approveActivity(@PathVariable Long id) {
        activityService.approveActivity(id, getCurrentUsername());
        return ResponseEntity.ok(ApiResponse.success("Activity approved successfully"));
    }

    @PostMapping("/{id:[0-9]+}/reject")
    @org.springframework.security.access.prepost.PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<ApiResponse<Void>> rejectActivity(@PathVariable Long id) {
        activityService.rejectActivity(id, getCurrentUsername());
        return ResponseEntity.ok(ApiResponse.success("Activity rejected successfully"));
    }

    @GetMapping("/{id:[0-9]+}/statistics")
    public ResponseEntity<ApiResponse<ActivityStatisticsResponse>> getActivityStatistics(@PathVariable Long id) {
        return ResponseEntity.ok(ApiResponse.success("Activity statistics retrieved successfully",
                activityService.getActivityStatistics(id)));
    }

    private String saveImage(MultipartFile file) throws IOException {
        String uploadDir = "uploads/images";
        Path uploadPath = Paths.get(uploadDir);
        if (!Files.exists(uploadPath)) {
            Files.createDirectories(uploadPath);
        }

        String originalFilename = file.getOriginalFilename();
        String extension = "";
        if (originalFilename != null && originalFilename.contains(".")) {
            extension = originalFilename.substring(originalFilename.lastIndexOf("."));
        }
        String filename = UUID.randomUUID().toString() + extension;

        Path filePath = uploadPath.resolve(filename);
        Files.copy(file.getInputStream(), filePath, StandardCopyOption.REPLACE_EXISTING);

        return "/api/uploads/images/" + filename;
    }

    @PostMapping("/{id:[0-9]+}/comments")
    public ResponseEntity<ApiResponse<Void>> addComment(@PathVariable Long id, @RequestBody ActivityCommentRequest request) {
        activityService.addComment(id, getCurrentUsername(), request.getContent());
        return ResponseEntity.ok(ApiResponse.success("Comment added successfully"));
    }

    @GetMapping("/{id:[0-9]+}/comments")
    public ResponseEntity<ApiResponse<java.util.List<ActivityCommentResponse>>> getComments(@PathVariable Long id) {
        return ResponseEntity.ok(ApiResponse.success("Comments retrieved successfully",
                activityService.getComments(id)));
    }

    @GetMapping("/{id:[0-9]+}/can-comment")
    public ResponseEntity<ApiResponse<java.util.Map<String, Boolean>>> canComment(@PathVariable Long id) {
        boolean canComment = activityService.canComment(id, getCurrentUsername());
        java.util.Map<String, Boolean> result = new java.util.HashMap<>();
        result.put("canComment", canComment);
        return ResponseEntity.ok(ApiResponse.success("Can comment status retrieved successfully", result));
    }

}
