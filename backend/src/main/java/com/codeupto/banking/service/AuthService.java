package com.codeupto.banking.service;

import com.codeupto.banking.dto.request.LoginRequest;
import com.codeupto.banking.dto.request.RegisterRequest;
import com.codeupto.banking.dto.response.AuthResponse;

/** Register/Login ka kaam isi interface me define hai. */
public interface AuthService {

    AuthResponse register(RegisterRequest request);

    AuthResponse login(LoginRequest request);
}
