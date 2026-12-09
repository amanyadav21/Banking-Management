# Kosha Bank - Banking Management System

**Kosha Bank** is a full-stack banking project: **ReactJS (frontend) + Spring Boot (backend) + MySQL (database)**

**Live demo:** https://koshabank.vercel.app/ &nbsp;|&nbsp; **API:** https://koshabank.up.railway.app/api

Demo login: `demo@banking.local` / `Demo@12345`

Deploy plan (fix):
- **Frontend (ReactJS) → Vercel**
- **Backend (Spring Boot) → Railway**
- **Database (MySQL) → Railway** (backend ke saath hi, alag service me)

---

## 1. Folder Structure

```
Banking Management/
├── backend/                 <-- Spring Boot project
│   ├── pom.xml
│   ├── database.sql         <-- sirf samjhane ke liye SQL file
│   └── src/main/java/com/codeupto/banking/
│       ├── BankingApplication.java
│       ├── config/          <-- WebConfig (CORS)
│       ├── security/        <-- SecurityConfig (demo mode: sab API open, JWT aage)
│       ├── controller/      <-- AccountController, DashboardController
│       ├── service/
│       │   └── impl/        <-- AccountServiceImpl (saara logic yaha)
│       ├── repository/      <-- AccountRepository, TransactionRepository
│       ├── entity/          <-- Account, TransactionRecord
│       ├── enums/           <-- AccountType, TransactionType, TransactionStatus
│       ├── dto/
│       │   ├── request/     <-- Create/Deposit/Withdraw/Transfer request
│       │   └── response/    <-- Account/Transaction/Dashboard response
│       ├── mapper/          <-- Entity ko DTO me badalna
│       ├── exception/       <-- GlobalExceptionHandler + custom exceptions
│       └── util/            <-- AccountNumberGenerator
│
└── frontend/                <-- ReactJS (Vite) project
    ├── package.json
    ├── vite.config.js
    ├── .env.example
    └── src/
        ├── main.jsx
        ├── App.jsx
        ├── index.css
        ├── services/api.js  <-- saari API calls ek jagah
        ├── components/Sidebar.jsx
        └── pages/
            ├── Dashboard.jsx
            ├── CreateAccount.jsx
            ├── AllAccounts.jsx
            ├── AccountDetails.jsx
            └── MoneyAction.jsx (Deposit/Withdraw/Transfer)
```

---

## 2. Features (medium size - na zyada bada, na chhota)

1. **Create Account** - account number system khud banata hai, email duplicate check hota hai
2. **Balance Check** - account details page
3. **Deposit** - paise jama karo
4. **Withdraw** - paise nikalo, balance se zyada manga to error "Insufficient Balance"
5. **Transfer** - ek account se dusre me, dono ki history me entry banti hai
6. **Transaction History** - har entry ke saath us time ka balance
7. **All Accounts list** + search + delete
8. **Dashboard stats** - total customers, total balance, total transactions

### Database me 2 table

| Table | Kaam |
|---|---|
| `accounts` | customer name, account number, email, phone, type, balance |
| `transactions` | deposit/withdraw/transfer ki history, account_id se accounts se judi hai (OneToMany) |

---

## 3. Laptop par chalana (pehle backend, phir frontend)

### Step A: Backend chalao

**Tareeka 1 - Asli MySQL ke saath (XAMPP ya MySQL Workbench):**
1. MySQL start karo (XAMPP on hai to MySQL start karo). Database `banking_db` khud ban jayega, banane ki tension mat lo.
2. Agar tumhare MySQL ka password `root` nahi hai, to `backend/src/main/resources/application.properties` me username/password badal lo, YA neeche wala env set karo.
3. Terminal me backend folder me jao aur chalao:
   ```
   cd backend
   mvn spring-boot:run
   ```
   Backend `http://localhost:8081` par chalega.
   (8081 isliye rakha hai kyunki is laptop par 8080 pehle se ek Tomcat service use karti hai. Code PORT environment variable padhta hai, isliye Railway par wahi port chalega jo Railway dega — code badalne ki zaroorat nahi.)

**Tareeka 2 - Demo shortcut (jab MySQL install na ho):**
```
cd backend
mvn spring-boot:run -Dspring-boot.run.profiles=dev
```
Ye H2 memory database use karta hai. Demo dikhane ke liye kaafi hai. Interview me bolna: "Sir, asli setup MySQL ke saath hai, ye dev profile sirf quick demo ke liye hai."

### Step B: Frontend chalao

Naya terminal kholo:
```
cd frontend
copy .env.example .env
npm install
npm run dev
```
Browser me kholo: **http://localhost:5173**

> Pehli baar `npm install` me 1-2 minute lagega, normal baat hai.

---

## 4. API List (interview me ye table dikha dena)

| Method | API | Kaam |
|---|---|---|
| POST | `/api/accounts` | Naya account banao |
| GET | `/api/accounts` | Saare accounts |
| GET | `/api/accounts/{accountNumber}` | Ek account ki details/balance |
| DELETE | `/api/accounts/{accountNumber}` | Account delete |
| POST | `/api/accounts/deposit` | Paise jama karo |
| POST | `/api/accounts/withdraw` | Paise nikalo |
| POST | `/api/accounts/transfer` | Ek account se dusre me bhejo |
| GET | `/api/accounts/{accountNumber}/transactions` | Transaction history |
| GET | `/api/dashboard/stats` | Dashboard ke hisab |

---

## 5. Deploy karna (interview ke baad / demo link ke liye)

### Backend + Database → Railway (dono ek saath possible hai)

**Taiyari ho chuki hai (2026-12-09):**
- Railway CLI laptop pe install hai (`railway --version` se check karo).
- `backend/Procfile` aur `backend/railway.toml` laga diye hain — jar build karke test bhi kiya, naam sahi hai: `banking-management-0.0.1-SNAPSHOT.jar`.
- Pura project Git me commit hai (54 files). `node_modules`, `target`, `.env` ignore hain, GitHub pe push karne se pehle ek baar `git status` dekh lena.
- Bas ek cheez baki hai: `railway login` (browser me apne account se authorize karna). Uske baad CLI se MySQL service + backend deploy ho jayega.
- Frontend ka Vercel link milte hi Railway backend me `FRONTEND_URL` variable me wo link daalna hai (CORS ke liye).

1. [railway.com](https://railway.com) par account banao (GitHub se login easy hai).
2. **New Project → Add MySQL database** (pehle database service banao).
3. Phir **New Service → Deploy from GitHub repo** → apna repo select karo → root directory me `backend` folder select karo. Railway `pom.xml` dekh ke khud build kar lega.
4. Backend service ki **Variables** me ye values set karo (MySQL service ko reference karke):
   - `DB_HOST` = `${{MySQL.MYSQLHOST}}`
   - `DB_PORT` = `${{MySQL.MYSQLPORT}}`
   - `DB_NAME` = `${{MySQL.MYSQLDATABASE}}`
   - `DB_USERNAME` = `${{MySQL.MYSQLUSER}}`
   - `DB_PASSWORD` = `${{MySQL.MYSQLPASSWORD}}`
   - `FRONTEND_URL` = tumhara Vercel link (jaise `https://koshabank.vercel.app`) — pehle frontend deploy karke link le lena, ya pehle `*`... nahi, sahi link hi daalna, CORS isi se khulta hai. Ek se zyada link ho to comma se alag karo (code `split(",")` karta hai).
   - `PORT` Railway khud de deta hai, set karne ki zaroorat nahi (code me `${PORT:8081}` hai — laptop par 8081, Railway par jo PORT milega wahi chalega).
5. Railway backend ko ek public domain dega, jaise `https://koshabank.up.railway.app`. Ye `/api` ke saath tumhara API address hai.

Note: Railway demo ke liye free credit deta hai. Interview/demo ke liye kaafi hai.

### Frontend → Vercel

1. [vercel.com](https://vercel.com) par account banao.
2. **Add New Project** → GitHub repo select karo → Root Directory me `frontend` folder select karo.
3. Environment Variable me set karo:
   - `VITE_API_URL` = `https://tumhara-railway-backend-link/api`
4. Deploy. Tumhara link milega: `https://koshabank.vercel.app`
5. Ab wapas Railway me `FRONTEND_URL` me ye Vercel link set kar do (1 aur 4 ka order ulta ho jaye to pehle placeholder link, phir sahi wala daal dena).

---

## 6. Interview demo script (2 minute)

1. **Dashboard** kholo — total customers/balance dikhao.
2. **Create Account** — naam, email, phone, SAVING, 5000 initial deposit → account number note karo.
3. Dusra account banao (dusra email) — transfer dikhane ke liye.
4. **Deposit/Withdraw/Transfer** page — pehle account se dusre ko 1000 transfer karo.
5. **Account Details** — dono accounts ki history dikhao: TRANSFER_OUT aur TRANSFER_IN entry ke saath balance.
6. Ek galat withdraw karke dikhao (balance se zyada) — "Insufficient Balance" error dikhao. Ye point interviewer ko bahut pasand aata hai.

### Bolne ke liye ready lines

> "Sir, frontend ReactJS me hai, Vercel par deployed hai. Backend Spring Boot me hai, Railway par deployed hai, aur MySQL database bhi Railway par hi hai, alag service me. Backend aur database environment variables se connected hain."
>
> "Controller sirf request leta hai, saara logic Service layer me hai, database ka kaam Repository ka hai. Transfer me `@Transactional` use kiya hai, taaki ek side paisa kate aur dusri side na jaye to pura rollback ho jaye."
>
> "Abhi security demo mode me hai, production me isi SecurityConfig me JWT token lagayenge."

---

## 7. Yaad rakhne wali baatein (interview questions)

- **DTO kyun use kiya?** Database ki entity seedha bahar nahi bhejte, response DTO se data control me rehta hai.
- **BigDecimal kyun, double kyun nahi?** Paise ke hisab me double se rounding galti aati hai, BigDecimal exact hota hai.
- **Enum kyun?** Account type aur transaction type fix values hain (SAVING/CURRENT, DEPOSIT/WITHDRAW), isliye enum safe hai.
- **Validation kaha hai?** Request DTO par `@NotBlank`, `@Email`, `@Pattern` — galat data andar ghus hi nahi sakta.
- **Error handling?** `GlobalExceptionHandler` ek jagah saari galtiyon ko saaf message me badal deta hai.
