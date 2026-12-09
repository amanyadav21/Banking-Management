package com.codeupto.banking.service.impl;

import com.codeupto.banking.dto.request.CreateAccountRequest;
import com.codeupto.banking.dto.request.DepositRequest;
import com.codeupto.banking.dto.request.TransferRequest;
import com.codeupto.banking.dto.request.WithdrawRequest;
import com.codeupto.banking.dto.response.AccountResponse;
import com.codeupto.banking.dto.response.DashboardStatsResponse;
import com.codeupto.banking.dto.response.TransactionResponse;
import com.codeupto.banking.entity.Account;
import com.codeupto.banking.entity.TransactionRecord;
import com.codeupto.banking.enums.TransactionStatus;
import com.codeupto.banking.enums.TransactionType;
import com.codeupto.banking.exception.InsufficientBalanceException;
import com.codeupto.banking.exception.InvalidAmountException;
import com.codeupto.banking.exception.ResourceNotFoundException;
import com.codeupto.banking.mapper.AccountMapper;
import com.codeupto.banking.mapper.TransactionMapper;
import com.codeupto.banking.repository.AccountRepository;
import com.codeupto.banking.repository.TransactionRepository;
import com.codeupto.banking.service.AccountService;
import com.codeupto.banking.util.AccountNumberGenerator;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.util.List;

/**
 * Asli business logic yahi hai.
 *
 * Interview tip:
 * - @Transactional ka matlab: pura kaam ya to poora hoga ya poora fail.
 *   Jaise transfer me ek account se paisa kata aur dusre ko nahi gaya,
 *   to database rollback kar dega. Paisa hawa me nahi jayega.
 * - Har deposit/withdraw/transfer ke baad ek transaction ki entry banti hai,
 *   isliye history apne aap ban jati hai.
 */
@Service
@Transactional
public class AccountServiceImpl implements AccountService {

    private final AccountRepository accountRepository;
    private final TransactionRepository transactionRepository;

    public AccountServiceImpl(AccountRepository accountRepository,
                              TransactionRepository transactionRepository) {
        this.accountRepository = accountRepository;
        this.transactionRepository = transactionRepository;
    }

    // ---------------- Create Account ----------------

    @Override
    public AccountResponse createAccount(CreateAccountRequest request) {
        if (accountRepository.existsByEmail(request.getEmail())) {
            throw new IllegalStateException("This email is already registered. Please use a different email.");
        }

        Account account = new Account();
        account.setAccountNumber(generateUniqueAccountNumber());
        account.setCustomerName(request.getCustomerName());
        account.setEmail(request.getEmail());
        account.setPhone(request.getPhone());
        account.setAccountType(request.getAccountType());
        account.setBalance(request.getInitialDeposit());

        Account saved = accountRepository.save(account);

        // Agar starting me paisa dala hai to uski bhi history entry bana do
        if (request.getInitialDeposit() != null && request.getInitialDeposit().compareTo(BigDecimal.ZERO) > 0) {
            saveTransaction(saved, TransactionType.DEPOSIT, request.getInitialDeposit(),
                    "Initial deposit", null);
        }

        return AccountMapper.toResponse(saved);
    }

    // ---------------- Read ----------------

    @Override
    @Transactional(readOnly = true)
    public List<AccountResponse> getAllAccounts() {
        return accountRepository.findAll().stream()
                .map(AccountMapper::toResponse)
                .toList();
    }

    @Override
    @Transactional(readOnly = true)
    public AccountResponse getAccountByAccountNumber(String accountNumber) {
        Account account = findAccountOrThrow(accountNumber);
        return AccountMapper.toResponse(account);
    }

    // ---------------- Deposit ----------------

    @Override
    public AccountResponse deposit(DepositRequest request) {
        validateAmount(request.getAmount());
        Account account = findAccountOrThrow(request.getAccountNumber());

        account.setBalance(account.getBalance().add(request.getAmount()));
        Account saved = accountRepository.save(account);

        String description = isBlank(request.getDescription()) ? "Deposit" : request.getDescription();
        saveTransaction(saved, TransactionType.DEPOSIT, request.getAmount(), description, null);

        return AccountMapper.toResponse(saved);
    }

    // ---------------- Withdraw ----------------

    @Override
    public AccountResponse withdraw(WithdrawRequest request) {
        validateAmount(request.getAmount());
        Account account = findAccountOrThrow(request.getAccountNumber());

        if (account.getBalance().compareTo(request.getAmount()) < 0) {
            throw new InsufficientBalanceException(
                    "Insufficient balance. Available balance is Rs." + account.getBalance());
        }

        account.setBalance(account.getBalance().subtract(request.getAmount()));
        Account saved = accountRepository.save(account);

        String description = isBlank(request.getDescription()) ? "Withdraw" : request.getDescription();
        saveTransaction(saved, TransactionType.WITHDRAW, request.getAmount(), description, null);

        return AccountMapper.toResponse(saved);
    }

    // ---------------- Transfer ----------------

    @Override
    public AccountResponse transfer(TransferRequest request) {
        validateAmount(request.getAmount());

        if (request.getFromAccountNumber().equalsIgnoreCase(request.getToAccountNumber())) {
            throw new InvalidAmountException("You cannot transfer money to the same account.");
        }

        Account fromAccount = findAccountOrThrow(request.getFromAccountNumber());
        Account toAccount = findAccountOrThrow(request.getToAccountNumber());

        if (fromAccount.getBalance().compareTo(request.getAmount()) < 0) {
            throw new InsufficientBalanceException(
                    "Insufficient balance. Available balance is Rs." + fromAccount.getBalance());
        }

        // Ek account se kaato, dusre me jodo - @Transactional hai isliye
        // beech me kuch fail hua to dono side rollback ho jayengi.
        fromAccount.setBalance(fromAccount.getBalance().subtract(request.getAmount()));
        toAccount.setBalance(toAccount.getBalance().add(request.getAmount()));

        Account savedFrom = accountRepository.save(fromAccount);
        Account savedTo = accountRepository.save(toAccount);

        String baseDescription = isBlank(request.getDescription()) ? "Transfer" : request.getDescription();
        saveTransaction(savedFrom, TransactionType.TRANSFER_OUT, request.getAmount(),
                baseDescription, savedTo.getAccountNumber());
        saveTransaction(savedTo, TransactionType.TRANSFER_IN, request.getAmount(),
                baseDescription, savedFrom.getAccountNumber());

        return AccountMapper.toResponse(savedFrom);
    }

    // ---------------- History ----------------

    @Override
    @Transactional(readOnly = true)
    public List<TransactionResponse> getTransactionHistory(String accountNumber) {
        // pehle check kar lo account hai bhi ya nahi
        findAccountOrThrow(accountNumber);

        return transactionRepository
                .findByAccountAccountNumberOrderByCreatedAtDesc(accountNumber)
                .stream()
                .map(TransactionMapper::toResponse)
                .toList();
    }

    // ---------------- Delete ----------------

    @Override
    public void deleteAccount(String accountNumber) {
        Account account = findAccountOrThrow(accountNumber);
        accountRepository.delete(account); // cascade se transactions bhi delete ho jayengi
    }

    // ---------------- Dashboard ----------------

    @Override
    @Transactional(readOnly = true)
    public DashboardStatsResponse getDashboardStats() {
        long totalCustomers = accountRepository.count();

        BigDecimal totalBalance = accountRepository.findAll().stream()
                .map(Account::getBalance)
                .reduce(BigDecimal.ZERO, BigDecimal::add);

        long totalTransactions = transactionRepository.count();

        BigDecimal totalDeposits = transactionRepository.sumAmountByType(TransactionType.DEPOSIT);
        if (totalDeposits == null) {
            totalDeposits = BigDecimal.ZERO;
        }

        return new DashboardStatsResponse(totalCustomers, totalBalance, totalTransactions, totalDeposits);
    }

    // ---------------- Helper methods ----------------

    private Account findAccountOrThrow(String accountNumber) {
        return accountRepository.findByAccountNumber(accountNumber)
                .orElseThrow(() -> new ResourceNotFoundException(
                        "Account not found with account number: " + accountNumber));
    }

    private void validateAmount(BigDecimal amount) {
        if (amount == null || amount.compareTo(BigDecimal.ZERO) <= 0) {
            throw new InvalidAmountException("Amount must be greater than 0.");
        }
    }

    private String generateUniqueAccountNumber() {
        String accountNumber;
        int attempts = 0;
        do {
            accountNumber = AccountNumberGenerator.generateAccountNumber();
            attempts++;
        } while (accountRepository.existsByAccountNumber(accountNumber) && attempts < 10);
        return accountNumber;
    }

    private void saveTransaction(Account account, TransactionType type, BigDecimal amount,
                                 String description, String relatedAccountNumber) {
        TransactionRecord record = new TransactionRecord();
        record.setAccount(account);
        record.setTransactionType(type);
        record.setAmount(amount);
        record.setBalanceAfter(account.getBalance()); // is waqt ka balance save kar diya
        record.setStatus(TransactionStatus.SUCCESS);
        record.setDescription(description);
        record.setRelatedAccountNumber(relatedAccountNumber);
        transactionRepository.save(record);
    }

    private boolean isBlank(String text) {
        return text == null || text.trim().isEmpty();
    }
}
