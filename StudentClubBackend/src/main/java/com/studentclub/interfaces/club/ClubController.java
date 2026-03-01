package com.studentclub.interfaces.club;

import com.studentclub.application.ClubService;
import com.studentclub.domain.club.Club;
import com.studentclub.domain.club.ClubMember;
import com.studentclub.domain.application.ApplicationRecord;
import com.studentclub.domain.application.ApplicationStatus;
import com.studentclub.interfaces.club.dto.ApplyRequest;
import com.studentclub.interfaces.club.dto.ClubRequest;
import com.studentclub.interfaces.club.dto.ClubStatisticsResponse;
import com.studentclub.interfaces.common.ApiResponse;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/clubs")
@RequiredArgsConstructor
public class ClubController {

    private final ClubService clubService;

    @PostMapping
    public ResponseEntity<ApiResponse<Club>> createClub(@RequestBody ClubRequest request) {
        Club club = clubService.createClub(request.getName(), request.getDescription(), request.getPresidentId());
        return ResponseEntity.ok(ApiResponse.success("Club created successfully", club));
    }

    @GetMapping("/statistics")
    @org.springframework.security.access.prepost.PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<ApiResponse<ClubStatisticsResponse>> getClubStatistics() {
        return ResponseEntity.ok(ApiResponse.success("Club statistics retrieved successfully",
                clubService.getClubStatistics()));
    }

    @GetMapping
    public ResponseEntity<ApiResponse<Page<Club>>> getAllClubs(@RequestParam(required = false) String keyword,
            @RequestParam(required = false) String status,
            @RequestParam(required = false, name = "president_id") Long presidentId,
            Pageable pageable) {
        return ResponseEntity.ok(ApiResponse.success("Clubs retrieved successfully",
                clubService.getAllClubs(keyword, status, presidentId, pageable)));
    }

    @GetMapping("/{id}")
    public ResponseEntity<ApiResponse<Club>> getClub(@PathVariable Long id) {
        return ResponseEntity.ok(ApiResponse.success("Club retrieved successfully",
                clubService.getClubById(id)));
    }

    @PutMapping("/{id}")
    public ResponseEntity<ApiResponse<Club>> updateClub(@PathVariable Long id, @RequestBody ClubRequest request) {
        return ResponseEntity.ok(ApiResponse.success("Club updated successfully",
                clubService.updateClub(id, request.getName(), request.getDescription(), request.getPresidentId())));
    }

    @PostMapping("/{id}/disband")
    public ResponseEntity<ApiResponse<Void>> disbandClub(@PathVariable Long id) {
        clubService.disbandClub(id);
        return ResponseEntity.ok(ApiResponse.success("Club disbanded successfully"));
    }

    @PostMapping("/{id}/join")
    public ResponseEntity<ApiResponse<Void>> joinClub(@PathVariable Long id,
            @RequestParam(required = false) Long userId,
            @RequestParam(name = "user_id", required = false) Long userIdSnakeCase) {
        Long actualUserId = userId != null ? userId : userIdSnakeCase;
        if (actualUserId == null) {
            return ResponseEntity.badRequest().body(ApiResponse.error("userId or user_id parameter is required"));
        }
        clubService.joinClub(id, actualUserId);
        return ResponseEntity.ok(ApiResponse.success("Joined club successfully"));
    }

    @PostMapping("/{id}/leave")
    public ResponseEntity<ApiResponse<Void>> leaveClub(@PathVariable Long id,
            @RequestParam(required = false) Long userId,
            @RequestParam(name = "user_id", required = false) Long userIdSnakeCase) {
        Long actualUserId = userId != null ? userId : userIdSnakeCase;
        if (actualUserId == null) {
            return ResponseEntity.badRequest().body(ApiResponse.error("userId or user_id parameter is required"));
        }
        clubService.leaveClub(id, actualUserId);
        return ResponseEntity.ok(ApiResponse.success("Left club successfully"));
    }

    @GetMapping("/{id}/members")
    public ResponseEntity<ApiResponse<Page<ClubMember>>> getMembers(@PathVariable Long id, Pageable pageable) {
        return ResponseEntity.ok(ApiResponse.success("Club members retrieved successfully",
                clubService.getClubMembers(id, pageable)));
    }

    @PostMapping("/{id}/apply")
    public ResponseEntity<ApiResponse<Void>> apply(@PathVariable Long id, @RequestBody ApplyRequest request) {
        clubService.applyToClub(id, request.getUserId(), request.getDescription());
        return ResponseEntity.ok(ApiResponse.success("Application submitted successfully"));
    }

    @GetMapping("/{id}/applications")
    public ResponseEntity<ApiResponse<Page<ApplicationRecord>>> getApplications(
            @PathVariable Long id,
            @RequestParam(required = false) Long userId,
            @RequestParam(name = "user_id", required = false) Long userIdSnakeCase,
            @RequestParam(required = false) ApplicationStatus status,
            Pageable pageable) {
        Long actualUserId = userId != null ? userId : userIdSnakeCase;
        return ResponseEntity.ok(ApiResponse.success("Applications retrieved successfully",
                clubService.getClubApplications(id, actualUserId, status, pageable)));
    }

    @PostMapping("/applications/{id}/approve")
    public ResponseEntity<ApiResponse<Void>> approveApplication(@PathVariable Long id) {
        clubService.approveApplication(id);
        return ResponseEntity.ok(ApiResponse.success("Application approved successfully"));
    }

    @PostMapping("/applications/{id}/reject")
    public ResponseEntity<ApiResponse<Void>> rejectApplication(@PathVariable Long id) {
        clubService.rejectApplication(id);
        return ResponseEntity.ok(ApiResponse.success("Application rejected successfully"));
    }
}
