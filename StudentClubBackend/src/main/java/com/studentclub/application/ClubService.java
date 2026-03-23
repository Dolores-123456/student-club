package com.studentclub.application;

import com.studentclub.domain.club.Club;
import com.studentclub.domain.club.ClubMember;
import com.studentclub.domain.club.ClubMemberRepository;
import com.studentclub.domain.club.ClubRepository;
import com.studentclub.domain.application.ApplicationRecord;
import com.studentclub.domain.application.ApplicationRecordRepository;
import com.studentclub.domain.application.ApplicationStatus;
import com.studentclub.interfaces.club.dto.ClubStatisticsResponse;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@RequiredArgsConstructor
public class ClubService {

    private final ClubRepository clubRepository;
    private final ClubMemberRepository clubMemberRepository;
    private final ApplicationRecordRepository applicationRecordRepository;

    private void validateClubActive(Club club) {
        if (!club.isActive()) {
            throw new IllegalArgumentException("Operation failed: The club has been disband");
        }
    }

    @Transactional
    public Club createClub(String name, String description, Long presidentId, String image) {
        if (clubRepository.existsByName(name)) {
            throw new IllegalArgumentException("Club name already exists");
        }
        Club club = new Club(name, description, presidentId);
        club.setImage(image);
        Club savedClub = clubRepository.save(club);

        // Automatically add the president as a member
        ClubMember member = new ClubMember(savedClub.getId(), presidentId);
        clubMemberRepository.save(member);

        return savedClub;
    }

    public Page<Club> getAllClubs(String keyword, String status, Long presidentId, Pageable pageable) {
        Page<Club> clubs = clubRepository.findAll(keyword, status, presidentId, pageable);
        // 为每个社团设置成员数量
        clubs.getContent().forEach(this::setMemberCount);
        return clubs;
    }

    public Club getClubById(Long id) {
        Club club = clubRepository.findById(id)
                .orElseThrow(() -> new IllegalArgumentException("Club not found"));
        setMemberCount(club);
        return club;
    }

    private void setMemberCount(Club club) {
        Long memberCount = clubMemberRepository.countByClubId(club.getId());
        club.setMemberCount(memberCount);
    }

    @Transactional
    public Club updateClub(Long id, String name, String description, Long presidentId, String image) {
        Club club = getClubById(id);
        validateClubActive(club);

        if (name != null && !name.equals(club.getName())) {
            if (clubRepository.existsByName(name)) {
                throw new IllegalArgumentException("Club name already exists");
            }
            club.setName(name);
        }

        if (description != null) {
            club.setDescription(description);
        }

        if (presidentId != null && !presidentId.equals(club.getPresidentId())) {
            Long oldPresidentId = club.getPresidentId();
            club.setPresidentId(presidentId);

            // Remove old president from members
            clubMemberRepository.deleteByClubIdAndUserId(id, oldPresidentId);

            // Add new president as a member
            if (!clubMemberRepository.existsByClubIdAndUserId(id, presidentId)) {
                ClubMember member = new ClubMember(id, presidentId);
                clubMemberRepository.save(member);
            }
        }

        if (image != null) {
            club.setImage(image);
        }

        return clubRepository.save(club);
    }

    @Transactional
    public void disbandClub(Long id) {
        Club club = getClubById(id);
        club.disband();
        clubRepository.save(club);
    }

    @Transactional
    public void joinClub(Long clubId, Long userId) {
        Club club = getClubById(clubId);
        validateClubActive(club);
        if (clubMemberRepository.existsByClubIdAndUserId(clubId, userId)) {
            throw new IllegalArgumentException("User already in club");
        }
        ClubMember member = new ClubMember(clubId, userId);
        clubMemberRepository.save(member);
    }

    @Transactional
    public void leaveClub(Long clubId, Long userId) {
        Club club = getClubById(clubId);
        validateClubActive(club);
        if (!clubMemberRepository.existsByClubIdAndUserId(clubId, userId)) {
            throw new IllegalArgumentException("User not in club");
        }
        clubMemberRepository.deleteByClubIdAndUserId(clubId, userId);
    }

    public Page<ClubMember> getClubMembers(Long clubId, Pageable pageable) {
        Club club = getClubById(clubId);
        validateClubActive(club);
        return clubMemberRepository.findByClubId(clubId, pageable);
    }

    @Transactional
    public void applyToClub(Long clubId, Long userId, String description) {
        Club club = getClubById(clubId);
        validateClubActive(club);

        if (clubMemberRepository.existsByClubIdAndUserId(clubId, userId)) {
            throw new IllegalArgumentException("User is already a member of this club");
        }

        if (applicationRecordRepository.existsByClubIdAndApplicantIdAndStatus(clubId, userId,
                ApplicationStatus.PENDING)) {
            throw new IllegalArgumentException("User has a pending application for this club");
        }

        ApplicationRecord record = new ApplicationRecord(clubId, userId, description);
        applicationRecordRepository.save(record);
    }

    public Page<ApplicationRecord> getClubApplications(Long clubId, Long userId, ApplicationStatus status,
            Pageable pageable) {
        Club club = getClubById(clubId);
        validateClubActive(club);
        return applicationRecordRepository.findAll(clubId, userId, status, pageable);
    }

    @Transactional
    public void approveApplication(Long applicationId) {
        ApplicationRecord record = applicationRecordRepository.findById(applicationId)
                .orElseThrow(() -> new IllegalArgumentException("Application not found"));

        Club club = getClubById(record.getClubId());
        validateClubActive(club);

        if (record.getStatus() != ApplicationStatus.PENDING) {
            throw new IllegalArgumentException("Application is already processed");
        }
        record.setStatus(ApplicationStatus.APPROVED);
        applicationRecordRepository.save(record);
        joinClub(record.getClubId(), record.getApplicantId());
    }

    @Transactional
    public void rejectApplication(Long applicationId) {
        ApplicationRecord record = applicationRecordRepository.findById(applicationId)
                .orElseThrow(() -> new IllegalArgumentException("Application not found"));

        Club club = getClubById(record.getClubId());
        validateClubActive(club);

        if (record.getStatus() != ApplicationStatus.PENDING) {
            throw new IllegalArgumentException("Application is already processed");
        }
        record.setStatus(ApplicationStatus.REJECTED);
        applicationRecordRepository.save(record);
    }

    public ClubStatisticsResponse getClubStatistics() {
        long total = clubRepository.countAll();
        long active = clubRepository.countByStatusActive();
        long disbanded = clubRepository.countByStatusDisbanded();
        return new ClubStatisticsResponse(total, active, disbanded);
    }

    public java.util.List<Club> getUserClubs(Long userId) {
        java.util.List<Long> clubIds = clubMemberRepository.findClubIdsByUserId(userId);
        java.util.List<Club> clubs = clubRepository.findByIdIn(clubIds);
        clubs.forEach(this::setMemberCount);
        return clubs;
    }
}
