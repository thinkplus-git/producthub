import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-backlog',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="backlog">
      <header class="flex flex-between flex-center mb-lg">
        <h1>Backlog</h1>
        <button class="btn btn-primary">+ New Epic</button>
      </header>

      <div class="card">
        <p class="text-muted text-center">Backlog management - Epics, Features, Stories, Tasks</p>
      </div>
    </div>
  `
})
export class BacklogComponent {}
