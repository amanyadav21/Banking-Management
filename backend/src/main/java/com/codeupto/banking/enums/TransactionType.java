package com.codeupto.banking.enums;

/**
 * Transaction kis type ki hui.
 * Transfer me 2 entry banti hai: bhejne wale ki TRANSFER_OUT,
 * paane wale ki TRANSFER_IN. Isse history me sab clear dikhta hai.
 */
public enum TransactionType {
    DEPOSIT,
    WITHDRAW,
    TRANSFER_IN,
    TRANSFER_OUT
}
