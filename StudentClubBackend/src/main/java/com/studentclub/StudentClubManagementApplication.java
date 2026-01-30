package com.studentclub;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.boot.context.properties.EnableConfigurationProperties;

@SpringBootApplication
@EnableConfigurationProperties
public class StudentClubManagementApplication {

    public static void main(String[] args) {
        SpringApplication.run(StudentClubManagementApplication.class, args);
    }

}
