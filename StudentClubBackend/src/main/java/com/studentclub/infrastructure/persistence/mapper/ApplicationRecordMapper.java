package com.studentclub.infrastructure.persistence.mapper;

import com.studentclub.domain.application.ApplicationRecord;
import com.studentclub.domain.application.ApplicationStatus;
import org.apache.ibatis.annotations.Mapper;
import org.apache.ibatis.annotations.Param;

import java.util.List;

@Mapper
public interface ApplicationRecordMapper {
        void insert(ApplicationRecord record);

        void update(ApplicationRecord record);

        ApplicationRecord findById(@Param("id") Long id);

        List<ApplicationRecord> findAll(@Param("clubId") Long clubId, @Param("userId") Long userId,
                        @Param("status") ApplicationStatus status);

        boolean existsByClubIdAndApplicantIdAndStatus(@Param("clubId") Long clubId,
                        @Param("applicantId") Long applicantId, @Param("status") ApplicationStatus status);
}
