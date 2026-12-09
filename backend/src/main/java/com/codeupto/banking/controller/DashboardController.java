package com.codeupto.banking.controller;

import com.codeupto.banking.dto.response.DashboardStatsResponse;
import com.codeupto.banking.service.AccountService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

/** Dashboard ke upar wale hisab (total customers, total balance...) ke liye kaapi. */
@RestController
@RequestMapping("/api/dashboard")
public class DashboardController {

    private final AccountService accountService;

    public DashboardController(AccountService accountService) {
        this.accountService = accountService;
    }

    @GetMapping("/stats")
    public ResponseEntity<DashboardStatsResponse> getStats() {
        return ResponseEntity.ok(accountService.getDashboardStats());
    }
}
