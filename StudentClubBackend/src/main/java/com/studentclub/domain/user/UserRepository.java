package com.studentclub.domain.user;

import java.util.Optional;

public interface UserRepository {
    User save(User user);

    Optional<User> findById(Long id);

    Optional<User> findByUsername(String username);

    boolean existsByUsername(String username);

    java.util.List<User> findAll(String keyword);

    void updatePassword(Long id, String password);
}
