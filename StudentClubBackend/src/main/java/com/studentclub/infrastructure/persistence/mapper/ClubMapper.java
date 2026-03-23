package com.studentclub.infrastructure.persistence.mapper;

import com.studentclub.domain.club.Club;
import org.apache.ibatis.annotations.Mapper;
import org.apache.ibatis.annotations.Param;
import org.apache.ibatis.annotations.Select;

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

    @Select("SELECT COUNT(*) FROM clubs")
    long countAll();

    @Select("SELECT COUNT(*) FROM clubs WHERE status = 'ACTIVE'")
    long countByStatusActive();

    @Select("SELECT COUNT(*) FROM clubs WHERE status = 'DISBANDED'")
    long countByStatusDisbanded();

    List<Club> findByIdIn(@Param("ids") List<Long> ids);
}
