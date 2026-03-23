package com.studentclub.application;

import com.studentclub.domain.activity.*;
import com.studentclub.domain.club.Club;
import com.studentclub.domain.club.ClubRepository;
import com.studentclub.domain.user.User;
import com.studentclub.domain.user.UserRepository;
import com.studentclub.domain.user.UserRole;
import com.studentclub.interfaces.activity.dto.ActivityCommentResponse;
import com.studentclub.interfaces.activity.dto.ActivityParticipantResponse;
import com.studentclub.interfaces.activity.dto.ActivityResponse;
import com.studentclub.interfaces.activity.dto.ActivityStatisticsResponse;
import com.studentclub.interfaces.activity.dto.ActivityStatisticsGlobalResponse;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageImpl;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import org.springframework.lang.NonNull;
import java.time.Instant;
import java.time.LocalDateTime;
import java.time.ZoneId;
import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class ActivityService {

    private final ActivityRepository activityRepository;
    private final ActivityParticipantRepository participantRepository;
    private final ActivityCommentRepository commentRepository;
    private final UserRepository userRepository;
    private final ClubRepository clubRepository;

    @Transactional
    public Activity publishActivity(Long clubId, String title, String content, Long startTime,
            String location, ActivityAuditStatus auditStatus, String image) {
        if (ActivityAuditStatus.PASSED.equals(auditStatus)) {
            throw new IllegalArgumentException("Activities cannot be published with PASSED status");
        }

        Club club = clubRepository.findById(clubId)
                .orElseThrow(() -> new IllegalArgumentException("Club not found"));
        if (!club.isActive()) {
            throw new IllegalArgumentException("Operation failed: The club has been disbanded");
        }

        LocalDateTime startDateTime = LocalDateTime.ofInstant(Instant.ofEpochMilli(startTime), ZoneId.systemDefault());
        Activity activity = new Activity(clubId, title, content, startDateTime, location, auditStatus);
        activity.setImage(image);
        Activity savedActivity = activityRepository.save(activity);

        // Automatically add the club president as a participant
        ActivityParticipant participant = new ActivityParticipant(savedActivity.getId(), club.getPresidentId());
        participantRepository.save(participant);

        return savedActivity;
    }

    public Page<ActivityResponse> getClubActivities(Long clubId, String keyword, ActivityStatus status,
            List<ActivityAuditStatus> auditStatuses,
            Pageable pageable) {
        Page<Activity> activities = activityRepository.findByClubId(clubId, keyword, status, auditStatuses, pageable);
        return activities.map(this::toResponse);
    }

    @Transactional
    public void archiveActivity(Long id) {
        Activity activity = getActivityEntity(id);
        activity.setStatus(ActivityStatus.ENDED);
        activityRepository.save(activity);
    }

    public ActivityResponse getActivityById(Long id) {
        return toResponse(getActivityEntity(id));
    }

    private Activity getActivityEntity(Long id) {
        return activityRepository.findById(id)
                .orElseThrow(() -> new IllegalArgumentException("Activity not found"));
    }

    private ActivityResponse toResponse(Activity activity) {
        ActivityResponse response = new ActivityResponse();
        response.setId(activity.getId());
        response.setClubId(activity.getClubId());
        response.setClubName(activity.getClubName());
        response.setTitle(activity.getTitle());
        response.setContent(activity.getContent());
        response.setStartTime(activity.getStartTime());
        response.setLocation(activity.getLocation());
        response.setStatus(activity.getStatus());
        response.setAuditStatus(activity.getAuditStatus());
        response.setImage(activity.getImage());
        
        // Set registered count
        long registeredCount = participantRepository.countByActivityId(activity.getId());
        response.setRegisteredCount(registeredCount);
        
        // Default max_participants to null (no limit)
        response.setMaxParticipants(null);
        
        // Set credit from activity entity
        response.setCredit(activity.getCredit() != null ? activity.getCredit() : 0.0);
        
        return response;
    }

    @Transactional
    public void signUp(Long activityId, String username) {
        User user = userRepository.findByUsername(username)
                .orElseThrow(() -> new IllegalArgumentException("User not found"));
        Long userId = user.getId();

        if (!activityRepository.existsById(activityId)) {
            throw new IllegalArgumentException("Activity not found");
        }
        if (participantRepository.existsByActivityIdAndUserId(activityId, userId)) {
            throw new IllegalArgumentException("User already signed up");
        }
        ActivityParticipant participant = new ActivityParticipant(activityId, userId);
        participantRepository.save(participant);
    }

    @Transactional
    public void checkIn(Long activityId, String username) {
        User user = userRepository.findByUsername(username)
                .orElseThrow(() -> new IllegalArgumentException("User not found"));
        Long userId = user.getId();

        ActivityParticipant participant = participantRepository.findByActivityIdAndUserId(activityId, userId)
                .orElseThrow(() -> new IllegalArgumentException("User not registered for this activity"));

        if (participant.getCheckinTime() != null) {
            throw new IllegalArgumentException("User already checked in");
        }
        participant.setCheckinTime(LocalDateTime.now());
        participantRepository.save(participant);
    }

    public Page<ActivityParticipantResponse> getParticipants(Long activityId, @NonNull Pageable pageable) {
        Page<ActivityParticipant> participants = participantRepository.findByActivityId(activityId, pageable);

        List<ActivityParticipantResponse> responses = participants.getContent().stream()
                .map(participant -> {
                    User user = userRepository.findById(participant.getUserId())
                            .orElse(null);
                    String username = user != null ? user.getUsername() : "Unknown";

                    return new ActivityParticipantResponse(
                            participant.getId(),
                            participant.getActivityId(),
                            participant.getUserId(),
                            username,
                            participant.getSignupTime(),
                            participant.getCheckinTime());
                })
                .collect(Collectors.toList());

        return new PageImpl<>(java.util.Objects.requireNonNull(responses), pageable, participants.getTotalElements());
    }

    @Transactional
    public ActivityResponse updateActivity(Long id, String title, String content, Long startTime, String location,
            ActivityAuditStatus newAuditStatus, String operatorUsername, String image) {
        Activity activity = getActivityEntity(id);
        User operator = userRepository.findByUsername(operatorUsername)
                .orElseThrow(() -> new IllegalArgumentException("Operator not found"));

        if (newAuditStatus != null && !newAuditStatus.equals(activity.getAuditStatus())) {
            if (ActivityAuditStatus.PASSED.equals(newAuditStatus)) {
                if (!UserRole.ADMIN.equals(operator.getRole())) {
                    throw new IllegalArgumentException("Only administrators can approve activities");
                }
                if (!ActivityAuditStatus.REQUIRED.equals(activity.getAuditStatus())) {
                    throw new IllegalArgumentException("Only activities with REQUIRED audit status can be approved");
                }
            }
            activity.setAuditStatus(newAuditStatus);
        }

        if (title != null) {
            activity.setTitle(title);
        }
        if (content != null) {
            activity.setContent(content);
        }
        if (startTime != null) {
            LocalDateTime startDateTime = LocalDateTime.ofInstant(Instant.ofEpochMilli(startTime),
                    ZoneId.systemDefault());
            activity.setStartTime(startDateTime);
        }
        if (location != null) {
            activity.setLocation(location);
        }
        if (image != null) {
            activity.setImage(image);
        }

        return toResponse(activityRepository.save(activity));
    }

    @Transactional
    public void approveActivity(Long id, String operatorUsername) {
        Activity activity = getActivityEntity(id);
        User operator = userRepository.findByUsername(operatorUsername)
                .orElseThrow(() -> new IllegalArgumentException("Operator not found"));

        if (!UserRole.ADMIN.equals(operator.getRole())) {
            throw new IllegalArgumentException("Only administrators can approve activities");
        }
        if (!ActivityStatus.ACTIVE.equals(activity.getStatus())) {
            throw new IllegalArgumentException("Only ACTIVE activities can be approved");
        }
        if (!ActivityAuditStatus.REQUIRED.equals(activity.getAuditStatus())) {
            throw new IllegalArgumentException("Only activities with REQUIRED audit status can be approved");
        }
        activity.setAuditStatus(ActivityAuditStatus.PASSED);
        activityRepository.save(activity);
    }

    @Transactional
    public void rejectActivity(Long id, String operatorUsername) {
        Activity activity = getActivityEntity(id);
        User operator = userRepository.findByUsername(operatorUsername)
                .orElseThrow(() -> new IllegalArgumentException("Operator not found"));

        if (!UserRole.ADMIN.equals(operator.getRole())) {
            throw new IllegalArgumentException("Only administrators can reject activities");
        }
        if (!ActivityStatus.ACTIVE.equals(activity.getStatus())) {
            throw new IllegalArgumentException("Only ACTIVE activities can be rejected");
        }
        if (!ActivityAuditStatus.REQUIRED.equals(activity.getAuditStatus())) {
            throw new IllegalArgumentException("Only activities with REQUIRED audit status can be rejected");
        }
        activity.setAuditStatus(ActivityAuditStatus.REJECTED);
        activityRepository.save(activity);
    }

    public ActivityStatisticsResponse getActivityStatistics(Long activityId) {
        if (!activityRepository.existsById(activityId)) {
            throw new IllegalArgumentException("Activity not found");
        }
        long signups = participantRepository.countByActivityId(activityId);
        long checkins = participantRepository.countByActivityIdAndCheckinTimeIsNotNull(activityId);
        return new ActivityStatisticsResponse(activityId, signups, checkins);
    }

    public ActivityStatisticsGlobalResponse getActivityGlobalStatistics() {
        long total = activityRepository.countAll();
        long active = activityRepository.countByStatusActive();
        long ended = activityRepository.countByStatusEnded();
        return new ActivityStatisticsGlobalResponse(total, active, ended);
    }

    @Transactional
    public void addComment(Long activityId, String username, String content) {
        User user = userRepository.findByUsername(username)
                .orElseThrow(() -> new IllegalArgumentException("User not found"));
        Long userId = user.getId();

        if (!activityRepository.existsById(activityId)) {
            throw new IllegalArgumentException("Activity not found");
        }

        if (!participantRepository.existsByActivityIdAndUserId(activityId, userId)) {
            throw new IllegalArgumentException("Only participants can comment");
        }

        ActivityComment comment = new ActivityComment();
        comment.setActivityId(activityId);
        comment.setUserId(userId);
        comment.setContent(content);
        comment.setCreateTime(LocalDateTime.now());
        commentRepository.save(comment);
    }

    public List<ActivityCommentResponse> getComments(Long activityId) {
        if (!activityRepository.existsById(activityId)) {
            throw new IllegalArgumentException("Activity not found");
        }

        List<ActivityComment> comments = commentRepository.findByActivityId(activityId);
        return comments.stream()
                .map(comment -> {
                    User user = userRepository.findById(comment.getUserId())
                            .orElse(null);
                    String username = user != null ? user.getUsername() : "Unknown";

                    return new ActivityCommentResponse(
                            comment.getId(),
                            comment.getActivityId(),
                            comment.getUserId(),
                            username,
                            comment.getContent(),
                            comment.getCreateTime()
                    );
                })
                .collect(java.util.stream.Collectors.toList());
    }

    public boolean canComment(Long activityId, String username) {
        User user = userRepository.findByUsername(username)
                .orElseThrow(() -> new IllegalArgumentException("User not found"));
        Long userId = user.getId();

        if (!activityRepository.existsById(activityId)) {
            return false;
        }

        return participantRepository.existsByActivityIdAndUserId(activityId, userId);
    }

    public List<ActivityResponse> getUserActivities(Long userId) {
        List<Long> activityIds = participantRepository.findActivityIdsByUserId(userId);
        List<Activity> activities = activityRepository.findByIdIn(activityIds);
        return activities.stream().map(this::toResponse).collect(Collectors.toList());
    }
}
