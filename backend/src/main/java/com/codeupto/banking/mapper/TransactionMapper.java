package com.codeupto.banking.mapper;

import com.codeupto.banking.dto.response.TransactionResponse;
import com.codeupto.banking.entity.TransactionRecord;

/** Transaction entity ko TransactionResponse me badalna. */
public class TransactionMapper {

    private TransactionMapper() {
    }

    public static TransactionResponse toResponse(TransactionRecord record) {
        return new TransactionResponse(
                record.getId(),
                record.getAccount() != null ? record.getAccount().getAccountNumber() : null,
                record.getTransactionType(),
                record.getAmount(),
                record.getBalanceAfter(),
                record.getStatus(),
                record.getDescription(),
                record.getRelatedAccountNumber(),
                record.getCreatedAt()
        );
    }
}
