package com.studentclub.domain.club;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;

public interface ClubMemberRepository {
    ClubMember save(ClubMember clubMember);

    Page<ClubMember> findByClubId(Long clubId, Pageable pageable);

    void deleteByClubIdAndUserId(Long clubId, Long userId);

    boolean existsByClubIdAndUserId(Long clubId, Long userId);

    Long countByClubId(Long clubId);

    java.util.List<Long> findClubIdsByUserId(Long userId);
}
