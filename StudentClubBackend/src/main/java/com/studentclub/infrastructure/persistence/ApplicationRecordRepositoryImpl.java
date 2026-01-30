package com.studentclub.infrastructure.persistence;

import com.studentclub.domain.application.ApplicationRecord;
import com.studentclub.domain.application.ApplicationRecordRepository;
import com.studentclub.domain.application.ApplicationStatus;
import com.studentclub.infrastructure.persistence.mapper.ApplicationRecordMapper;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Component;

import java.util.List;
import java.util.Optional;

@Component
@RequiredArgsConstructor
public class ApplicationRecordRepositoryImpl implements ApplicationRecordRepository {

        private final ApplicationRecordMapper applicationRecordMapper;

        @Override
        public ApplicationRecord save(ApplicationRecord record) {
                if (record.getId() == null) {
                        applicationRecordMapper.insert(record);
                } else {
                        applicationRecordMapper.update(record);
                }
                return record;
        }

        @Override
        public Optional<ApplicationRecord> findById(Long id) {
                return Optional.ofNullable(applicationRecordMapper.findById(id));
        }

        @Override
        public Page<ApplicationRecord> findAll(Long clubId, Long userId, ApplicationStatus status, Pageable pageable) {
                com.github.pagehelper.Page<ApplicationRecord> page = com.github.pagehelper.PageHelper
                                .startPage(pageable.getPageNumber() + 1, pageable.getPageSize());
                List<ApplicationRecord> records = applicationRecordMapper.findAll(clubId, userId, status);
                return new org.springframework.data.domain.PageImpl<>(java.util.Objects.requireNonNull(records),
                                pageable,
                                page.getTotal());
        }

        @Override
        public boolean existsByClubIdAndApplicantIdAndStatus(Long clubId, Long applicantId, ApplicationStatus status) {
                return applicationRecordMapper.existsByClubIdAndApplicantIdAndStatus(clubId, applicantId, status);
        }
}
