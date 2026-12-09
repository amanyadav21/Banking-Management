-- Banking Management Database banane ke liye script
-- MySQL Workbench me is pure file ko run kar do, ya terminal me chalao.
-- NOTE: application.properties me update mode hai, to ye file chalaye bina bhi
-- backend pehle run par table khud bana dega. Ye file samjhane ke liye hai ki
-- interview me tum bata sako DB me kya-kya tables banengi.

CREATE DATABASE IF NOT EXISTS banking_db;
USE banking_db;

-- Table 0: users (register/login ke liye, password BCrypt hash me)
CREATE TABLE IF NOT EXISTS users (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    password_hash VARCHAR(100) NOT NULL,
    role VARCHAR(20) NOT NULL DEFAULT 'USER',
    created_at DATETIME
);

-- Table 1: accounts
CREATE TABLE IF NOT EXISTS accounts (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    account_number VARCHAR(20) UNIQUE NOT NULL,
    customer_name VARCHAR(100) NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    phone VARCHAR(10) NOT NULL,
    account_type VARCHAR(20) NOT NULL,        -- SAVING / CURRENT
    balance DECIMAL(19,2) NOT NULL DEFAULT 0,
    created_at DATETIME
);

-- Table 2: transactions (ek account ki bahut saari transactions = OneToMany)
CREATE TABLE IF NOT EXISTS transactions (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    account_id BIGINT NOT NULL,
    transaction_type VARCHAR(20) NOT NULL,    -- DEPOSIT / WITHDRAW / TRANSFER_IN / TRANSFER_OUT
    amount DECIMAL(19,2) NOT NULL,
    balance_after DECIMAL(19,2) NOT NULL,
    status VARCHAR(20) NOT NULL,              -- SUCCESS / FAILED
    description VARCHAR(255),
    related_account_number VARCHAR(20),
    created_at DATETIME,
    FOREIGN KEY (account_id) REFERENCES accounts(id) ON DELETE CASCADE
);
