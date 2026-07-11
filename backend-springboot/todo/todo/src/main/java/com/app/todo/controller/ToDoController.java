package com.app.todo.controller;

import java.net.URI;
import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.servlet.support.ServletUriComponentsBuilder;

import com.app.todo.entity.ToDoEntity;
import com.app.todo.repository.ToDoRepository;
import com.app.todo.service.KafkaProducerService;

@CrossOrigin(origins="http://localhost:4200")
@RestController
public class ToDoController {

	@Autowired
	public ToDoRepository toDoRepository;
	
	@Autowired
    private KafkaProducerService producer;
	
	// Get request for all todos
	@GetMapping("/users/{username}/todos")
	public List<ToDoEntity> getAllTodos(@PathVariable String username){
		return toDoRepository.findByUsername(username);
		//return todoService.findAll();
	}

	// Get request for single todo
	@GetMapping("/users/{username}/todos/{id}")
	public ToDoEntity getTodo(@PathVariable String username, @PathVariable long id){
		return toDoRepository.findById(id).get();
		//return todoService.findById(id);
	}

	// Delete request for single todo
	@DeleteMapping("/users/{username}/todos/{id}")
	public ResponseEntity<Void> deleteTodo(@PathVariable String username, @PathVariable long id){
		toDoRepository.deleteById(id);
		return ResponseEntity.noContent().build();
	}
	

	// Edit/Update single todo
	@PutMapping("/users/{username}/todos/{id}")
	public ResponseEntity<ToDoEntity> updateTodo(@PathVariable String username, @PathVariable long id, @RequestBody ToDoEntity toDoEntity){
		System.out.println(toDoEntity);
		System.out.println("hello");
		ToDoEntity toDoUpdatedEntity = toDoRepository.save(toDoEntity);
		return new ResponseEntity<ToDoEntity>(toDoEntity, HttpStatus.OK);
	}
	
	// Create a new todo
	@PostMapping("/users/{username}/todos")
	public ResponseEntity<Void> createTodo(@PathVariable String username, @RequestBody ToDoEntity toDoEntity){
		toDoEntity.setUsername(username);
		ToDoEntity createdTodo = toDoRepository.save(toDoEntity);
		
		producer.sendMessage("Todo Created : " + toDoEntity.getTitle());
		
		// new created resource
		URI uri = ServletUriComponentsBuilder.fromCurrentRequest().path("/{id}").buildAndExpand(createdTodo.getId()).toUri();
		return ResponseEntity.created(uri).build();
	}
}
