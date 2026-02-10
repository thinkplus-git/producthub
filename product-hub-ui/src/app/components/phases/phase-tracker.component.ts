import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-phase-tracker',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="phase-tracker">
      <header class="mb-lg">
        <h1>Phase Tracker</h1>
        <p class="text-muted">Track progress through SDLC phases with gate governance</p>
      </header>

      <div class="card">
        <p class="text-muted text-center">Phase timeline and gate checklist view</p>
      </div>
    </div>
  `
})
export class PhaseTrackerComponent {}
