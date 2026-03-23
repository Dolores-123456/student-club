package com.studentclub.infrastructure.persistence;

import com.studentclub.domain.activity.ActivityParticipant;
import com.studentclub.domain.activity.ActivityParticipantRepository;
import com.studentclub.infrastructure.persistence.mapper.ActivityParticipantMapper;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Component;

import java.util.List;
import java.util.Optional;

@Component
@RequiredArgsConstructor
public class ActivityParticipantRepositoryImpl implements ActivityParticipantRepository {

    private final ActivityParticipantMapper participantMapper;

    @Override
    public ActivityParticipant save(ActivityParticipant participant) {
        if (participant.getId() == null) {
            participantMapper.insert(participant);
        } else {
            participantMapper.update(participant);
        }
        return participant;
    }

    @Override
    public Page<ActivityParticipant> findByActivityId(Long activityId, Pageable pageable) {
        com.github.pagehelper.Page<ActivityParticipant> page = com.github.pagehelper.PageHelper
                .startPage(pageable.getPageNumber() + 1, pageable.getPageSize());
        List<ActivityParticipant> participants = participantMapper.findByActivityId(activityId);
        return new org.springframework.data.domain.PageImpl<>(participants, pageable, page.getTotal());
    }

    @Override
    public Optional<ActivityParticipant> findByActivityIdAndUserId(Long activityId, Long userId) {
        return Optional.ofNullable(participantMapper.findByActivityIdAndUserId(activityId, userId));
    }

    @Override
    public boolean existsByActivityIdAndUserId(Long activityId, Long userId) {
        return participantMapper.existsByActivityIdAndUserId(activityId, userId);
    }

    @Override
    public long countByActivityId(Long activityId) {
        return participantMapper.countSignups(activityId);
    }

    @Override
    public long countByActivityIdAndCheckinTimeIsNotNull(Long activityId) {
        return participantMapper.countCheckins(activityId);
    }

    @Override
    public java.util.List<Long> findActivityIdsByUserId(Long userId) {
        return participantMapper.findActivityIdsByUserId(userId);
    }
}
