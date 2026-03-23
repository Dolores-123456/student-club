package com.studentclub.infrastructure.persistence;

import com.studentclub.domain.club.ClubMember;
import com.studentclub.domain.club.ClubMemberRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Component;

@Component
@RequiredArgsConstructor
public class ClubMemberRepositoryImpl implements ClubMemberRepository {

    private final com.studentclub.infrastructure.persistence.mapper.ClubMemberMapper clubMemberMapper;

    @Override
    public ClubMember save(ClubMember clubMember) {
        if (clubMember.getId() == null) {
            clubMemberMapper.insert(clubMember);
        } else {
            // Assuming no update for ClubMember for now as per domain
        }
        return clubMember;
    }

    @Override
    public Page<ClubMember> findByClubId(Long clubId, Pageable pageable) {
        com.github.pagehelper.Page<ClubMember> page = com.github.pagehelper.PageHelper
                .startPage(pageable.getPageNumber() + 1, pageable.getPageSize());
        java.util.List<ClubMember> members = clubMemberMapper.findByClubId(clubId);
        return new org.springframework.data.domain.PageImpl<>(members, pageable, page.getTotal());
    }

    @Override
    public void deleteByClubIdAndUserId(Long clubId, Long userId) {
        clubMemberMapper.deleteByClubIdAndUserId(clubId, userId);
    }

    @Override
    public boolean existsByClubIdAndUserId(Long clubId, Long userId) {
        return clubMemberMapper.existsByClubIdAndUserId(clubId, userId);
    }

    @Override
    public Long countByClubId(Long clubId) {
        return clubMemberMapper.countByClubId(clubId);
    }

    @Override
    public java.util.List<Long> findClubIdsByUserId(Long userId) {
        return clubMemberMapper.findClubIdsByUserId(userId);
    }
}
