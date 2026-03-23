package com.studentclub.infrastructure.persistence.mapper;

import com.studentclub.domain.club.ClubMember;
import org.apache.ibatis.annotations.Mapper;
import org.apache.ibatis.annotations.Param;

import java.util.List;

@Mapper
public interface ClubMemberMapper {
    void insert(ClubMember member);

    List<ClubMember> findByClubId(Long clubId);

    boolean existsByClubIdAndUserId(@Param("clubId") Long clubId, @Param("userId") Long userId);

    void deleteByClubIdAndUserId(@Param("clubId") Long clubId, @Param("userId") Long userId);

    Long countByClubId(@Param("clubId") Long clubId);

    List<Long> findClubIdsByUserId(@Param("userId") Long userId);
}
