import { Component, OnInit } from '@angular/core';
import { ToDo } from './todo';
import { DatePipe } from '@angular/common';
import { ToDoDataService } from '../../Services/to-do-data-service';
import { Router } from '@angular/router';
import { ChangeDetectorRef } from '@angular/core';

@Component({
  selector: 'app-todoslist',
  imports: [DatePipe],
  templateUrl: './todoslist.html',
  styleUrl: './todoslist.css',
})
export class Todoslist implements OnInit {

  todos: ToDo[] = [];
  message: string = '';

  constructor(private toDoDataService: ToDoDataService,
    private router: Router,
    private changeDetectorRef: ChangeDetectorRef
  ) { }

  // todos = [
  //   new ToDo(1, 'Learn Angular', "Learn Angular", new Date(), false),
  //   new ToDo(2, 'Learn Java', "Learn Java", new Date(), true),
  //   new ToDo(3, 'Learn Spring', "Learn Spring", new Date(), false)
  // ];

  ngOnInit() {
    this.refreshTodos();
  }

  refreshTodos() {
    this.toDoDataService.retrieveAllTodos('niks019').subscribe(
      response => {
        console.log(response);
        this.todos = response;
        this.changeDetectorRef.detectChanges();
      }
    )
  }

  handleEdit(id: number) {
    console.log(`update ${id}`)
    this.router.navigate(['todos', id])
  }

  handleDelete(id: number) {
    console.log(`delete todo ${id}`)
    this.toDoDataService.deleteTodo('niks019', id).subscribe(
      response => {
        console.log(response);
        this.message = `Delete of Todo ${id} Successful!`;
        this.refreshTodos();
      }
    )
  }

  handleAdd() {
    this.router.navigate(['todos', -1])
  }

}
