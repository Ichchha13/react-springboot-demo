# React + Spring Boot Integration Demo

Full-stack demo covering:  
- **(a)** React component calling a public GET API → displaying in a table  
- **(b)** Form submission (POST) with error/success messages via response codes  
- **(c)** CORS configuration, JWT authentication, protected API calls, login redirect on 401  

---

## Prerequisites

- **Java 17+** (for Spring Boot backend)
- **Maven 3.8+** (or use the included `mvnw` wrapper)
- **Node.js 18+** and **npm 9+** (for React frontend)

---

## Project Structure

```
react-springboot-demo/
├── backend/                          ← Spring Boot (port 8080)
│   ├── pom.xml
│   └── src/main/java/com/demo/
│       ├── Application.java          ← Entry point
│       ├── config/
│       │   ├── CorsConfig.java       ← (c) Global CORS configuration
│       │   ├── SecurityConfig.java   ← (c) JWT security filter chain
│       │   └── GlobalExceptionHandler.java
│       ├── controller/
│       │   ├── ProductController.java ← (a) GET + (b) POST endpoints
│       │   ├── AuthController.java    ← (c) Login → JWT token
│       │   └── AdminController.java   ← (c) Protected endpoint
│       ├── dto/
│       │   ├── ApiResponse.java       ← Standard response wrapper
│       │   └── LoginRequest.java
│       ├── model/
│       │   └── Product.java
│       └── security/
│           ├── JwtUtil.java           ← (c) JWT generate/validate
│           └── JwtAuthFilter.java     ← (c) Extract token from header
│
├── frontend/                          ← React (port 3000)
│   ├── package.json
│   ├── public/index.html
│   └── src/
│       ├── App.js                     ← Routes + ProtectedRoute guard
│       ├── App.css
│       ├── index.js
│       ├── services/
│       │   ├── api.js                 ← (c) Axios instance + JWT interceptors
│       │   ├── authService.js         ← (c) Login/logout/token helpers
│       │   ├── productService.js      ← (a)(b) GET + POST calls
│       │   └── adminService.js        ← (c) Protected API calls
│       ├── components/
│       │   ├── ProductTable.jsx       ← (a) GET → table display
│       │   └── ProductForm.jsx        ← (b) POST → error/success handling
│       └── pages/
│           ├── HomePage.jsx           ← Combines table + form
│           ├── LoginPage.jsx          ← (c) JWT login
│           └── DashboardPage.jsx      ← (c) Protected dashboard
│
└── README.md
```

---

## Quick Start

### 1. Start the Backend (Spring Boot)

```bash
cd backend
mvn spring-boot:run
```

The backend starts on **http://localhost:8080**.

### 2. Start the Frontend (React)

```bash
cd frontend
npm install
npm start
```

The frontend starts on **http://localhost:3000**.

---

## API Endpoints

| Method | Endpoint              | Auth     | Description                  |
|--------|-----------------------|----------|------------------------------|
| GET    | /api/products         | Public   | (a) List all products        |
| POST   | /api/products         | Public   | (b) Create a product         |
| POST   | /api/auth/login       | Public   | (c) Login → returns JWT      |
| GET    | /api/admin/dashboard  | JWT      | (c) Protected dashboard data |

---

## Testing the Flow

### (a) Public GET → Table
1. Open http://localhost:3000
2. The product table loads automatically from GET /api/products
3. Click "Refresh" to re-fetch

### (b) Form Submission + Error Handling
1. Submit with **empty name** → see 400 error: "Product name is required"
2. Submit with **price = 0** → see 400 error: "Price must be greater than zero"
3. Submit with **valid data** → see 201 success: "Product created successfully"

### (c) JWT Authentication
1. Click **"Login (JWT)"** in the navbar
2. Enter credentials: `admin` / `password123`
3. On success, you're redirected to `/dashboard`
4. The dashboard fetches data with `Authorization: Bearer <token>` header
5. Click **"Logout"** → token is cleared → redirected to login
6. Try accessing `/dashboard` directly → redirected to `/login` (ProtectedRoute)

---

## Key Concepts Demonstrated

### CORS (Cross-Origin Resource Sharing)
- **Global config**: `CorsConfig.java` → applies to all `/api/**` routes
- **Per-controller**: `@CrossOrigin` annotation on `ProductController`
- Allows React (port 3000) to call Spring Boot (port 8080)

### Axios Interceptors (JWT)
- **Request interceptor**: Attaches `Authorization: Bearer <token>` automatically
- **Response interceptor**: Catches 401 → clears token → redirects to `/login`
- See `frontend/src/services/api.js`

### Error Handling Pattern
- Backend returns consistent `ApiResponse<T>` shape: `{ success, message, status, data }`
- Frontend switches on HTTP status codes (400, 401, 500)
- Both Axios and Fetch examples are included in the service files

---

## Demo Credentials

| Username | Password      |
|----------|---------------|
| admin    | password123   |

In production, replace with `UserDetailsService` + `BCryptPasswordEncoder`.
