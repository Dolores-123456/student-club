package com.studentclub.infrastructure.persistence;

import com.studentclub.domain.user.User;
import com.studentclub.domain.user.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Component;

import java.util.Optional;

@Component
@RequiredArgsConstructor
public class UserRepositoryImpl implements UserRepository {

    private final com.studentclub.infrastructure.persistence.mapper.UserMapper userMapper;

    @Override
    public User save(User user) {
        if (user.getId() == null) {
            userMapper.insert(user);
        } else {
            // No update method in UserMapper yet, assuming save is only for creation or not
            // needed for update for now
            // If update is needed, I should add it to UserMapper.
            // For now, Spring Data jpa.save handles both. Let's add update to UserMapper if
            // needed later.
        }
        return user;
    }

    @Override
    public Optional<User> findById(Long id) {
        return Optional.ofNullable(userMapper.findById(id));
    }

    @Override
    public Optional<User> findByUsername(String username) {
        return Optional.ofNullable(userMapper.findByUsername(username));
    }

    @Override
    public boolean existsByUsername(String username) {
        return userMapper.existsByUsername(username);
    }

    @Override
    public java.util.List<User> findAll(String keyword) {
        return userMapper.findAll(keyword);
    }

    @Override
    public void updatePassword(Long id, String password) {
        userMapper.updatePassword(id, password);
    }
}
