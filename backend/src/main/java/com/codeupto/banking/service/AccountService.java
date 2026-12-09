package com.codeupto.banking.service;

import com.codeupto.banking.dto.request.CreateAccountRequest;
import com.codeupto.banking.dto.request.DepositRequest;
import com.codeupto.banking.dto.request.TransferRequest;
import com.codeupto.banking.dto.request.WithdrawRequest;
import com.codeupto.banking.dto.response.AccountResponse;
import com.codeupto.banking.dto.response.DashboardStatsResponse;
import com.codeupto.banking.dto.response.TransactionResponse;

import java.util.List;

/**
 * Service interface = kaam ki list.
 * Asli kaam impl folder wali class karegi (ServiceImpl pattern).
 * Interview me isko "abstraction" bolke samjha sakte ho.
 */
public interface AccountService {

    AccountResponse createAccount(CreateAccountRequest request);

    List<AccountResponse> getAllAccounts();

    AccountResponse getAccountByAccountNumber(String accountNumber);

    AccountResponse deposit(DepositRequest request);

    AccountResponse withdraw(WithdrawRequest request);

    AccountResponse transfer(TransferRequest request);

    List<TransactionResponse> getTransactionHistory(String accountNumber);

    void deleteAccount(String accountNumber);

    DashboardStatsResponse getDashboardStats();
}
