package com.codeupto.banking.repository;

import com.codeupto.banking.entity.Account;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;

/**
 * Repository = database se baat karne wala hissa.
 * JpaRepository se hume save/findAll/delete ready-made mil jata hai,
 * sirf apne custom method likhne padte hain.
 */
@Repository
public interface AccountRepository extends JpaRepository<Account, Long> {

    Optional<Account> findByAccountNumber(String accountNumber);

    Optional<Account> findByEmail(String email);

    boolean existsByEmail(String email);

    boolean existsByAccountNumber(String accountNumber);
}
