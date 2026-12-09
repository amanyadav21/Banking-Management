package com.codeupto.banking.exception;

/** Login me email/password galat ho to ye exception aayegi (HTTP 401). */
public class InvalidCredentialsException extends RuntimeException {

    public InvalidCredentialsException(String message) {
        super(message);
    }
}
