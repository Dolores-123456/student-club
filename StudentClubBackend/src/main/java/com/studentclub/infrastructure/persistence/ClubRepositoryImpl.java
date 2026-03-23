package com.studentclub.infrastructure.persistence;

import com.studentclub.domain.club.Club;
import com.studentclub.domain.club.ClubRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Component;

import java.util.Optional;

@Component
@RequiredArgsConstructor
public class ClubRepositoryImpl implements ClubRepository {

    private final com.studentclub.infrastructure.persistence.mapper.ClubMapper clubMapper;

    @Override
    public Club save(Club club) {
        if (club.getId() == null) {
            clubMapper.insert(club);
        } else {
            clubMapper.update(club);
        }
        return club;
    }

    @Override
    public Optional<Club> findById(Long id) {
        return Optional.ofNullable(clubMapper.findById(id));
    }

    @Override
    public Page<Club> findAll(String keyword, String status, Long presidentId, Pageable pageable) {
        com.github.pagehelper.Page<Club> page = com.github.pagehelper.PageHelper
                .startPage(pageable.getPageNumber() + 1, pageable.getPageSize());
        java.util.List<Club> clubs = clubMapper.findAll(keyword, status, presidentId);
        return new org.springframework.data.domain.PageImpl<>(java.util.Objects.requireNonNull(clubs), pageable,
                page.getTotal());
    }

    @Override
    public boolean existsByName(String name) {
        return clubMapper.existsByName(name);
    }

    @Override
    public boolean existsById(Long id) {
        return clubMapper.existsById(id);
    }

    @Override
    public long countAll() {
        return clubMapper.countAll();
    }

    @Override
    public long countByStatusActive() {
        return clubMapper.countByStatusActive();
    }

    @Override
    public long countByStatusDisbanded() {
        return clubMapper.countByStatusDisbanded();
    }

    @Override
    public java.util.List<Club> findByIdIn(java.util.List<Long> ids) {
        return clubMapper.findByIdIn(ids);
    }
}
