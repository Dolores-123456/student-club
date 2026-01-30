package com.studentclub.infrastructure.persistence.mapper;

import com.studentclub.domain.club.Club;
import org.apache.ibatis.annotations.Mapper;
import org.apache.ibatis.annotations.Param;

import java.util.List;

@Mapper
public interface ClubMapper {
    void insert(Club club);

    void update(Club club);

    Club findById(Long id);

    List<Club> findAll(@Param("keyword") String keyword, @Param("status") String status,
            @Param("presidentId") Long presidentId);

    boolean existsByName(String name);

    boolean existsById(Long id);
}
