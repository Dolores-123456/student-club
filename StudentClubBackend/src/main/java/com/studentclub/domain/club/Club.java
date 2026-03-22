package com.studentclub.domain.club;

import jakarta.persistence.*;
import com.fasterxml.jackson.annotation.JsonProperty;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.time.LocalDateTime;

@Entity
@Table(name = "clubs")
@Getter
@Setter
@NoArgsConstructor
public class Club {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, unique = true)
    private String name;

    @Column(columnDefinition = "TEXT")
    private String description;

    @Column(name = "president_id", nullable = false)
    private Long presidentId;

    @Transient
    private String presidentName;

    @Column(name = "create_time", nullable = false)
    private LocalDateTime createTime;

    @Column(nullable = false)
    private String status; // ACTIVE, DISBANDED

    @Column(columnDefinition = "TEXT")
    private String image;

    @JsonProperty("member_count")
    @Transient
    private Long memberCount;

    public Club(String name, String description, Long presidentId) {
        this.name = name;
        this.description = description;
        this.presidentId = presidentId;
        this.createTime = LocalDateTime.now();
        this.status = "ACTIVE";
    }

    public void disband() {
        this.status = "DISBANDED";
    }

    public boolean isActive() {
        return "ACTIVE".equals(this.status);
    }
}
