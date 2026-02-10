import { Component, OnInit, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <div class="dashboard">
      <header class="dashboard-header">
        <h1>Dashboard</h1>
        <p class="text-muted">Multi-Agent Product Management Overview</p>
      </header>

      <!-- Summary Cards -->
      <div class="grid grid-cols-4 mt-lg">
        <div class="card summary-card">
          <div class="summary-icon products">📦</div>
          <div class="summary-content">
            <span class="summary-value">{{ stats().products }}</span>
            <span class="summary-label">Products</span>
          </div>
        </div>

        <div class="card summary-card">
          <div class="summary-icon epics">🎯</div>
          <div class="summary-content">
            <span class="summary-value">{{ stats().epics }}</span>
            <span class="summary-label">Epics</span>
          </div>
        </div>

        <div class="card summary-card">
          <div class="summary-icon stories">📝</div>
          <div class="summary-content">
            <span class="summary-value">{{ stats().stories }}</span>
            <span class="summary-label">Stories</span>
          </div>
        </div>

        <div class="card summary-card">
          <div class="summary-icon tasks">✅</div>
          <div class="summary-content">
            <span class="summary-value">{{ stats().tasks }}</span>
            <span class="summary-label">Tasks</span>
          </div>
        </div>
      </div>

      <!-- Phase Overview -->
      <div class="mt-lg">
        <h2 class="section-title">Phase Overview</h2>
        <div class="card">
          <div class="phase-timeline">
            @for (phase of phases; track phase.name) {
              <div class="phase-item" [class.active]="phase.active" [class.completed]="phase.completed">
                <div class="phase-dot"></div>
                <div class="phase-info">
                  <span class="phase-name">{{ phase.name }}</span>
                  <span class="phase-progress">{{ phase.progress }}%</span>
                </div>
                <div class="phase-bar">
                  <div class="phase-bar-fill" [style.width.%]="phase.progress"></div>
                </div>
              </div>
            }
          </div>
        </div>
      </div>

      <!-- Recent Activity & Active Agents -->
      <div class="grid grid-cols-2 mt-lg">
        <!-- Recent Activity -->
        <div class="card">
          <div class="card-header">
            <h3 class="card-title">Recent Activity</h3>
          </div>
          <div class="activity-list">
            @for (activity of recentActivity; track activity.id) {
              <div class="activity-item">
                <span class="activity-icon">{{ activity.icon }}</span>
                <div class="activity-content">
                  <span class="activity-text">{{ activity.text }}</span>
                  <span class="activity-time text-muted text-sm">{{ activity.time }}</span>
                </div>
              </div>
            }
          </div>
        </div>

        <!-- Active Agents -->
        <div class="card">
          <div class="card-header">
            <h3 class="card-title">Active Agents</h3>
          </div>
          <div class="agent-list">
            @for (agent of activeAgents; track agent.name) {
              <div class="agent-item">
                <div class="agent-avatar">{{ agent.avatar }}</div>
                <div class="agent-info">
                  <span class="agent-name">{{ agent.name }}</span>
                  <span class="agent-task text-muted text-sm">{{ agent.task }}</span>
                </div>
                <span class="badge badge-in-progress">Active</span>
              </div>
            }
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .dashboard-header {
      margin-bottom: var(--spacing-lg);

      h1 { margin-bottom: var(--spacing-xs); }
    }

    .summary-card {
      display: flex;
      align-items: center;
      gap: var(--spacing-md);
    }

    .summary-icon {
      width: 48px;
      height: 48px;
      border-radius: 12px;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 24px;

      &.products { background-color: #e8f0fe; }
      &.epics { background-color: #fce8e6; }
      &.stories { background-color: #e6f4ea; }
      &.tasks { background-color: #fef7e0; }
    }

    .summary-content {
      display: flex;
      flex-direction: column;
    }

    .summary-value {
      font-size: var(--font-size-xl);
      font-weight: 700;
    }

    .summary-label {
      font-size: var(--font-size-sm);
      color: var(--text-secondary);
    }

    .section-title {
      font-size: var(--font-size-lg);
      margin-bottom: var(--spacing-md);
    }

    .phase-timeline {
      display: flex;
      gap: var(--spacing-lg);
    }

    .phase-item {
      flex: 1;
      opacity: 0.6;

      &.active, &.completed { opacity: 1; }

      .phase-dot {
        width: 16px;
        height: 16px;
        border-radius: 50%;
        background-color: var(--bg-tertiary);
        margin-bottom: var(--spacing-sm);
      }

      &.active .phase-dot { background-color: var(--color-primary); }
      &.completed .phase-dot { background-color: var(--color-success); }
    }

    .phase-info {
      display: flex;
      justify-content: space-between;
      margin-bottom: var(--spacing-xs);
    }

    .phase-name {
      font-weight: 500;
      font-size: var(--font-size-sm);
    }

    .phase-progress {
      font-size: var(--font-size-sm);
      color: var(--text-secondary);
    }

    .phase-bar {
      height: 4px;
      background-color: var(--bg-tertiary);
      border-radius: 2px;
      overflow: hidden;
    }

    .phase-bar-fill {
      height: 100%;
      background-color: var(--color-primary);
      transition: width 0.3s ease;
    }

    .activity-list, .agent-list {
      display: flex;
      flex-direction: column;
      gap: var(--spacing-md);
    }

    .activity-item, .agent-item {
      display: flex;
      align-items: center;
      gap: var(--spacing-md);
    }

    .activity-icon, .agent-avatar {
      width: 36px;
      height: 36px;
      border-radius: 50%;
      background-color: var(--bg-secondary);
      display: flex;
      align-items: center;
      justify-content: center;
    }

    .activity-content, .agent-info {
      flex: 1;
      display: flex;
      flex-direction: column;
    }
  `]
})
export class DashboardComponent implements OnInit {
  stats = signal({
    products: 3,
    epics: 12,
    stories: 48,
    tasks: 156
  });

  phases = [
    { name: 'Discover', progress: 100, active: false, completed: true },
    { name: 'Design', progress: 75, active: true, completed: false },
    { name: 'Build', progress: 0, active: false, completed: false },
    { name: 'Test', progress: 0, active: false, completed: false },
    { name: 'Deploy', progress: 0, active: false, completed: false }
  ];

  recentActivity = [
    { id: 1, icon: '✅', text: 'Task BE-042 completed by Backend Developer', time: '5 min ago' },
    { id: 2, icon: '📝', text: 'New story created for User Authentication', time: '15 min ago' },
    { id: 3, icon: '🔍', text: 'Security scan completed - no issues found', time: '1 hour ago' },
    { id: 4, icon: '🎯', text: 'Gate 1 approved - moving to Design phase', time: '2 hours ago' }
  ];

  activeAgents = [
    { name: 'Solutions Architect', avatar: '🏗️', task: 'Creating API specification' },
    { name: 'Backend Developer', avatar: '⚙️', task: 'Implementing user service' },
    { name: 'UX Designer', avatar: '🎨', task: 'Designing dashboard wireframe' }
  ];

  ngOnInit(): void {
    // Load data from API
  }
}
