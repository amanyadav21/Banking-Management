package com.codeupto.banking.exception;

/** Balance se zyada paisa nikalne/transfer karne par ye exception aayegi. */
public class InsufficientBalanceException extends RuntimeException {

    public InsufficientBalanceException(String message) {
        super(message);
    }
}
