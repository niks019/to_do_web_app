package com.app.todo.entity;

import java.util.Date;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;

@Entity
@Table(name="DevToDo")
public class ToDoEntity {
	@Id
	@GeneratedValue(strategy = GenerationType.IDENTITY)
	private Long id;
	private String username;
	private String title;
	private String description;
	private Date targetDate;
	
	@Column(name = "is_done")
	private boolean done;
	
	public ToDoEntity() {}
	
	public ToDoEntity(Long id, String username, String title, String description, Date targetDate, boolean done) {
		super();
		this.id = id;
		this.username = username;
		this.title = title;
		this.description = description;
		this.targetDate = targetDate;
		this.done = done;
	}

	public Long getId() {
		return id;
	}
	public void setId(Long id) {
		this.id = id;
	}
	
	public String getUsername() {
		return username;
	}

	public void setUsername(String username) {
		this.username = username;
	}

	public String getTitle() {
		return title;
	}
	public void setTitle(String title) {
		this.title = title;
	}
	public String getDescription() {
		return description;
	}
	public void setDescription(String description) {
		this.description = description;
	}
	public Date getTargetDate() {
		return targetDate;
	}
	public void setTargetDate(Date targetDate) {
		this.targetDate = targetDate;
	}

	public boolean isDone() {
		return done;
	}

	public void setDone(boolean done) {
		this.done = done;
	}

	@Override
	public String toString() {
		return "ToDoEntity [id=" + id + ", username=" + username + ", title=" + title + ", description=" + description
				+ ", targetDate=" + targetDate + ", done=" + done + "]";
	}
	
}
