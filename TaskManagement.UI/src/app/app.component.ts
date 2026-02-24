import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet],
  template: `
    <div class="container-fluid">
      <header class="bg-primary text-white py-3 mb-4">
        <div class="container">
          <h1 class="h3 mb-0">Task Management System</h1>
        </div>
      </header>

      <main class="container">
        <router-outlet></router-outlet>
      </main>
    </div>
  `,
  styles: [`
    :host {
      display: block;
      min-height: 100vh;
    }
  `]
})
export class AppComponent {
  title = 'task-management-ui';
}