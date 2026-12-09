# Interview Notes — Kal ke liye (isko raat ko 1 baar padh lena)

Folder: `Desktop\Banking Management\INTERVIEW-NOTES.md`

**Live demo:** https://koshabank.vercel.app/ &nbsp;|&nbsp; **API:** https://koshabank.up.railway.app/api

Demo login: `demo@banking.local` / `Demo@12345`

---

## 1. Project 2 minute me kaise samjhana hai (angrezi me bolna)

> "Sir, this is Kosha Bank, a Banking Management System. The frontend is built in ReactJS and deployed on Vercel. The backend is built in Spring Boot REST API and deployed on Railway, with MySQL database also on Railway as a separate service. I followed a layered architecture — Controller, Service, and Repository layers. Users can create accounts, deposit and withdraw money, transfer funds between accounts, and view transaction history. For transfer I used `@Transactional`, so money movement is all-or-nothing."

Iske baad demo dikhao — neeche step 7 me order diya hai.

---

## 2. Folder structure — har folder 1 line me

Backend (`com.codeupto.banking`) me:

| Folder | Kaam |
|---|---|
| `controller` | API endpoints. Sirf request lena aur response dena. |
| `service` + `service/impl` | Asli logic (deposit, withdraw, transfer, balance check). Interface + Impl pattern. |
| `repository` | Database se baat. Spring Data JPA ke ready-made method (save, findAll) + apne custom query method. |
| `entity` | Database ki table wali class (Account, TransactionRecord). |
| `enums` | Fix values: AccountType (SAVING/CURRENT), TransactionType, TransactionStatus. |
| `dto/request` | React se aane wala data + validation (@NotBlank, @Email, @Pattern). |
| `dto/response` | React ko jane wala data. Entity seedha bahar nahi bhejte. |
| `mapper` | Entity ko response DTO me badalna. |
| `exception` | GlobalExceptionHandler — saari galti ek jagah se saaf message me. |
| `config` | WebConfig — CORS (React ko backend call karne ki permission). |
| `security` | SecurityConfig + JwtService + JwtAuthenticationFilter — register/login pe JWT token milta hai, bina token banking API band (401). |
| `util` | AccountNumberGenerator — naya account number banata hai. |

Frontend (`src`) me:
- `services/api.js` — saari API calls ek hi jagah, backend ka address yaha se aata hai.
- `pages/` — Dashboard, CreateAccount, AllAccounts, AccountDetails, MoneyAction.
- `components/Sidebar.jsx` — left side menu.

---

## 3. Database — 2 table bas

- **accounts**: id, account_number (ACC...), customer_name, email, phone, account_type, balance, created_at
- **transactions**: id, account_id (accounts se judi hui), transaction_type, amount, balance_after, status, description, related_account_number, created_at

Bolo: "Ek account ki bahut saari transactions hoti hain, isliye OneToMany relation hai. Account delete hoga to uski history bhi saath delete ho jayegi (cascade)."

---

## 4. API list (yaad kar lena)

- `POST /api/accounts` — account banao
- `GET /api/accounts` — saare accounts
- `GET /api/accounts/{accountNumber}` — ek account ki details/balance
- `DELETE /api/accounts/{accountNumber}` — delete
- `POST /api/accounts/deposit` — paise jama karo
- `POST /api/accounts/withdraw` — paise nikalo
- `POST /api/accounts/transfer` — ek se dusre me bhejo
- `GET /api/accounts/{accountNumber}/transactions` — history
- `GET /api/dashboard/stats` — dashboard ke hisab

---

## 5. Deploy wala jawab

> "Sir, frontend ReactJS me hai — Vercel par deploy hai kyunki React ke liye Vercel best hai. Backend Spring Boot me hai — Railway par deploy hai. Database MySQL hai, wo bhi Railway par hi alag service ke roop me. Backend aur database environment variables se connected hain, isliye laptop wala code bina change kiye cloud par chalta hai. Port bhi environment variable se aata hai — laptop par 8081, Railway par jo PORT milega wahi."

Agar deploy live nahi hai to jhooth mat bolna, bolo: "Sir deploy steps ready hain, README me documented hai, laptop par pehle demo dikha raha hoon."

---

## 6. Common sawal aur seedha jawab

**DTO kyun use kiya?**
Entity database ki andar wali cheez hai. API se response DTO bhejne se data control me rehta hai aur database change ho to bhi API nahi toot-ti.

**Transfer me @Transactional kyun?**
Ek account se paisa katna aur dusre me jama hona — dono ek saath hona chahiye. Beech me kuch fail hua to pura kaam rollback, paisa hawa me nahi jayega.

**Paise ke liye BigDecimal kyun, double kyun nahi?**
Double me 0.1 + 0.2 jaisi rounding galti aati hai. Bank ke hisab me BigDecimal exact hota hai.

**CORS kya hai?**
React port 5173 par aur backend 8081 par — alag port hone se browser backend ko request rok deta hai. WebConfig me humne React ki website ko allowed origins me dala hai.

**Galtiyon ko kaise handle kiya?**
GlobalExceptionHandler ek hi jagah saari exception pakadta hai — account nahi mila to 404, balance kam hai to 400, duplicate email to 409. React ko har baar saaf message milta hai.

**JPA/Hibernate kya karta hai is project me?**
Table banane se lekar query tak ka kaam. `application.properties` me `ddl-auto=update` hai, to table khud ban jati hai. Repository me `findByAccountNumber` likhte hi Spring uske peeche SQL bana deta hai.

**Validation kahan hai?**
Backend me DTO par (@NotBlank, @Email, phone par 10-digit @Pattern). Galat data andar ghus hi nahi sakta. Frontend me bhi basic required check hai.

**Login/security kaise hai? (JWT)**
Register (`POST /api/auth/register`) pe user `users` table me banta hai, password plain nahi — BCrypt hash save hota hai. Login (`POST /api/auth/login`) pe sahi email+password ho to JWT token milta hai (24 ghante valid). Frontend token ko localStorage me rakhta hai aur har request me `Authorization: Bearer <token>` bhejta hai. Backend ka JwtAuthenticationFilter har request pe token verify karta hai — bina token ya galat token pe banking API 401 deti hai. Sirf `/api/auth/**` aur `/api/health` public hain. Secret key Railway pe `JWT_SECRET` env variable me hai, code me hardcode nahi.

Demo login: email `demo@banking.local`, password `Demo@12345` (live site pe pehle se bana hai), ya Register page se naya bana lo.

**H2 dev profile kya hai?**
Asli database MySQL hai, uski setting application.properties me hai. `dev` profile sirf quick demo ke liye hai jisme database memory me banta hai — MySQL install na ho tab bhi demo chal jaye. Code dono jagah same chalta hai.

**React me API call kaise hoti hai?**
`services/api.js` me axios ki ek file hai. Har page wahi functions use karta hai. Backend ka address code me hardcode nahi hai — `.env` file ke `VITE_API_URL` se aata hai, isliye deploy par sirf wahi badalna padta hai.

**Dashboard par hisab kahan se aata hai?**
`GET /api/dashboard/stats` backend se total customers, total balance, total transactions bhejta hai. Page khulte hi useEffect se call hoti hai.

**Port 8081 kyun rakha, 8080 kyun nahi?**
Mere laptop par 8080 pehle se ek Tomcat service use karti hai, isliye local default 8081 rakha. Code PORT environment variable padhta hai, isliye production me koi change nahi chahiye.

---

## 7. Demo ka order (interview me bilkul is order me dikhana)

0. **Register/Login** — pehle bina login ke Dashboard khol ke dikhao, wo seedha Login page pe bhej dega. Phir `demo@banking.local` / `Demo@12345` se login karo (ya Register se naya banao). Sidebar me apna naam/email aur Logout dikhega.
1. **Dashboard** kholo — total customers aur balance dikhao.
2. **Create Account** — naam, email, phone (10 digit), SAVING, initial deposit 5000. Account number note karo.
3. Dusra account banao (dusra email, 1000 deposit).
4. **Deposit/Withdraw/Transfer** page — pehle account me 500 deposit karo.
5. **Transfer** tab — pehle account se dusre ko 1000 bhejo.
6. **Account Details** — dono accounts ki history dikhao, TRANSFER_OUT aur TRANSFER_IN entry ke saath balance.
7. Ek galat withdraw karke dikhao (balance se zyada) — "Insufficient Balance" error dikhao. Ye wala point zaroor dikhana.

---

## 8. Future me kya add karoge (jab poochhe tab bolna)

- Bank accounts ko logged-in user se link karke ownership check (abhi koi bhi logged-in user kisi account ki details dekh sakta hai)
- Refresh token aur password reset flow
- Accounts list me pagination
- Loan module (apply, approve, EMI)
- JUnit + Mockito se unit testing
- Docker container me backend

---

## 9. Subah ki checklist

- [ ] `Banking Management` folder me **`RUN-PROJECT.bat`** pe double-click karo
- [ ] 2 black window khulengi — band mat karna
- [ ] Browser me **http://localhost:5173** kholo
- [ ] Page na khule to 10 second ruk ke Reload karo (pehle backend ko start hone me time lagta hai)
- [ ] Demo se pehle 1 account bana ke khud test kar lena
