package com.app.todo.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.app.todo.entity.ToDoEntity;

@Repository
public interface ToDoRepository extends JpaRepository<ToDoEntity, Long>{
	List<ToDoEntity> findByUsername(String username);
}