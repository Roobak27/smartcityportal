# 🏙️ Smart City Portal

A full-stack web application for managing city services, complaints, bill payments, and citizen engagement.

---

## 📁 Folder Structure

```
fullstack_project/
├── backend/                          # Spring Boot application
│   └── src/main/java/com/smartcity/
│       ├── config/                   # SecurityConfig, WebConfig
│       ├── controller/               # REST controllers (AuthController, ComplaintController, etc.)
│       ├── dto/                      # Data Transfer Objects (request/response shapes)
│       ├── exception/                # Custom exceptions + GlobalExceptionHandler
│       ├── model/                    # JPA entities (User, Complaint, Payment, etc.)
│       ├── repository/               # Spring Data JPA repositories
│       ├── security/                 # JWT filter, JwtUtil, UserDetailsServiceImpl
│       ├── service/                  # Business logic layer
│       └── util/                     # FileStorageUtil
│
├── frontend/                         # React SPA
│   └── src/
│       ├── api/                      # axios.js (interceptors), endpoints.js (all API calls)
│       ├── components/               # Layout, Sidebar, VoiceRecorder, PrivateRoute
│       ├── context/                  # AuthContext (JWT + user state)
│       └── pages/
│           ├── Login.js / Register.js
│           ├── Dashboard.js / Complaints.js / Payments.js
│           ├── Services.js / Announcements.js / Feedback.js
│           └── admin/                # AdminDashboard, AdminComplaints, AdminUsers, etc.
│
├── database/
│   └── schema.sql                    # Full PostgreSQL schema + seed data + sample queries
│
└── .github/workflows/
    └── ci-cd.yml                     # GitHub Actions CI/CD pipeline
```

---

## 🗄️ Database Schema

| Table          | Key Columns                                                    |
|----------------|----------------------------------------------------------------|
| users          | id, name, email, password, role, active, created_at           |
| complaints     | id, title, description, category, status, image_url, audio_url, user_id |
| payments       | id, bill_type, amount, status, transaction_id, user_id        |
| city_services  | id, name, category, phone, address, available                 |
| announcements  | id, title, content, admin_id, created_at                      |
| feedback       | id, message, rating (1-5), user_id, created_at               |

**Relationships:**
- `complaints.user_id` → `users.id`
- `payments.user_id` → `users.id`
- `announcements.admin_id` → `users.id`
- `feedback.user_id` → `users.id`

---

## 🔌 API Endpoints

### Auth (`/api/v1/auth`)
| Method | Endpoint    | Description       | Auth |
|--------|-------------|-------------------|------|
| POST   | /register   | Register user     | No   |
| POST   | /login      | Login, get JWT    | No   |

### Complaints (`/api/v1/complaints`)
| Method | Endpoint    | Description              | Auth  |
|--------|-------------|--------------------------|-------|
| POST   | /           | Create complaint (multipart) | User |
| GET    | /my         | Get my complaints        | User  |
| GET    | /{id}       | Get complaint by ID      | User  |
| DELETE | /{id}       | Delete complaint         | User  |

### Payments (`/api/v1/payments`)
| Method | Endpoint | Description       | Auth |
|--------|----------|-------------------|------|
| POST   | /        | Pay a bill        | User |
| GET    | /my      | My payment history| User |

### Announcements (`/api/v1/announcements`)
| Method | Endpoint | Description         | Auth   |
|--------|----------|---------------------|--------|
| GET    | /        | Get all announcements | Public |

### Services (`/api/v1/services`)
| Method | Endpoint           | Description          | Auth   |
|--------|--------------------|----------------------|--------|
| GET    | /                  | Get all services     | Public |
| GET    | /?category=HOSPITAL| Filter by category   | Public |

### Feedback (`/api/v1/feedback`)
| Method | Endpoint | Description        | Auth |
|--------|----------|--------------------|------|
| POST   | /        | Submit feedback    | User |
| GET    | /        | Get all feedback   | User |
| GET    | /rating  | Average rating     | User |

### Admin (`/api/v1/admin`) — ROLE_ADMIN only
| Method | Endpoint                    | Description              |
|--------|-----------------------------|--------------------------|
| GET    | /stats                      | Dashboard stats          |
| GET    | /complaints                 | All complaints           |
| PATCH  | /complaints/{id}/status     | Update complaint status  |
| GET    | /users                      | All users                |
| PATCH  | /users/{id}/toggle          | Activate/deactivate user |
| POST   | /announcements              | Create announcement      |
| DELETE | /announcements/{id}         | Delete announcement      |
| GET    | /payments                   | All payments             |
| POST   | /services                   | Add city service         |
| DELETE | /services/{id}              | Delete city service      |

---

## 🚀 Step-by-Step Run Instructions

### Prerequisites
- Java 17+
- Maven 3.8+
- PostgreSQL 14+
- Node.js 18+ & npm

### 1. Database Setup
```sql
-- In psql or pgAdmin:
CREATE DATABASE smartcity_db;
-- Then run:
psql -U postgres -d smartcity_db -f database/schema.sql
```

### 2. Backend Setup
```bash
cd backend

# Edit src/main/resources/application.yml
# Set your PostgreSQL password:
#   spring.datasource.password: YOUR_PASSWORD

mvn clean install
mvn spring-boot:run
# Backend runs on http://localhost:8080
```

### 3. Frontend Setup
```bash
cd frontend
npm install
npm start
# Frontend runs on http://localhost:3000
```

### 4. Login Credentials (from seed data)
| Role  | Email                  | Password  |
|-------|------------------------|-----------|
| Admin | admin@smartcity.com    | admin123  |
| User  | john@example.com       | user123   |

---

## 🔐 Security Architecture

- **JWT (HS256)**: Stateless authentication, 24-hour expiry
- **BCrypt**: Password hashing (strength 10)
- **Role-based access**: `ROLE_USER` and `ROLE_ADMIN` enforced at controller level via `@PreAuthorize`
- **CORS**: Configured to allow only `http://localhost:3000`
- **Input validation**: `@Valid` + Bean Validation on all request DTOs
- **Global exception handler**: Consistent error responses, no stack traces exposed

---

## 🏗️ Architecture & Design Principles

### Layered Architecture
```
Controller → Service → Repository → Database
     ↕           ↕
    DTO        Model (Entity)
```

### SOLID Principles Applied
- **S** – Each class has one responsibility (e.g., `FileStorageUtil` only handles files)
- **O** – Services are open for extension (new bill types, complaint categories via enums)
- **L** – DTOs and entities are substitutable in their hierarchies
- **I** – Repositories have focused interfaces per entity
- **D** – Services depend on repository interfaces, not implementations

---

## 🔧 Microservices Split (Future)

| Service          | Responsibilities                        | Port  |
|------------------|-----------------------------------------|-------|
| User Service     | Auth, registration, user management     | 8081  |
| Complaint Service| Complaints, file uploads, status updates| 8082  |
| Payment Service  | Bill payments, transaction history      | 8083  |
| Notification Service | Announcements, push notifications  | 8084  |

**Communication**: REST over HTTP with service discovery (Eureka) or API Gateway (Spring Cloud Gateway).

**Data**: Each microservice owns its own PostgreSQL schema/database (Database-per-Service pattern).

---

## ☁️ AWS Deployment

### EC2 Deployment Steps
```bash
# 1. Launch EC2 (Ubuntu 22.04, t2.micro for dev)
# 2. Install dependencies
sudo apt update && sudo apt install -y openjdk-17-jdk nginx postgresql

# 3. Configure PostgreSQL
sudo -u postgres psql -c "CREATE DATABASE smartcity_db;"
sudo -u postgres psql -d smartcity_db -f schema.sql

# 4. Deploy backend as systemd service
sudo nano /etc/systemd/system/smartcity-backend.service
# [Service] ExecStart=java -jar /opt/smartcity/app.jar
sudo systemctl enable smartcity-backend && sudo systemctl start smartcity-backend

# 5. Deploy frontend with Nginx
sudo cp -r frontend/build/* /var/www/html/
# Configure nginx to proxy /api to localhost:8080

# 6. Health check
curl http://localhost:8080/actuator/health
```

### Nginx Config (proxy API + serve React)
```nginx
server {
    listen 80;
    root /var/www/html;
    index index.html;

    location /api {
        proxy_pass http://localhost:8080;
        proxy_set_header Host $host;
    }

    location / {
        try_files $uri /index.html;
    }
}
```

---

## 🎓 Viva Questions & Answers

**Q: What is JWT and how does it work here?**
A: JWT (JSON Web Token) is a stateless authentication mechanism. On login, the server signs a token with a secret key containing the user's email. The client sends this token in every request header (`Authorization: Bearer <token>`). The `JwtAuthFilter` validates it on each request without hitting the database.

**Q: What is the difference between authentication and authorization?**
A: Authentication verifies *who you are* (login with email/password). Authorization verifies *what you can do* (ROLE_ADMIN can access `/api/v1/admin/**`, ROLE_USER cannot).

**Q: How does voice complaint work?**
A: The browser's `MediaRecorder` API captures audio from the microphone. The recorded audio blob is sent as a `multipart/form-data` file to the backend. `FileStorageUtil` saves it to disk and returns a URL stored in the `audio_url` column. Admins can play it back via the `<audio>` HTML element.

**Q: Why use Spring Data JPA instead of plain JDBC?**
A: JPA abstracts SQL, provides ORM mapping, handles relationships, and reduces boilerplate. Methods like `findByEmail()` are auto-implemented by Spring Data without writing SQL.

**Q: What is CORS and why is it configured?**
A: Cross-Origin Resource Sharing. The browser blocks requests from `localhost:3000` (React) to `localhost:8080` (Spring) by default. We configure Spring Security to allow this specific origin.

**Q: How would you scale this to microservices?**
A: Split by domain: User Service, Complaint Service, Payment Service. Each has its own database. Use an API Gateway for routing, JWT for inter-service auth, and message queues (RabbitMQ/Kafka) for async events like "complaint resolved → notify user".

**Q: What is the role of `@Transactional`?**
A: Ensures database operations are atomic — either all succeed or all roll back. Important for operations that touch multiple tables (e.g., creating a payment and updating a balance).

**Q: How is the password stored securely?**
A: Using BCrypt hashing with strength 10. BCrypt is a one-way hash with a built-in salt, making rainbow table attacks infeasible. The plain password is never stored.

**Q: What is the purpose of DTOs?**
A: Data Transfer Objects decouple the API contract from the database model. They prevent over-posting (sending extra fields), hide sensitive fields (like password), and allow the API shape to evolve independently of the entity.

**Q: How does role-based access control work?**
A: Users have a `role` field (`ROLE_USER` or `ROLE_ADMIN`). Spring Security loads this as a `GrantedAuthority`. `@PreAuthorize("hasAuthority('ROLE_ADMIN')")` on the `AdminController` rejects non-admin requests with HTTP 403.
#   s m a r t c i t y p o r t a l  
 