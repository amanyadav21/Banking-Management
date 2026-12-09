package com.codeupto.banking.util;

import java.security.SecureRandom;

/**
 * Naya account number banata hai, jaise ACC1234567890
 * Utility class = chhoti helper cheezein yaha rakhi jati hain.
 */
public class AccountNumberGenerator {

    private static final SecureRandom RANDOM = new SecureRandom();

    private AccountNumberGenerator() {
        // utility class ka object nahi banana hota
    }

    public static String generateAccountNumber() {
        int randomNumber = RANDOM.nextInt(1_000_000_000); // 0 se 999,999,999 tak
        return "ACC" + String.format("%010d", randomNumber);
    }
}
