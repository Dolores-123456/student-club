package com.studentclub.domain.application;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import java.util.Optional;

public interface ApplicationRecordRepository {
    ApplicationRecord save(ApplicationRecord record);

    Optional<ApplicationRecord> findById(Long id);

    Page<ApplicationRecord> findAll(Long clubId, Long userId, ApplicationStatus status, Pageable pageable);

    boolean existsByClubIdAndApplicantIdAndStatus(Long clubId, Long applicantId, ApplicationStatus status);
}
