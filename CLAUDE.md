# Product Hub - Multi-Agent Product Management System

## Overview

Product Hub is a governed multi-agent system for the **Requirement to Deploy (R2D)** value stream with:
- **Product Manager** as the orchestrator
- **Phase Gates** with exit criteria for governance
- **Backlog Management** (Epics → Features → Stories → Tasks)
- **18 Role-based Agents** for each SDLC phase

## Agent Definitions

All agent definitions are in `~/.claude/agents/`. Each agent has:
- `.json` - Configuration with skills, tools, and responsibilities
- `.md` - Detailed guide with artifact templates

### Available Agents by Phase

| Phase | Agent | Command Prefix |
|-------|-------|----------------|
| **Orchestrator** | Product Manager | PM- |
| **Phase 1: Discover** | Process Analyst | PA- |
| | Business Analyst | BA- |
| **Phase 2: Design** | System Analyst | SA- |
| | Solutions Architect | ARCH- |
| | UX Designer | UX- |
| | Technical Writer | DOC- |
| **Phase 3: Build** | Backend Developer | BE- |
| | Frontend Developer | FE- |
| | Database Admin | DBA- |
| | Data Engineer | DATA- |
| | DevOps Engineer | DEVOPS- |
| **Phase 4: Test** | QA Lead | QA- |
| | Unit Tester | QA-UNIT- |
| | Integration Tester | QA-INT- |
| | Regression Tester | QA-REG- |
| | Performance Engineer | QA-PERF- |
| | Security Analyst | SEC- |
| | UAT Coordinator | UAT- |
| | Release Manager | REL- |

## Skills (Slash Commands)

### Product Manager
- `/pm start [feature]` - Start R2D workflow for a new feature
- `/pm status` - Show current phase and backlog status
- `/pm gate [1|2|3]` - Check gate exit criteria

### Business Analyst
- `/ba requirements [feature]` - Gather requirements
- `/ba story [title]` - Create user story with acceptance criteria
- `/ba usecase [name]` - Create use case document

### Solutions Architect
- `/arch adr [title]` - Create Architecture Decision Record
- `/arch api [name]` - Design OpenAPI specification
- `/arch component [name]` - Create C4 component diagram

### Backend Developer
- `/be controller [name]` - Create REST controller
- `/be service [name]` - Create service class
- `/be entity [name]` - Create JPA entity with repository
- `/be api [name]` - Create full CRUD API stack

### Frontend Developer
- `/fe component [name]` - Create Angular component
- `/fe service [name]` - Create Angular service
- `/fe form [name]` - Create reactive form component

### DevOps Engineer
- `/devops docker [service]` - Create Dockerfile
- `/devops compose [env]` - Create docker-compose
- `/devops pipeline` - Create CI/CD pipeline

### QA Lead
- `/qa plan [feature]` - Create test plan
- `/qa coverage [feature]` - Generate coverage matrix

### Testing
- `/test unit-java [class]` - Create JUnit tests
- `/test unit-ts [component]` - Create Jasmine tests
- `/test api [endpoint]` - Create API integration tests

## Invoking Agents

To use an agent's expertise, reference their definition:

```
Read the business-analyst agent definition from ~/.claude/agents/business-analyst.json
and ~/.claude/agents/business-analyst.md, then create user stories for [feature].
```

Or use the Task tool with context:
```
Task: "Acting as the Solutions Architect agent, create an ADR for [decision]"
```

## Project Structure

```
~/Claude/product-hub/
├── product-hub-ui/          # Angular 17 Frontend (port 4201)
├── product-hub-backend/     # Spring Boot Backend (port 8081)
├── product-hub-cloud/       # Spring Cloud services
├── docker/                  # Docker configurations
└── docs/                    # Documentation
```

## Running the Application

```bash
# Start databases
cd docker && docker-compose -f docker-compose.dev.yml up -d

# Start backend
cd product-hub-backend && ./mvnw spring-boot:run

# Start frontend
cd product-hub-ui && npm start
```

Access at: http://localhost:4201

## Phase Gates

### Gate 1: Discover → Design
- All requirements documented
- User stories have acceptance criteria
- Process flows validated
- Backlog groomed

### Gate 2: Design → Build
- ADRs approved
- API specs complete
- Database schema reviewed
- Wireframes approved

### Gate 3: Build → Deploy
- Code reviewed and merged
- Unit test coverage ≥ 80%
- All tests passing
- Security scan passed
- UAT sign-off received
