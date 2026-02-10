package com.producthub.exception;

public class GateNotReadyException extends RuntimeException {

    public GateNotReadyException(String message) {
        super(message);
    }
}
