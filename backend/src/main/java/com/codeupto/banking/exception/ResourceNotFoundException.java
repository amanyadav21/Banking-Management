package com.codeupto.banking.exception;

/** Jab account number wala account mile hi na to ye exception aayegi. */
public class ResourceNotFoundException extends RuntimeException {

    public ResourceNotFoundException(String message) {
        super(message);
    }
}
