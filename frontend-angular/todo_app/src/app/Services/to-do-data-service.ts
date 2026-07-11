import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { ToDo } from '../Components/todoslist/todo';

@Injectable({
  providedIn: 'root',
})
export class ToDoDataService {
  constructor(private http: HttpClient){} 

  url = 'http://localhost:8080';

  retrieveAllTodos(username: string) {
    return this.http.get<ToDo[]>(`${this.url}/users/${username}/todos`);
  }

  deleteTodo(username: string, id: number) {
    return this.http.delete(`${this.url}/users/${username}/todos/${id}`);
  }

  retrieveTodo(username: string, id: number) {
    return this.http.get<ToDo>(`${this.url}/users/${username}/todos/${id}`);
  }

  updateTodo(username: string, id: number, todo: ToDo) {
    return this.http.put(`${this.url}/users/${username}/todos/${id}`, todo);
  }

  createTodo(username: string, todo: ToDo) {
    return this.http.post(`${this.url}/users/${username}/todos`, todo);
  }
}
