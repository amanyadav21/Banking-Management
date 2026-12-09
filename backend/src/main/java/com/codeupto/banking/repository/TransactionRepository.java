package com.codeupto.banking.repository;

import com.codeupto.banking.entity.TransactionRecord;
import com.codeupto.banking.enums.TransactionType;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.math.BigDecimal;
import java.util.List;

@Repository
public interface TransactionRepository extends JpaRepository<TransactionRecord, Long> {

    // Ek account ki saari transactions, nayi wali sabse upar (history ke liye)
    List<TransactionRecord> findByAccountAccountNumberOrderByCreatedAtDesc(String accountNumber);

    // Dashboard ke liye: ek type ki total rakam (jaise saare DEPOSIT ka total)
    @Query("SELECT COALESCE(SUM(t.amount), 0) FROM TransactionRecord t WHERE t.transactionType = :type")
    BigDecimal sumAmountByType(TransactionType type);
}
