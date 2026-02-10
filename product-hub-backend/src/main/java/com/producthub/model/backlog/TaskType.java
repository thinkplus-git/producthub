package com.producthub.model.backlog;

public enum TaskType {
    BA("BA-", "Business Analyst", "Requirements, user stories, acceptance criteria"),
    SA("SA-", "System Analyst", "System specs, data models, interfaces"),
    ARCH("ARCH-", "Solutions Architect", "ADRs, API specs, architecture"),
    UX("UX-", "UX Designer", "Wireframes, user journeys, accessibility"),
    DOC("DOC-", "Technical Writer", "Documentation, user guides"),
    BE("BE-", "Backend Developer", "Java/Spring Boot implementation"),
    FE("FE-", "Frontend Developer", "Angular component implementation"),
    INT("INT-", "Integration", "Frontend-Backend integration"),
    DBA("DBA-", "Database Admin", "Schema, migrations, optimization"),
    DATA("DATA-", "Data Engineer", "Data pipelines, ETL, analytics"),
    DEVOPS("DEVOPS-", "DevOps Engineer", "CI/CD, Docker, K8s"),
    QA_UNIT("QA-UNIT-", "Unit Tester", "Unit test creation"),
    QA_INT("QA-INT-", "Integration Tester", "Integration test creation"),
    QA_REG("QA-REG-", "Regression Tester", "Regression test suites"),
    QA_SMOKE("QA-SMOKE-", "Smoke Tester", "Smoke test suites"),
    QA_PERF("QA-PERF-", "Performance Engineer", "Load/stress tests"),
    SEC("SEC-", "Security Analyst", "Security review, pen testing"),
    UAT("UAT-", "UAT Coordinator", "User acceptance testing"),
    REL("REL-", "Release Manager", "Release coordination");

    private final String prefix;
    private final String role;
    private final String description;

    TaskType(String prefix, String role, String description) {
        this.prefix = prefix;
        this.role = role;
        this.description = description;
    }

    public String getPrefix() {
        return prefix;
    }

    public String getRole() {
        return role;
    }

    public String getDescription() {
        return description;
    }
}
