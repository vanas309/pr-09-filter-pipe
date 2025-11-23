import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { FilterByFieldPipe } from './filter-by-field.pipe';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule, FilterByFieldPipe],
  template: `
    <h1>Список користувачів</h1>

    <input type="text" [(ngModel)]="searchText" placeholder="Пошук">

    <br><br>

    <input type="text" [(ngModel)]="newUserName" placeholder="Введіть ім'я нового користувача">
    <button (click)="addUser()">Додати користувача</button>

    <ul>
      <li *ngFor="let user of users | filterByField:'name':searchText">
        {{ user.name }} ({{ user.age }} років)
      </li>
    </ul>
  `
})
export class AppComponent {

  searchText = '';
  newUserName = '';

  users = [
    { name: 'Іван', age: 25 },
    { name: 'Марія', age: 30 },
    { name: 'Олег', age: 22 }
  ];

  addUser() {
    if (!this.newUserName.trim()) {
      alert("Введіть ім'я перед додаванням!");
      return;
    }

    this.users.push({
      name: this.newUserName,
      age: 20
    });

    this.newUserName = ''; 
  }
}
