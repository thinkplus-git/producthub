import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-agent-dashboard',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="agent-dashboard">
      <!-- Page Header -->
      <header class="page-header">
        <div class="header-content">
          <h1>SDLC Agents</h1>
          <p class="subtitle">Manage and invoke AI agents across the Requirement-to-Deploy lifecycle</p>
        </div>
        <button class="btn-help" (click)="showHelp.set(!showHelp())">
          <span class="icon">{{ showHelp() ? '✕' : '?' }}</span>
          {{ showHelp() ? 'Close Guide' : 'Getting Started' }}
        </button>
      </header>

      <!-- Help Section -->
      @if (showHelp()) {
        <div class="help-section">
          <nav class="help-nav">
            @for (tab of helpTabs; track tab.id) {
              <button
                class="nav-tab"
                [class.active]="activeTab() === tab.id"
                (click)="activeTab.set(tab.id)">
                <span class="tab-icon">{{ tab.icon }}</span>
                <span class="tab-label">{{ tab.label }}</span>
              </button>
            }
          </nav>

          <div class="help-body">
            @switch (activeTab()) {
              @case ('import') {
                <article class="help-article">
                  <header class="article-header">
                    <h2>Importing Agents</h2>
                    <p class="lead">Add AI agents to your project in three simple steps</p>
                  </header>

                  <section class="step">
                    <div class="step-number">1</div>
                    <div class="step-content">
                      <h3>Create the Agents Directory</h3>
                      <p>Create a <code>.claude/agents</code> folder in your project root to store agent definitions.</p>
                      <div class="code-block">
                        <div class="code-header">
                          <span class="code-lang">Terminal</span>
                          <button class="copy-btn" title="Copy to clipboard">Copy</button>
                        </div>
                        <pre><code>mkdir -p .claude/agents</code></pre>
                      </div>
                    </div>
                  </section>

                  <section class="step">
                    <div class="step-number">2</div>
                    <div class="step-content">
                      <h3>Copy Agent Files</h3>
                      <p>Each agent has two files: a <code>.json</code> configuration and a <code>.md</code> guide. Copy both to your project.</p>
                      <div class="code-block">
                        <div class="code-header">
                          <span class="code-lang">Terminal</span>
                        </div>
                        <pre><code><span class="comment"># Copy a single agent</span>
cp ~/.claude/agents/business-analyst.json .claude/agents/
cp ~/.claude/agents/business-analyst.md .claude/agents/

<span class="comment"># Or copy all agents at once</span>
cp ~/.claude/agents/*.json .claude/agents/
cp ~/.claude/agents/*.md .claude/agents/</code></pre>
                      </div>
                    </div>
                  </section>

                  <section class="step">
                    <div class="step-number">3</div>
                    <div class="step-content">
                      <h3>Verify the Import</h3>
                      <p>Use the <code>/agents</code> command in Claude Code to confirm your agents are discovered.</p>
                      <div class="code-block">
                        <div class="code-header">
                          <span class="code-lang">Claude Code</span>
                        </div>
                        <pre><code>/agents</code></pre>
                      </div>
                    </div>
                  </section>

                  <aside class="info-box">
                    <div class="info-icon">💡</div>
                    <div class="info-content">
                      <strong>Project vs Global Agents</strong>
                      <p>Agents in <code>.claude/agents/</code> are project-specific and shared with your team via version control. Agents in <code>~/.claude/agents/</code> are personal and available across all your projects.</p>
                    </div>
                  </aside>
                </article>
              }

              @case ('invoke') {
                <article class="help-article">
                  <header class="article-header">
                    <h2>Invoking Agents</h2>
                    <p class="lead">Four different ways to activate an agent's capabilities</p>
                  </header>

                  <section class="method-card">
                    <div class="method-badge">Method 1</div>
                    <h3>Task Tool with Subagent Type</h3>
                    <p>Use the Task tool and specify the agent as the subagent type for autonomous execution.</p>
                    <div class="code-block">
                      <div class="code-header">
                        <span class="code-lang">Task Tool</span>
                      </div>
                      <pre><code>Task: subagent_type=<span class="string">"sdlc-orchestration"</span>
      prompt=<span class="string">"Design the API for user authentication"</span></code></pre>
                    </div>
                  </section>

                  <section class="method-card">
                    <div class="method-badge">Method 2</div>
                    <h3>Direct Reference</h3>
                    <p>Ask Claude to read and embody the agent's role from its definition files.</p>
                    <div class="code-block">
                      <div class="code-header">
                        <span class="code-lang">Prompt</span>
                      </div>
                      <pre><code>Read the business-analyst agent definition from
.claude/agents/business-analyst.json and
.claude/agents/business-analyst.md, then
create user stories for the authentication feature.</code></pre>
                    </div>
                  </section>

                  <section class="method-card">
                    <div class="method-badge">Method 3</div>
                    <h3>Slash Commands</h3>
                    <p>Invoke agent skills directly using their registered slash commands.</p>
                    <div class="code-block">
                      <div class="code-header">
                        <span class="code-lang">Commands</span>
                      </div>
                      <pre><code><span class="keyword">/ba</span> requirements authentication
<span class="keyword">/arch</span> adr <span class="string">"Use JWT for authentication"</span>
<span class="keyword">/be</span> controller AuthController
<span class="keyword">/fe</span> component LoginForm</code></pre>
                    </div>
                  </section>

                  <section class="method-card">
                    <div class="method-badge">Method 4</div>
                    <h3>Role-Based Context</h3>
                    <p>Ask Claude to assume a specific agent's role for the task at hand.</p>
                    <div class="code-block">
                      <div class="code-header">
                        <span class="code-lang">Prompt</span>
                      </div>
                      <pre><code>Acting as the <span class="keyword">Solutions Architect</span> agent,
create an Architecture Decision Record for
using Neo4j as the graph database.</code></pre>
                    </div>
                  </section>

                  <aside class="info-box success">
                    <div class="info-icon">🎯</div>
                    <div class="info-content">
                      <strong>Pro Tip</strong>
                      <p>Use the <strong>Product Manager</strong> agent to orchestrate multiple agents across the entire R2D value stream automatically.</p>
                    </div>
                  </aside>
                </article>
              }

              @case ('publish') {
                <article class="help-article">
                  <header class="article-header">
                    <h2>Publishing to Your Project</h2>
                    <p class="lead">Share agents with your team through version control</p>
                  </header>

                  <section class="step">
                    <div class="step-number">1</div>
                    <div class="step-content">
                      <h3>Prepare Agent Files</h3>
                      <p>Ensure all agents are in your project's <code>.claude/agents/</code> directory.</p>
                      <div class="code-block">
                        <div class="code-header">
                          <span class="code-lang">Terminal</span>
                        </div>
                        <pre><code>mkdir -p .claude/agents
cp ~/.claude/agents/*.json .claude/agents/
cp ~/.claude/agents/*.md .claude/agents/</code></pre>
                      </div>
                    </div>
                  </section>

                  <section class="step">
                    <div class="step-number">2</div>
                    <div class="step-content">
                      <h3>Commit to Version Control</h3>
                      <p>Add the agent files to your repository and push to share with your team.</p>
                      <div class="code-block">
                        <div class="code-header">
                          <span class="code-lang">Git</span>
                        </div>
                        <pre><code>git add .claude/agents/
git commit -m <span class="string">"Add SDLC agents for R2D value stream"</span>
git push origin main</code></pre>
                      </div>
                    </div>
                  </section>

                  <section class="step">
                    <div class="step-number">3</div>
                    <div class="step-content">
                      <h3>Document in CLAUDE.md</h3>
                      <p>Add an agent reference table to your project's <code>CLAUDE.md</code> file.</p>
                      <div class="code-block">
                        <div class="code-header">
                          <span class="code-lang">Markdown</span>
                        </div>
                        <pre><code><span class="keyword">## Available Agents</span>

| Agent              | Phase       | Command  |
|--------------------|-------------|----------|
| Product Manager    | Orchestrator| /pm      |
| Business Analyst   | Discover    | /ba      |
| Solutions Architect| Design      | /arch    |
| Backend Developer  | Build       | /be      |
| QA Lead            | Test        | /qa      |</code></pre>
                      </div>
                    </div>
                  </section>

                  <section class="file-tree">
                    <h3>Recommended Directory Structure</h3>
                    <div class="tree">
                      <div class="tree-item root">
                        <span class="folder">📁</span> your-project/
                      </div>
                      <div class="tree-item level-1">
                        <span class="folder">📁</span> .claude/
                      </div>
                      <div class="tree-item level-2">
                        <span class="folder">📁</span> agents/
                      </div>
                      <div class="tree-item level-3">
                        <span class="file">📄</span> product-manager.json
                      </div>
                      <div class="tree-item level-3">
                        <span class="file">📄</span> product-manager.md
                      </div>
                      <div class="tree-item level-3">
                        <span class="file">📄</span> business-analyst.json
                      </div>
                      <div class="tree-item level-3 muted">
                        <span class="file">📄</span> ... (other agents)
                      </div>
                      <div class="tree-item level-2">
                        <span class="file">📄</span> settings.json
                      </div>
                      <div class="tree-item level-1">
                        <span class="file">📄</span> CLAUDE.md
                      </div>
                      <div class="tree-item level-1">
                        <span class="folder">📁</span> src/
                      </div>
                    </div>
                  </section>

                  <aside class="info-box">
                    <div class="info-icon">👥</div>
                    <div class="info-content">
                      <strong>Team Collaboration</strong>
                      <p>When team members clone the repository, they automatically get access to all project agents via the <code>/agents</code> command.</p>
                    </div>
                  </aside>
                </article>
              }

              @case ('structure') {
                <article class="help-article">
                  <header class="article-header">
                    <h2>Agent File Structure</h2>
                    <p class="lead">Understanding the anatomy of an agent definition</p>
                  </header>

                  <div class="two-column">
                    <section class="file-section">
                      <div class="file-header">
                        <span class="file-icon">JSON</span>
                        <div>
                          <h3>Configuration File</h3>
                          <code>agent-name.json</code>
                        </div>
                      </div>
                      <p>Defines the agent's capabilities, model, tools, and metadata.</p>
                      <div class="code-block compact">
                        <pre><code>{{ '{' }}
  "name": "Business Analyst",
  "version": "1.0.0",
  "model": "opus",
  "phase": "discover",
  "tools": ["Read", "Write"],
  "skills": [{{ '{' }}
    "name": "requirements",
    "command": "/ba requirements"
  {{ '}' }}]
{{ '}' }}</code></pre>
                      </div>
                    </section>

                    <section class="file-section">
                      <div class="file-header">
                        <span class="file-icon">#</span>
                        <div>
                          <h3>Guide File</h3>
                          <code>agent-name.md</code>
                        </div>
                      </div>
                      <p>Contains detailed instructions, templates, and workflows.</p>
                      <div class="code-block compact">
                        <pre><code><span class="keyword"># Business Analyst Agent</span>

<span class="keyword">## Overview</span>
Specializes in requirements gathering
and user story creation.

<span class="keyword">## Artifact Templates</span>

<span class="keyword">### User Story</span>
<span class="string">**As a**</span> [user role]
<span class="string">**I want**</span> [capability]
<span class="string">**So that**</span> [business value]

<span class="string">**Acceptance Criteria:**</span>
- [ ] Criterion 1
- [ ] Criterion 2</code></pre>
                      </div>
                    </section>
                  </div>

                  <aside class="info-box">
                    <div class="info-icon">📋</div>
                    <div class="info-content">
                      <strong>Best Practice</strong>
                      <p>The JSON file defines <em>what</em> the agent can do. The Markdown file describes <em>how</em> to do it with templates and detailed guidance.</p>
                    </div>
                  </aside>
                </article>
              }
            }
          </div>
        </div>
      }

      <!-- Phase Filter -->
      <section class="filter-section">
        <h2 class="section-title">Browse by Phase</h2>
        <div class="phase-filters">
          <button
            class="phase-btn"
            [class.active]="selectedPhase() === 'all'"
            (click)="selectedPhase.set('all')">
            <span class="phase-icon">📋</span>
            <span class="phase-label">All Agents</span>
            <span class="phase-count">{{ agents.length }}</span>
          </button>
          @for (phase of phases; track phase.id) {
            <button
              class="phase-btn"
              [class.active]="selectedPhase() === phase.id"
              [attr.data-phase]="phase.id"
              (click)="selectedPhase.set(phase.id)">
              <span class="phase-icon">{{ phase.icon }}</span>
              <span class="phase-label">{{ phase.name }}</span>
              <span class="phase-count">{{ getPhaseCount(phase.id) }}</span>
            </button>
          }
        </div>
      </section>

      <!-- Agent Grid -->
      <section class="agents-grid">
        @for (agent of filteredAgents(); track agent.name) {
          <article class="agent-card" (click)="selectAgent(agent)" [attr.data-phase]="agent.phase">
            <header class="card-header">
              <span class="avatar">{{ agent.avatar }}</span>
              <span class="phase-badge" [attr.data-phase]="agent.phase">{{ agent.phase }}</span>
            </header>

            <div class="card-body">
              <h3 class="agent-name">{{ agent.name }}</h3>
              <p class="agent-role">{{ agent.role }}</p>
            </div>

            <footer class="card-footer">
              <div class="model-tag">
                <span class="model-icon">🤖</span>
                <span class="model-name">{{ agent.model }}</span>
              </div>
              <div class="skills-tag">
                <span class="skills-icon">⚡</span>
                <span class="skills-count">{{ agent.skills.length }} skills</span>
              </div>
            </footer>
          </article>
        }
      </section>

      <!-- Agent Detail Modal -->
      @if (selectedAgent()) {
        <div class="modal-backdrop" (click)="selectedAgent.set(null)">
          <div class="modal-container" (click)="$event.stopPropagation()">
            <header class="modal-header" [attr.data-phase]="selectedAgent()!.phase">
              <div class="modal-avatar">{{ selectedAgent()!.avatar }}</div>
              <div class="modal-title">
                <h2>{{ selectedAgent()!.name }}</h2>
                <div class="modal-meta">
                  <span class="meta-badge" [attr.data-phase]="selectedAgent()!.phase">
                    {{ selectedAgent()!.phase }}
                  </span>
                  <span class="meta-model">{{ selectedAgent()!.model }} model</span>
                </div>
              </div>
              <button class="modal-close" (click)="selectedAgent.set(null)" aria-label="Close">
                <span>✕</span>
              </button>
            </header>

            <div class="modal-content">
              <p class="modal-description">{{ selectedAgent()!.description }}</p>

              <section class="modal-section">
                <h3>Configuration</h3>
                <div class="config-cards">
                  <div class="config-card">
                    <span class="config-icon">🧠</span>
                    <span class="config-label">Model</span>
                    <span class="config-value">{{ selectedAgent()!.model }}</span>
                  </div>
                  <div class="config-card">
                    <span class="config-icon">📍</span>
                    <span class="config-label">Phase</span>
                    <span class="config-value">{{ selectedAgent()!.phase }}</span>
                  </div>
                  <div class="config-card">
                    <span class="config-icon">📄</span>
                    <span class="config-label">File</span>
                    <span class="config-value mono">{{ selectedAgent()!.file }}</span>
                  </div>
                </div>
              </section>

              @if (selectedAgent()!.skills.length > 0) {
                <section class="modal-section">
                  <h3>Available Commands</h3>
                  <div class="commands-list">
                    @for (skill of selectedAgent()!.skills; track skill) {
                      <code class="command-item">{{ skill }}</code>
                    }
                  </div>
                </section>
              }

              <section class="modal-section">
                <h3>Quick Invoke</h3>
                <p class="section-hint">Copy this prompt to invoke the agent:</p>
                <div class="code-block">
                  <pre><code>Read the {{ selectedAgent()!.file.replace('.json', '') }} agent
definition from .claude/agents/{{ selectedAgent()!.file }}
and .claude/agents/{{ selectedAgent()!.file.replace('.json', '.md') }},
then [describe your task here].</code></pre>
                </div>
              </section>
            </div>
          </div>
        </div>
      }
    </div>
  `,
  styles: [`
    /* ============================================
       BitX Wiki Theme - WCAG AAA Responsive
       Mobile | Tablet | Desktop
       ============================================ */
    :host {
      // BitX Brand Colors
      --bitx-forest: #054239;
      --bitx-forest-light: #428177;
      --teal-primary: #058192;
      --teal-dark: #046d7a;
      --teal-light: #5ee7f7;

      // Phase colors
      --color-discover: #2563eb;
      --color-discover-light: #dbeafe;
      --color-design: #7c3aed;
      --color-design-light: #ede9fe;
      --color-build: #059669;
      --color-build-light: #d1fae5;
      --color-test: #d97706;
      --color-test-light: #fef3c7;

      // Typography
      --font-sans: 'Gotham Rounded', 'Nunito', -apple-system, sans-serif;
      --font-mono: 'JetBrains Mono', 'Fira Code', monospace;

      // Shadows
      --shadow-sm: 0 1px 3px rgba(0,0,0,0.08);
      --shadow-md: 0 4px 12px rgba(0,0,0,0.12);
      --shadow-lg: 0 8px 24px rgba(0,0,0,0.16);
      --shadow-xl: 0 16px 48px rgba(0,0,0,0.2);

      // Surfaces
      --bg-surface: #ffffff;
      --bg-elevated: #f8fafc;
      --border-color: rgba(0,0,0,0.1);
      --text-primary: #1a1a1a;
      --text-secondary: rgba(0,0,0,0.65);
      --text-muted: rgba(0,0,0,0.45);
    }

    .agent-dashboard {
      max-width: 1600px;
      margin: 0 auto;
      padding: 2rem;
      font-family: var(--font-sans);
    }

    /* ============================================
       PAGE HEADER - BitX Theme
       ============================================ */
    .page-header {
      display: flex;
      justify-content: space-between;
      align-items: flex-start;
      margin-bottom: 2.5rem;
      padding-bottom: 2rem;
      border-bottom: 2px solid var(--border-color);
    }

    .header-content h1 {
      font-family: var(--font-sans);
      font-size: 2.5rem;
      font-weight: 700;
      color: var(--text-primary);
      margin: 0 0 0.75rem 0;
      letter-spacing: -0.02em;
    }

    .subtitle {
      font-family: var(--font-sans);
      font-size: 1.25rem;
      color: var(--text-secondary);
      margin: 0;
      line-height: 1.6;
    }

    .btn-help {
      display: inline-flex;
      align-items: center;
      gap: 0.75rem;
      padding: 1rem 1.5rem;
      background: linear-gradient(135deg, var(--teal-primary) 0%, var(--teal-dark) 100%);
      color: white;
      border: none;
      border-radius: 12px;
      font-family: var(--font-sans);
      font-weight: 600;
      font-size: 1rem;
      cursor: pointer;
      transition: all 0.2s ease;
      box-shadow: 0 4px 12px rgba(5, 129, 146, 0.3);
    }

    .btn-help:hover {
      transform: translateY(-2px);
      box-shadow: 0 8px 20px rgba(5, 129, 146, 0.4);
    }

    .btn-help:focus-visible {
      outline: 3px solid var(--teal-light);
      outline-offset: 2px;
    }

    .btn-help .icon {
      display: flex;
      align-items: center;
      justify-content: center;
      width: 1.75rem;
      height: 1.75rem;
      background: rgba(255,255,255,0.25);
      border-radius: 50%;
      font-size: 1rem;
      font-weight: 700;
    }

    /* Page Header - Responsive */
    @media screen and (max-width: 480px) {
      .page-header {
        flex-direction: column;
        gap: 1.5rem;
        padding-bottom: 1.5rem;
      }

      .header-content h1 {
        font-size: 1.75rem;
      }

      .subtitle {
        font-size: 1rem;
      }

      .btn-help {
        width: 100%;
        justify-content: center;
        padding: 0.875rem 1.25rem;
      }
    }

    @media screen and (min-width: 481px) and (max-width: 768px) {
      .header-content h1 {
        font-size: 2rem;
      }

      .subtitle {
        font-size: 1.125rem;
      }
    }

    /* ============================================
       HELP SECTION
       ============================================ */
    .help-section {
      background: white;
      border: 1px solid var(--border, #e5e7eb);
      border-radius: 1rem;
      margin-bottom: 2.5rem;
      overflow: hidden;
      box-shadow: var(--shadow-lg);
    }

    .help-nav {
      display: flex;
      background: #f9fafb;
      border-bottom: 1px solid var(--border, #e5e7eb);
      padding: 0.5rem;
      gap: 0.25rem;
    }

    .nav-tab {
      display: flex;
      align-items: center;
      gap: 0.625rem;
      padding: 0.875rem 1.25rem;
      background: transparent;
      border: none;
      border-radius: 0.5rem;
      cursor: pointer;
      font-weight: 500;
      color: var(--text-muted, #6b7280);
      transition: all 0.2s;
      font-size: 0.9375rem;
    }

    .nav-tab:hover {
      background: white;
      color: var(--text, #111827);
    }

    .nav-tab.active {
      background: white;
      color: var(--primary, #2563eb);
      box-shadow: var(--shadow-sm);
    }

    .tab-icon {
      font-size: 1.125rem;
    }

    .help-body {
      padding: 2rem 2.5rem;
    }

    /* Article Styles */
    .help-article {
      max-width: 800px;
    }

    .article-header {
      margin-bottom: 2rem;
    }

    .article-header h2 {
      font-size: 1.5rem;
      font-weight: 700;
      color: var(--text, #111827);
      margin: 0 0 0.5rem 0;
    }

    .lead {
      font-size: 1.125rem;
      color: var(--text-muted, #6b7280);
      margin: 0;
      line-height: 1.6;
    }

    /* Step Styles */
    .step {
      display: flex;
      gap: 1.5rem;
      margin-bottom: 2rem;
      padding-bottom: 2rem;
      border-bottom: 1px solid #f3f4f6;
    }

    .step:last-of-type {
      border-bottom: none;
    }

    .step-number {
      flex-shrink: 0;
      display: flex;
      align-items: center;
      justify-content: center;
      width: 2.5rem;
      height: 2.5rem;
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      color: white;
      font-weight: 700;
      font-size: 1.125rem;
      border-radius: 50%;
    }

    .step-content {
      flex: 1;
    }

    .step-content h3 {
      font-size: 1.125rem;
      font-weight: 600;
      color: var(--text, #111827);
      margin: 0 0 0.5rem 0;
    }

    .step-content p {
      font-size: 1rem;
      color: var(--text-secondary, #4b5563);
      line-height: 1.6;
      margin: 0 0 1rem 0;
    }

    /* Code Block Styles */
    .code-block {
      background: #1e293b;
      border-radius: 0.75rem;
      overflow: hidden;
      margin-bottom: 1rem;
    }

    .code-block.compact {
      font-size: 0.8125rem;
    }

    .code-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 0.75rem 1rem;
      background: #334155;
      border-bottom: 1px solid #475569;
    }

    .code-lang {
      font-size: 0.75rem;
      font-weight: 600;
      color: #94a3b8;
      text-transform: uppercase;
      letter-spacing: 0.05em;
    }

    .copy-btn {
      padding: 0.25rem 0.75rem;
      background: #475569;
      border: none;
      border-radius: 0.375rem;
      color: #e2e8f0;
      font-size: 0.75rem;
      cursor: pointer;
      transition: background 0.2s;
    }

    .copy-btn:hover {
      background: #64748b;
    }

    .code-block pre {
      margin: 0;
      padding: 1.25rem;
      overflow-x: auto;
    }

    .code-block code {
      font-family: var(--font-mono);
      font-size: 0.875rem;
      line-height: 1.7;
      color: #e2e8f0;
    }

    /* Syntax highlighting */
    .code-block .comment { color: #64748b; }
    .code-block .string { color: #86efac; }
    .code-block .keyword { color: #93c5fd; }
    .code-block .key { color: #c4b5fd; }

    /* Inline code */
    code:not(pre code) {
      background: #f1f5f9;
      padding: 0.125rem 0.5rem;
      border-radius: 0.375rem;
      font-family: var(--font-mono);
      font-size: 0.875em;
      color: #0f172a;
    }

    /* Info Box */
    .info-box {
      display: flex;
      gap: 1rem;
      padding: 1.25rem;
      background: #f0f9ff;
      border: 1px solid #bae6fd;
      border-radius: 0.75rem;
      margin-top: 1.5rem;
    }

    .info-box.success {
      background: #f0fdf4;
      border-color: #bbf7d0;
    }

    .info-icon {
      font-size: 1.5rem;
      flex-shrink: 0;
    }

    .info-content strong {
      display: block;
      font-size: 0.9375rem;
      color: var(--text, #111827);
      margin-bottom: 0.25rem;
    }

    .info-content p {
      font-size: 0.9375rem;
      color: var(--text-secondary, #4b5563);
      line-height: 1.5;
      margin: 0;
    }

    /* Method Cards */
    .method-card {
      background: #f9fafb;
      border: 1px solid #e5e7eb;
      border-radius: 0.75rem;
      padding: 1.5rem;
      margin-bottom: 1.25rem;
    }

    .method-badge {
      display: inline-block;
      padding: 0.25rem 0.75rem;
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      color: white;
      font-size: 0.75rem;
      font-weight: 600;
      border-radius: 1rem;
      margin-bottom: 0.75rem;
    }

    .method-card h3 {
      font-size: 1.125rem;
      font-weight: 600;
      color: var(--text, #111827);
      margin: 0 0 0.5rem 0;
    }

    .method-card p {
      font-size: 0.9375rem;
      color: var(--text-secondary, #4b5563);
      line-height: 1.5;
      margin: 0 0 1rem 0;
    }

    /* File Tree */
    .file-tree {
      margin-top: 2rem;
    }

    .file-tree h3 {
      font-size: 1rem;
      font-weight: 600;
      color: var(--text, #111827);
      margin: 0 0 1rem 0;
    }

    .tree {
      background: #f9fafb;
      border: 1px solid #e5e7eb;
      border-radius: 0.75rem;
      padding: 1.25rem;
      font-family: var(--font-mono);
      font-size: 0.875rem;
    }

    .tree-item {
      padding: 0.375rem 0;
      color: var(--text, #111827);
    }

    .tree-item.muted {
      color: var(--text-muted, #9ca3af);
    }

    .tree-item.level-1 { padding-left: 1.5rem; }
    .tree-item.level-2 { padding-left: 3rem; }
    .tree-item.level-3 { padding-left: 4.5rem; }

    .folder, .file {
      margin-right: 0.5rem;
    }

    /* Two Column Layout */
    .two-column {
      display: grid;
      grid-template-columns: repeat(2, 1fr);
      gap: 1.5rem;
      margin-bottom: 1.5rem;
    }

    .file-section {
      background: #f9fafb;
      border: 1px solid #e5e7eb;
      border-radius: 0.75rem;
      padding: 1.25rem;
    }

    .file-header {
      display: flex;
      align-items: center;
      gap: 0.75rem;
      margin-bottom: 0.75rem;
    }

    .file-icon {
      display: flex;
      align-items: center;
      justify-content: center;
      width: 2.5rem;
      height: 2.5rem;
      background: #e0e7ff;
      color: #4f46e5;
      border-radius: 0.5rem;
      font-size: 1rem;
      font-weight: 700;
      font-family: var(--font-mono);
    }

    .file-header h3 {
      font-size: 1rem;
      font-weight: 600;
      margin: 0;
    }

    .file-header code {
      font-size: 0.75rem;
    }

    .file-section > p {
      font-size: 0.875rem;
      color: var(--text-secondary, #4b5563);
      line-height: 1.5;
      margin: 0 0 1rem 0;
    }

    /* ============================================
       PHASE FILTER
       ============================================ */
    .filter-section {
      margin-bottom: 2rem;
    }

    .section-title {
      font-size: 1rem;
      font-weight: 600;
      color: var(--text-muted, #6b7280);
      text-transform: uppercase;
      letter-spacing: 0.05em;
      margin: 0 0 1rem 0;
    }

    .phase-filters {
      display: flex;
      gap: 0.75rem;
      flex-wrap: wrap;
    }

    .phase-btn {
      display: flex;
      align-items: center;
      gap: 0.625rem;
      padding: 0.75rem 1.25rem;
      background: white;
      border: 2px solid #e5e7eb;
      border-radius: 0.75rem;
      cursor: pointer;
      transition: all 0.2s;
    }

    .phase-btn:hover {
      border-color: #d1d5db;
      box-shadow: var(--shadow-sm);
    }

    .phase-btn.active {
      border-color: var(--primary, #2563eb);
      background: #f0f9ff;
    }

    .phase-btn[data-phase="discover"].active {
      border-color: var(--color-discover);
      background: var(--color-discover-light);
    }

    .phase-btn[data-phase="design"].active {
      border-color: var(--color-design);
      background: var(--color-design-light);
    }

    .phase-btn[data-phase="build"].active {
      border-color: var(--color-build);
      background: var(--color-build-light);
    }

    .phase-btn[data-phase="test"].active {
      border-color: var(--color-test);
      background: var(--color-test-light);
    }

    .phase-icon {
      font-size: 1.25rem;
    }

    .phase-label {
      font-weight: 600;
      color: var(--text, #111827);
      font-size: 0.9375rem;
    }

    .phase-count {
      padding: 0.125rem 0.5rem;
      background: #f3f4f6;
      border-radius: 1rem;
      font-size: 0.75rem;
      font-weight: 600;
      color: var(--text-muted, #6b7280);
    }

    /* ============================================
       AGENT GRID
       ============================================ */
    .agents-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
      gap: 1.25rem;
    }

    .agent-card {
      background: white;
      border: 1px solid #e5e7eb;
      border-radius: 1rem;
      padding: 1.5rem;
      cursor: pointer;
      transition: all 0.2s;
    }

    .agent-card:hover {
      transform: translateY(-2px);
      box-shadow: var(--shadow-lg);
      border-color: #d1d5db;
    }

    .agent-card[data-phase="discover"]:hover { border-color: var(--color-discover); }
    .agent-card[data-phase="design"]:hover { border-color: var(--color-design); }
    .agent-card[data-phase="build"]:hover { border-color: var(--color-build); }
    .agent-card[data-phase="test"]:hover { border-color: var(--color-test); }

    .card-header {
      display: flex;
      justify-content: space-between;
      align-items: flex-start;
      margin-bottom: 1rem;
    }

    .avatar {
      font-size: 2.5rem;
      line-height: 1;
    }

    .phase-badge {
      padding: 0.25rem 0.75rem;
      border-radius: 1rem;
      font-size: 0.6875rem;
      font-weight: 600;
      text-transform: uppercase;
      letter-spacing: 0.05em;
    }

    .phase-badge[data-phase="discover"] {
      background: var(--color-discover-light);
      color: var(--color-discover);
    }

    .phase-badge[data-phase="design"] {
      background: var(--color-design-light);
      color: var(--color-design);
    }

    .phase-badge[data-phase="build"] {
      background: var(--color-build-light);
      color: var(--color-build);
    }

    .phase-badge[data-phase="test"] {
      background: var(--color-test-light);
      color: var(--color-test);
    }

    .card-body {
      margin-bottom: 1rem;
    }

    .agent-name {
      font-size: 1.125rem;
      font-weight: 600;
      color: var(--text, #111827);
      margin: 0 0 0.25rem 0;
    }

    .agent-role {
      font-size: 0.9375rem;
      color: var(--text-muted, #6b7280);
      margin: 0;
    }

    .card-footer {
      display: flex;
      gap: 1rem;
      padding-top: 1rem;
      border-top: 1px solid #f3f4f6;
    }

    .model-tag, .skills-tag {
      display: flex;
      align-items: center;
      gap: 0.375rem;
      font-size: 0.8125rem;
      color: var(--text-muted, #6b7280);
    }

    .model-icon, .skills-icon {
      font-size: 0.875rem;
    }

    .model-name {
      font-weight: 600;
      text-transform: uppercase;
      font-size: 0.75rem;
      letter-spacing: 0.025em;
    }

    /* ============================================
       MODAL - Large White Popup (BitX Theme)
       WCAG AAA | Fully Responsive
       ============================================ */
    .modal-backdrop {
      position: fixed;
      top: 0;
      left: 0;
      right: 0;
      bottom: 0;
      width: 100%;
      height: 100%;
      background-color: rgba(0, 0, 0, 0.75) !important;
      backdrop-filter: blur(8px);
      display: flex;
      align-items: center;
      justify-content: center;
      z-index: 99999;
      padding: 24px;
      animation: fadeIn 0.2s ease;
    }

    @keyframes fadeIn {
      from { opacity: 0; }
      to { opacity: 1; }
    }

    @keyframes slideUp {
      from { opacity: 0; transform: translateY(20px) scale(0.98); }
      to { opacity: 1; transform: translateY(0) scale(1); }
    }

    .modal-container {
      background-color: #ffffff !important;
      border-radius: 24px;
      width: 100%;
      max-width: 800px;
      max-height: 90vh;
      overflow: hidden;
      display: flex;
      flex-direction: column;
      box-shadow: 0 32px 64px -16px rgba(0, 0, 0, 0.35),
                  0 0 0 1px rgba(0, 0, 0, 0.08);
      animation: slideUp 0.3s ease;
    }

    .modal-header {
      display: flex;
      align-items: center;
      gap: 24px;
      padding: 32px 40px;
      background-color: #f8fafc !important;
      border-bottom: 1px solid #e2e8f0;
    }

    .modal-header[data-phase="discover"] {
      background: linear-gradient(135deg, #eff6ff 0%, #dbeafe 100%) !important;
      border-bottom-color: #bfdbfe;
    }
    .modal-header[data-phase="design"] {
      background: linear-gradient(135deg, #f5f3ff 0%, #ede9fe 100%) !important;
      border-bottom-color: #ddd6fe;
    }
    .modal-header[data-phase="build"] {
      background: linear-gradient(135deg, #ecfdf5 0%, #d1fae5 100%) !important;
      border-bottom-color: #a7f3d0;
    }
    .modal-header[data-phase="test"] {
      background: linear-gradient(135deg, #fffbeb 0%, #fef3c7 100%) !important;
      border-bottom-color: #fde68a;
    }

    .modal-avatar {
      font-size: 72px;
      line-height: 1;
      filter: drop-shadow(0 4px 8px rgba(0,0,0,0.1));
    }

    .modal-title {
      flex: 1;
    }

    .modal-title h2 {
      font-family: var(--font-sans);
      font-size: 32px;
      font-weight: 700;
      color: #0f172a;
      margin: 0 0 12px 0;
      line-height: 1.2;
      letter-spacing: -0.02em;
    }

    .modal-meta {
      display: flex;
      align-items: center;
      gap: 16px;
      flex-wrap: wrap;
    }

    .meta-badge {
      display: inline-flex;
      align-items: center;
      padding: 6px 16px;
      border-radius: 24px;
      font-family: var(--font-sans);
      font-size: 13px;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 0.5px;
    }

    .meta-badge[data-phase="discover"] {
      background-color: #2563eb;
      color: #ffffff;
    }
    .meta-badge[data-phase="design"] {
      background-color: #7c3aed;
      color: #ffffff;
    }
    .meta-badge[data-phase="build"] {
      background-color: #059669;
      color: #ffffff;
    }
    .meta-badge[data-phase="test"] {
      background-color: #d97706;
      color: #ffffff;
    }

    .meta-model {
      font-family: var(--font-sans);
      font-size: 16px;
      font-weight: 600;
      color: #475569;
      background: rgba(0,0,0,0.05);
      padding: 6px 14px;
      border-radius: 8px;
    }

    .modal-close {
      display: flex;
      align-items: center;
      justify-content: center;
      width: 48px;
      height: 48px;
      background-color: #ffffff;
      border: 2px solid #e2e8f0;
      border-radius: 50%;
      cursor: pointer;
      font-size: 24px;
      color: #64748b;
      transition: all 0.15s ease;
      flex-shrink: 0;
    }

    .modal-close:hover {
      background-color: #fee2e2;
      color: #dc2626;
      border-color: #fecaca;
      transform: rotate(90deg);
    }

    .modal-close:focus-visible {
      outline: 3px solid var(--teal-primary);
      outline-offset: 2px;
    }

    .modal-content {
      padding: 40px;
      overflow-y: auto;
      background-color: #ffffff !important;
    }

    .modal-description {
      font-family: var(--font-sans);
      font-size: 18px;
      color: #334155;
      line-height: 1.8;
      margin: 0 0 32px 0;
      padding: 24px;
      background: linear-gradient(135deg, #f0f9ff 0%, #e0f2fe 100%);
      border-radius: 16px;
      border-left: 6px solid var(--teal-primary);
    }

    .modal-section {
      margin-bottom: 32px;
    }

    .modal-section:last-child {
      margin-bottom: 0;
    }

    .modal-section h3 {
      font-family: var(--font-sans);
      font-size: 14px;
      font-weight: 700;
      color: #64748b;
      text-transform: uppercase;
      letter-spacing: 1.5px;
      margin: 0 0 20px 0;
      padding-bottom: 12px;
      border-bottom: 3px solid #e2e8f0;
    }

    .section-hint {
      font-family: var(--font-sans);
      font-size: 15px;
      color: #94a3b8;
      margin: 0 0 16px 0;
    }

    .config-cards {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 16px;
    }

    .config-card {
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 8px;
      padding: 24px 16px;
      background: linear-gradient(135deg, #f8fafc 0%, #f1f5f9 100%);
      border-radius: 16px;
      border: 2px solid #e2e8f0;
      text-align: center;
      transition: all 0.2s ease;
    }

    .config-card:hover {
      border-color: var(--teal-primary);
      transform: translateY(-2px);
      box-shadow: var(--shadow-md);
    }

    .config-icon {
      font-size: 36px;
      margin-bottom: 4px;
    }

    .config-label {
      font-family: var(--font-sans);
      font-size: 11px;
      font-weight: 700;
      color: #94a3b8;
      text-transform: uppercase;
      letter-spacing: 1px;
    }

    .config-value {
      font-family: var(--font-sans);
      font-size: 18px;
      font-weight: 700;
      color: #0f172a;
    }

    .config-value.mono {
      font-family: var(--font-mono);
      font-size: 14px;
      font-weight: 600;
      word-break: break-all;
    }

    .commands-list {
      display: flex;
      flex-wrap: wrap;
      gap: 12px;
    }

    .command-item {
      display: inline-block;
      padding: 14px 20px;
      background: linear-gradient(135deg, #0f172a 0%, #1e293b 100%);
      color: #e2e8f0;
      border-radius: 12px;
      font-family: var(--font-mono);
      font-size: 15px;
      font-weight: 500;
      transition: all 0.2s ease;
    }

    .command-item:hover {
      background: linear-gradient(135deg, var(--teal-dark) 0%, var(--teal-primary) 100%);
      transform: translateY(-2px);
      box-shadow: 0 4px 12px rgba(5, 129, 146, 0.3);
    }

    .modal-section .code-block {
      margin-bottom: 0;
    }

    .modal-section .code-block pre {
      margin: 0;
      padding: 24px;
      background: linear-gradient(135deg, #0f172a 0%, #1e293b 100%);
      border-radius: 16px;
      border: 2px solid #334155;
    }

    .modal-section .code-block code {
      font-family: var(--font-mono);
      font-size: 15px;
      line-height: 1.8;
      color: #e2e8f0;
    }

    /* ============================================
       MODAL RESPONSIVE - Mobile
       ============================================ */
    @media screen and (max-width: 480px) {
      .modal-backdrop {
        padding: 12px;
        align-items: flex-end;
      }

      .modal-container {
        max-width: 100%;
        max-height: 95vh;
        border-radius: 24px 24px 0 0;
      }

      .modal-header {
        flex-direction: column;
        align-items: flex-start;
        gap: 16px;
        padding: 24px;
      }

      .modal-avatar {
        font-size: 56px;
      }

      .modal-title h2 {
        font-size: 24px;
      }

      .modal-meta {
        flex-direction: column;
        align-items: flex-start;
        gap: 8px;
      }

      .modal-close {
        position: absolute;
        top: 16px;
        right: 16px;
        width: 40px;
        height: 40px;
        font-size: 20px;
      }

      .modal-content {
        padding: 24px;
      }

      .modal-description {
        font-size: 16px;
        padding: 16px;
      }

      .config-cards {
        grid-template-columns: 1fr;
        gap: 12px;
      }

      .config-card {
        flex-direction: row;
        justify-content: flex-start;
        gap: 16px;
        padding: 16px;
        text-align: left;
      }

      .config-icon {
        font-size: 28px;
        margin: 0;
      }

      .commands-list {
        flex-direction: column;
      }

      .command-item {
        width: 100%;
        text-align: center;
        padding: 12px 16px;
        font-size: 14px;
      }

      .modal-section .code-block pre {
        padding: 16px;
        font-size: 13px;
      }
    }

    /* ============================================
       MODAL RESPONSIVE - Tablet
       ============================================ */
    @media screen and (min-width: 481px) and (max-width: 768px) {
      .modal-container {
        max-width: 90%;
        max-height: 85vh;
      }

      .modal-header {
        padding: 28px 32px;
        gap: 20px;
      }

      .modal-avatar {
        font-size: 60px;
      }

      .modal-title h2 {
        font-size: 28px;
      }

      .modal-content {
        padding: 32px;
      }

      .config-cards {
        grid-template-columns: repeat(3, 1fr);
        gap: 12px;
      }

      .config-card {
        padding: 16px 12px;
      }

      .config-icon {
        font-size: 28px;
      }

      .config-value {
        font-size: 16px;
      }
    }

    /* ============================================
       MODAL RESPONSIVE - Large Screens
       ============================================ */
    @media screen and (min-width: 1441px) {
      .modal-container {
        max-width: 900px;
      }

      .modal-header {
        padding: 40px 48px;
      }

      .modal-avatar {
        font-size: 80px;
      }

      .modal-title h2 {
        font-size: 36px;
      }

      .modal-content {
        padding: 48px;
      }

      .modal-description {
        font-size: 20px;
      }

      .config-value {
        font-size: 20px;
      }
    }

    /* ============================================
       MODAL RESPONSIVE - 4K
       ============================================ */
    @media screen and (min-width: 2560px) {
      .modal-container {
        max-width: 1100px;
        border-radius: 32px;
      }

      .modal-header {
        padding: 48px 56px;
        gap: 32px;
      }

      .modal-avatar {
        font-size: 96px;
      }

      .modal-title h2 {
        font-size: 42px;
      }

      .meta-badge {
        font-size: 15px;
        padding: 8px 20px;
      }

      .modal-content {
        padding: 56px;
      }

      .modal-description {
        font-size: 22px;
        padding: 32px;
      }

      .config-card {
        padding: 32px 24px;
      }

      .config-icon {
        font-size: 48px;
      }

      .command-item {
        font-size: 17px;
        padding: 18px 24px;
      }
    }

    /* ============================================
       GLOBAL RESPONSIVE - AAA Compliance
       ============================================ */

    /* Mobile (up to 480px) */
    @media screen and (max-width: 480px) {
      .agent-dashboard {
        padding: 1rem;
      }

      .help-section {
        border-radius: 16px;
        margin-bottom: 1.5rem;
      }

      .help-nav {
        flex-wrap: wrap;
        padding: 0.5rem;
        gap: 0.5rem;
      }

      .nav-tab {
        flex: 1 1 45%;
        padding: 0.75rem;
        font-size: 0.8125rem;
        justify-content: center;
      }

      .tab-icon {
        display: none;
      }

      .help-body {
        padding: 1.25rem;
      }

      .article-header h2 {
        font-size: 1.25rem;
      }

      .lead {
        font-size: 0.9375rem;
      }

      .step {
        flex-direction: column;
        gap: 1rem;
      }

      .step-number {
        width: 2rem;
        height: 2rem;
        font-size: 1rem;
      }

      .two-column {
        grid-template-columns: 1fr;
      }

      .filter-section {
        margin-bottom: 1.5rem;
      }

      .section-title {
        font-size: 0.75rem;
      }

      .phase-filters {
        flex-direction: column;
        gap: 0.5rem;
      }

      .phase-btn {
        width: 100%;
        justify-content: flex-start;
        padding: 0.875rem 1rem;
      }

      .agents-grid {
        grid-template-columns: 1fr;
        gap: 1rem;
      }

      .agent-card {
        padding: 1.25rem;
      }

      .avatar {
        font-size: 2rem;
      }

      .agent-name {
        font-size: 1rem;
      }

      .card-footer {
        flex-wrap: wrap;
      }
    }

    /* Tablet (481px to 768px) */
    @media screen and (min-width: 481px) and (max-width: 768px) {
      .agent-dashboard {
        padding: 1.5rem;
      }

      .help-nav {
        flex-wrap: wrap;
      }

      .nav-tab {
        flex: 1 1 45%;
      }

      .help-body {
        padding: 1.5rem;
      }

      .two-column {
        grid-template-columns: 1fr;
        gap: 1.25rem;
      }

      .phase-filters {
        flex-wrap: wrap;
      }

      .phase-btn {
        flex: 1 1 calc(50% - 0.5rem);
      }

      .agents-grid {
        grid-template-columns: repeat(2, 1fr);
        gap: 1rem;
      }
    }

    /* Small Desktop (769px to 1024px) */
    @media screen and (min-width: 769px) and (max-width: 1024px) {
      .agents-grid {
        grid-template-columns: repeat(3, 1fr);
      }
    }

    /* Large Screens (1441px+) */
    @media screen and (min-width: 1441px) {
      .agent-dashboard {
        padding: 3rem;
      }

      .header-content h1 {
        font-size: 3rem;
      }

      .subtitle {
        font-size: 1.375rem;
      }

      .agents-grid {
        grid-template-columns: repeat(4, 1fr);
        gap: 1.5rem;
      }

      .agent-card {
        padding: 2rem;
      }

      .avatar {
        font-size: 3rem;
      }

      .agent-name {
        font-size: 1.25rem;
      }
    }

    /* 4K Displays (2560px+) */
    @media screen and (min-width: 2560px) {
      .agent-dashboard {
        max-width: 2200px;
        padding: 4rem;
      }

      .header-content h1 {
        font-size: 3.5rem;
      }

      .agents-grid {
        grid-template-columns: repeat(5, 1fr);
        gap: 2rem;
      }

      .agent-card {
        padding: 2.5rem;
        border-radius: 24px;
      }

      .avatar {
        font-size: 4rem;
      }

      .agent-name {
        font-size: 1.5rem;
      }

      .phase-badge {
        font-size: 0.8125rem;
        padding: 6px 14px;
      }
    }

    /* Reduced Motion */
    @media (prefers-reduced-motion: reduce) {
      .modal-backdrop,
      .modal-container,
      .agent-card,
      .btn-help,
      .command-item,
      .config-card {
        animation: none !important;
        transition: none !important;
      }
    }

    /* High Contrast Mode */
    @media (prefers-contrast: high) {
      .agent-card {
        border-width: 2px;
      }

      .modal-container {
        border: 3px solid #000;
      }

      .command-item {
        border: 2px solid #fff;
      }
    }

    /* Print Styles */
    @media print {
      .btn-help,
      .modal-backdrop,
      .help-section {
        display: none !important;
      }

      .agents-grid {
        grid-template-columns: repeat(2, 1fr);
      }

      .agent-card {
        break-inside: avoid;
        box-shadow: none;
        border: 1px solid #000;
      }
    }
  `]
})
export class AgentDashboardComponent {
  showHelp = signal(false);
  activeTab = signal<'import' | 'invoke' | 'publish' | 'structure'>('import');
  selectedPhase = signal<string>('all');
  selectedAgent = signal<Agent | null>(null);

  helpTabs = [
    { id: 'import' as const, icon: '📥', label: 'Import Agent' },
    { id: 'invoke' as const, icon: '▶️', label: 'Invoke Agent' },
    { id: 'publish' as const, icon: '📤', label: 'Publish to Project' },
    { id: 'structure' as const, icon: '📐', label: 'Agent Structure' }
  ];

  phases = [
    { id: 'discover', name: 'Discover', icon: '🔍' },
    { id: 'design', name: 'Design', icon: '✏️' },
    { id: 'build', name: 'Build', icon: '🔨' },
    { id: 'test', name: 'Test', icon: '✅' }
  ];

  agents: Agent[] = [
    {
      name: 'Product Manager',
      role: 'Orchestrator',
      avatar: '👔',
      phase: 'discover',
      model: 'opus',
      file: 'product-manager.json',
      description: 'Orchestrates all R2D phases, manages backlog hierarchy, and enforces phase gate criteria.',
      skills: ['/pm start [feature]', '/pm status', '/pm gate [1|2|3]']
    },
    {
      name: 'Business Analyst',
      role: 'Requirements',
      avatar: '📊',
      phase: 'discover',
      model: 'opus',
      file: 'business-analyst.json',
      description: 'Gathers requirements, creates user stories with acceptance criteria, and maintains the product backlog.',
      skills: ['/ba requirements [feature]', '/ba story [title]', '/ba usecase [name]']
    },
    {
      name: 'Process Analyst',
      role: 'Workflow Mapping',
      avatar: '🔄',
      phase: 'discover',
      model: 'opus',
      file: 'process-analyst.json',
      description: 'Analyzes business processes, creates workflow diagrams, and identifies optimization opportunities.',
      skills: ['/pa process [name]', '/pa gap-analysis', '/pa stakeholder-map']
    },
    {
      name: 'Solutions Architect',
      role: 'Architecture',
      avatar: '🏗️',
      phase: 'design',
      model: 'opus',
      file: 'solutions-architect.json',
      description: 'Designs system architecture, creates ADRs, and defines API specifications.',
      skills: ['/arch adr [title]', '/arch api [name]', '/arch component [name]']
    },
    {
      name: 'System Analyst',
      role: 'System Design',
      avatar: '📐',
      phase: 'design',
      model: 'opus',
      file: 'system-analyst.json',
      description: 'Creates system requirements specifications, data models, and interface definitions.',
      skills: ['/sa spec [name]', '/sa datamodel [name]', '/sa interface [name]']
    },
    {
      name: 'UX Designer',
      role: 'User Experience',
      avatar: '🎨',
      phase: 'design',
      model: 'opus',
      file: 'ux-designer.json',
      description: 'Designs user experiences, creates wireframes, and ensures accessibility compliance.',
      skills: ['/ux wireframe [name]', '/ux journey [persona]', '/ux accessibility']
    },
    {
      name: 'Technical Writer',
      role: 'Documentation',
      avatar: '📝',
      phase: 'design',
      model: 'opus',
      file: 'technical-writer.json',
      description: 'Creates technical documentation, API docs, and user guides.',
      skills: ['/doc api [name]', '/doc guide [topic]', '/doc release-notes']
    },
    {
      name: 'Backend Developer',
      role: 'Java/Spring',
      avatar: '⚙️',
      phase: 'build',
      model: 'opus',
      file: 'backend-developer.json',
      description: 'Implements Spring Boot services, REST APIs, and database integrations.',
      skills: ['/be controller [name]', '/be service [name]', '/be entity [name]', '/be api [name]']
    },
    {
      name: 'Frontend Developer',
      role: 'Angular',
      avatar: '🖥️',
      phase: 'build',
      model: 'opus',
      file: 'frontend-developer.json',
      description: 'Builds Angular components, services, and implements UI designs.',
      skills: ['/fe component [name]', '/fe service [name]', '/fe form [name]']
    },
    {
      name: 'Database Admin',
      role: 'PostgreSQL/Neo4j',
      avatar: '🗄️',
      phase: 'build',
      model: 'opus',
      file: 'database-admin.json',
      description: 'Designs database schemas, creates migrations, and optimizes queries.',
      skills: ['/dba schema [name]', '/dba migration [desc]', '/dba optimize']
    },
    {
      name: 'Data Engineer',
      role: 'ETL/Analytics',
      avatar: '📈',
      phase: 'build',
      model: 'opus',
      file: 'data-engineer.json',
      description: 'Builds data pipelines, ETL processes, and analytics solutions.',
      skills: ['/data pipeline [name]', '/data etl [source]', '/data model [name]']
    },
    {
      name: 'DevOps Engineer',
      role: 'CI/CD',
      avatar: '🚀',
      phase: 'build',
      model: 'opus',
      file: 'devops-engineer.json',
      description: 'Creates Docker configurations, CI/CD pipelines, and infrastructure code.',
      skills: ['/devops docker [service]', '/devops compose [env]', '/devops pipeline']
    },
    {
      name: 'QA Lead',
      role: 'Test Strategy',
      avatar: '🔍',
      phase: 'test',
      model: 'opus',
      file: 'qa-lead.json',
      description: 'Develops test strategies, creates test plans, and coordinates testing activities.',
      skills: ['/qa plan [feature]', '/qa coverage [feature]', '/qa report']
    },
    {
      name: 'Unit Tester',
      role: 'Unit Tests',
      avatar: '🧪',
      phase: 'test',
      model: 'opus',
      file: 'unit-tester.json',
      description: 'Creates unit tests for backend (JUnit) and frontend (Jasmine) code.',
      skills: ['/test unit-java [class]', '/test unit-ts [component]']
    },
    {
      name: 'Integration Tester',
      role: 'Integration Tests',
      avatar: '🔗',
      phase: 'test',
      model: 'opus',
      file: 'integration-tester.json',
      description: 'Creates and executes API and service integration tests.',
      skills: ['/test api [endpoint]', '/test integration [service]']
    },
    {
      name: 'Performance Engineer',
      role: 'Load Testing',
      avatar: '⚡',
      phase: 'test',
      model: 'opus',
      file: 'performance-engineer.json',
      description: 'Designs and executes performance tests, analyzes bottlenecks.',
      skills: ['/perf load [scenario]', '/perf stress [service]', '/perf benchmark']
    },
    {
      name: 'Security Analyst',
      role: 'Security Review',
      avatar: '🔐',
      phase: 'test',
      model: 'opus',
      file: 'security-analyst.json',
      description: 'Conducts security reviews, vulnerability assessments, and compliance checks.',
      skills: ['/sec scan', '/sec review [component]', '/sec owasp']
    },
    {
      name: 'Release Manager',
      role: 'Deployment',
      avatar: '📦',
      phase: 'test',
      model: 'opus',
      file: 'release-manager.json',
      description: 'Coordinates releases, manages deployment plans, and ensures rollback procedures.',
      skills: ['/rel plan', '/rel notes', '/rel deploy [env]']
    }
  ];

  filteredAgents() {
    if (this.selectedPhase() === 'all') {
      return this.agents;
    }
    return this.agents.filter(a => a.phase === this.selectedPhase());
  }

  getPhaseCount(phase: string): number {
    return this.agents.filter(a => a.phase === phase).length;
  }

  selectAgent(agent: Agent) {
    this.selectedAgent.set(agent);
  }
}

interface Agent {
  name: string;
  role: string;
  avatar: string;
  phase: string;
  model: string;
  file: string;
  description: string;
  skills: string[];
}
