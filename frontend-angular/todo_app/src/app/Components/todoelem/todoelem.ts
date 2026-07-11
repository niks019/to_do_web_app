import { Component } from '@angular/core';
import { ToDo } from '../todoslist/todo';
import { ToDoDataService } from '../../Services/to-do-data-service';
import { Router } from '@angular/router';
import { ActivatedRoute } from '@angular/router';
import { DatePipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { ChangeDetectorRef } from '@angular/core';

@Component({
  selector: 'app-todoelem',
  imports: [DatePipe, FormsModule, CommonModule],
  templateUrl: './todoelem.html',
  styleUrl: './todoelem.css',
})
export class Todoelem {

  id: number = 0;
  todo: ToDo = new ToDo(this.id, '', '', new Date(), false);

  constructor(
    private todoDataService: ToDoDataService,
    private route: ActivatedRoute,
    private router: Router,
    private changeDetectorRef : ChangeDetectorRef
  ) { }

  ngOnInit() {
    this.id = this.route.snapshot.params['id'];
    this.todo = new ToDo(this.id, '', '', new Date(), false);

    if (this.id != -1) {
      this.todoDataService.retrieveTodo('in28minutes', this.id)
        .subscribe(
          data => {
            this.todo = data
            this.changeDetectorRef.detectChanges();
          }
        )
    }
  }

  saveTodo() {
    if (this.id == -1 || this.id==null) {
      this.todo.id=null as any;
      this.todoDataService.createTodo('niks019', this.todo)
        .subscribe(
          data => {
            console.log(data)
            this.router.navigate(['todoslist'])
          }
        )
    } else {
      this.todoDataService.updateTodo('niks019', this.id, this.todo)
        .subscribe(
          data => {
            console.log(data)
            this.router.navigate(['todoslist'])
          }
        )
    }
  }

}
