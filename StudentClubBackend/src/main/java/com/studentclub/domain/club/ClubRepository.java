package com.studentclub.domain.club;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import java.util.Optional;

public interface ClubRepository {
    Club save(Club club);

    Optional<Club> findById(Long id);

    Page<Club> findAll(String keyword, String status, Long presidentId, Pageable pageable);

    boolean existsByName(String name);

    boolean existsById(Long id);

    long countAll();

    long countByStatusActive();

    long countByStatusDisbanded();

    java.util.List<Club> findByIdIn(java.util.List<Long> ids);
}
