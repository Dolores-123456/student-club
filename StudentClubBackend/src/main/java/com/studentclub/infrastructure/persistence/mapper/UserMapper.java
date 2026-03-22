package com.studentclub.infrastructure.persistence.mapper;

import com.studentclub.domain.user.User;
import org.apache.ibatis.annotations.Mapper;
import org.apache.ibatis.annotations.Param;

import java.util.Optional;

@Mapper
public interface UserMapper {
    void insert(User user);

    User findById(Long id);

    User findByUsername(String username);

    boolean existsByUsername(String username);

    java.util.List<User> findAll(@Param("keyword") String keyword);

    void updatePassword(@Param("id") Long id, @Param("password") String password);
}
