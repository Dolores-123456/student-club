package com.studentclub.infrastructure.config;

import lombok.Data;
import org.springframework.boot.context.properties.ConfigurationProperties;
import org.springframework.context.annotation.Configuration;

@Data
@Configuration
@ConfigurationProperties(prefix = "infrastructure")
public class InfrastructureProperties {
    private Database database = new Database();

    @Data
    public static class Database {
        private String name;
        private Pool pool = new Pool();

        @Data
        public static class Pool {
            private int maxSize;
        }
    }
}
