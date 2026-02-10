package com.producthub.model.backlog;

public enum Phase {
    DISCOVER("Phase 1: Discover", 1),
    DESIGN("Phase 2: Design", 2),
    BUILD("Phase 3: Build", 3),
    TEST("Phase 4: Test", 4),
    DEPLOY("Phase 4: Deploy", 4);

    private final String displayName;
    private final int phaseNumber;

    Phase(String displayName, int phaseNumber) {
        this.displayName = displayName;
        this.phaseNumber = phaseNumber;
    }

    public String getDisplayName() {
        return displayName;
    }

    public int getPhaseNumber() {
        return phaseNumber;
    }

    public Phase next() {
        return switch (this) {
            case DISCOVER -> DESIGN;
            case DESIGN -> BUILD;
            case BUILD -> TEST;
            case TEST -> DEPLOY;
            case DEPLOY -> DEPLOY;
        };
    }
}
