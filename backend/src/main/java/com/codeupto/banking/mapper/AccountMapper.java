package com.codeupto.banking.mapper;

import com.codeupto.banking.dto.response.AccountResponse;
import com.codeupto.banking.entity.Account;

/**
 * Entity ko Response DTO me badalna.
 * Interview tip: seedha Entity API se bahar nahi bhejte, DTO bhejte hain
 * taaki database ki andar wali cheezein Bahar na dikhein.
 */
public class AccountMapper {

    private AccountMapper() {
    }

    public static AccountResponse toResponse(Account account) {
        return new AccountResponse(
                account.getId(),
                account.getAccountNumber(),
                account.getCustomerName(),
                account.getEmail(),
                account.getPhone(),
                account.getAccountType(),
                account.getBalance(),
                account.getCreatedAt()
        );
    }
}
