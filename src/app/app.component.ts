import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import Swal from 'sweetalert2';

interface Todo {
  _id?: string;
  title: string;
  completed: boolean;
  createdAt?: Date;
}

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent implements OnInit {
  title = 'قائمة المهام';
  todos: Todo[] = [];
  newTodoTitle = '';
  isLoading = false;

  private apiUrl = 'http://localhost:3000/api/todos';

  constructor(private http: HttpClient) {}

  ngOnInit() {
    this.getTodos();
  }

  getTodos() {
    this.isLoading = true;
    this.http.get<Todo[]>(this.apiUrl).subscribe({
      next: (todos) => {
        this.todos = todos;
        this.isLoading = false;
      },
      error: (error) => {
        console.error('Error fetching todos:', error);
        this.isLoading = false;
        this.showError('خطأ في جلب البيانات', 'تعذر تحميل المهام من الخادم. يرجى المحاولة مرة أخرى.');
      }
    });
  }

  addTodo() {
    const title = this.newTodoTitle.trim();
    if (title) {
      this.isLoading = true;
      this.http.post<Todo>(this.apiUrl, { title }).subscribe({
        next: (todo) => {
          this.todos.unshift(todo);
          this.newTodoTitle = '';
          this.isLoading = false;
          this.showSuccess('تمت الإضافة!', 'تم إضافة المهمة بنجاح');
        },
        error: (error) => {
          console.error('Error adding todo:', error);
          this.isLoading = false;
          this.showError('خطأ في الإضافة', 'تعذر إضافة المهمة. يرجى المحاولة مرة أخرى.');
        }
      });
    }
  }

  canAddTodo(): boolean {
    return !!this.newTodoTitle.trim() && !this.isLoading;
  }

  private showSuccess(title: string, message: string) {
    Swal.fire({
      title: title,
      text: message,
      icon: 'success',
      confirmButtonText: 'حسناً',
      confirmButtonColor: '#3085d6',
      timer: 3000,
      timerProgressBar: true
    });
  }

  private showError(title: string, message: string) {
    Swal.fire({
      title: title,
      text: message,
      icon: 'error',
      confirmButtonText: 'حسناً',
      confirmButtonColor: '#d33'
    });
  }
}
