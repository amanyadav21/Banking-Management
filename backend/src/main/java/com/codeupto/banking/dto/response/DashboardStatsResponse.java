package com.codeupto.banking.dto.response;

import java.math.BigDecimal;

/** Dashboard par upar wale 4 hisab (cards) isi se aayenge. */
public class DashboardStatsResponse {

    private long totalCustomers;
    private BigDecimal totalBalance;
    private long totalTransactions;
    private BigDecimal totalDeposits;

    public DashboardStatsResponse() {
    }

    public DashboardStatsResponse(long totalCustomers, BigDecimal totalBalance,
                                  long totalTransactions, BigDecimal totalDeposits) {
        this.totalCustomers = totalCustomers;
        this.totalBalance = totalBalance;
        this.totalTransactions = totalTransactions;
        this.totalDeposits = totalDeposits;
    }

    public long getTotalCustomers() {
        return totalCustomers;
    }

    public void setTotalCustomers(long totalCustomers) {
        this.totalCustomers = totalCustomers;
    }

    public BigDecimal getTotalBalance() {
        return totalBalance;
    }

    public void setTotalBalance(BigDecimal totalBalance) {
        this.totalBalance = totalBalance;
    }

    public long getTotalTransactions() {
        return totalTransactions;
    }

    public void setTotalTransactions(long totalTransactions) {
        this.totalTransactions = totalTransactions;
    }

    public BigDecimal getTotalDeposits() {
        return totalDeposits;
    }

    public void setTotalDeposits(BigDecimal totalDeposits) {
        this.totalDeposits = totalDeposits;
    }
}
