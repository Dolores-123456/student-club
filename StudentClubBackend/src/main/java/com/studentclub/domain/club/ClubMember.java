package com.studentclub.domain.club;

import jakarta.persistence.*;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.time.LocalDateTime;

@Entity
@Table(name = "club_members")
@Getter
@Setter
@NoArgsConstructor
public class ClubMember {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "club_id", nullable = false)
    private Long clubId;

    @Column(name = "user_id", nullable = false)
    private Long userId;

    @Column(name = "join_time", nullable = false)
    private LocalDateTime joinTime;

    @Transient
    private String username;

    public ClubMember(Long clubId, Long userId) {
        this.clubId = clubId;
        this.userId = userId;
        this.joinTime = LocalDateTime.now();
    }
}
