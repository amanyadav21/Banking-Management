package com.codeupto.banking.exception;

/** Galat amount par (jaise 0, negative, khud ko transfer) ye exception aayegi. */
public class InvalidAmountException extends RuntimeException {

    public InvalidAmountException(String message) {
        super(message);
    }
}
