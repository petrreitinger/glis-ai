package com.glis.exception;

// Výjimka při nedostatku kreditů pro spuštění úlohy // Exception thrown when user lacks credits to start a task
public class InsufficientCreditsException extends RuntimeException {
    public InsufficientCreditsException(String message) {
        super(message);
    }
}
