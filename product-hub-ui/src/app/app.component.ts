import { Component } from '@angular/core';
import { RouterOutlet, RouterLink, RouterLinkActive } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, RouterOutlet, RouterLink, RouterLinkActive],
  template: `
    <div class="app-layout">
      <!-- Sidebar -->
      <aside class="sidebar">
        <div class="sidebar-header">
          <h1 class="logo">Product Hub</h1>
          <span class="version">v1.0.0</span>
        </div>

        <nav class="sidebar-nav">
          <a routerLink="/dashboard" routerLinkActive="active" class="nav-item">
            <span class="nav-icon">📊</span>
            Dashboard
          </a>
          <a routerLink="/products" routerLinkActive="active" class="nav-item">
            <span class="nav-icon">📦</span>
            Products
          </a>
          <a routerLink="/backlog" routerLinkActive="active" class="nav-item">
            <span class="nav-icon">📋</span>
            Backlog
          </a>
          <a routerLink="/phases" routerLinkActive="active" class="nav-item">
            <span class="nav-icon">🚀</span>
            Phases
          </a>
          <a routerLink="/artifacts" routerLinkActive="active" class="nav-item">
            <span class="nav-icon">📄</span>
            Artifacts
          </a>
          <a routerLink="/agents" routerLinkActive="active" class="nav-item">
            <span class="nav-icon">🤖</span>
            Agents
          </a>
        </nav>

        <div class="sidebar-footer">
          <span class="text-muted text-sm">Multi-Agent SDLC</span>
        </div>
      </aside>

      <!-- Main content -->
      <main class="main-content">
        <router-outlet></router-outlet>
      </main>
    </div>
  `,
  styles: [`
    .app-layout {
      display: flex;
      min-height: 100vh;
    }

    .sidebar {
      width: 240px;
      background-color: var(--bg-primary);
      border-right: 1px solid var(--border-color);
      display: flex;
      flex-direction: column;
      position: fixed;
      height: 100vh;
    }

    .sidebar-header {
      padding: var(--spacing-lg);
      border-bottom: 1px solid var(--border-color);

      .logo {
        font-size: var(--font-size-lg);
        font-weight: 700;
        color: var(--color-primary);
        margin: 0;
      }

      .version {
        font-size: var(--font-size-xs);
        color: var(--text-muted);
      }
    }

    .sidebar-nav {
      flex: 1;
      padding: var(--spacing-md);
    }

    .nav-item {
      display: flex;
      align-items: center;
      gap: var(--spacing-sm);
      padding: var(--spacing-sm) var(--spacing-md);
      border-radius: var(--border-radius);
      color: var(--text-secondary);
      text-decoration: none;
      margin-bottom: var(--spacing-xs);
      transition: all 0.2s ease;

      &:hover {
        background-color: var(--bg-secondary);
        color: var(--text-primary);
        text-decoration: none;
      }

      &.active {
        background-color: #e8f0fe;
        color: var(--color-primary);
        font-weight: 500;
      }

      .nav-icon {
        font-size: 18px;
      }
    }

    .sidebar-footer {
      padding: var(--spacing-md);
      border-top: 1px solid var(--border-color);
      text-align: center;
    }

    .main-content {
      flex: 1;
      margin-left: 240px;
      padding: var(--spacing-lg);
    }
  `]
})
export class AppComponent {
  title = 'Product Hub';
}
