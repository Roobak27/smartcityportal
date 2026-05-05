-- ============================================================
-- Smart City Portal - PostgreSQL Schema
-- ============================================================

CREATE DATABASE smartcity_db;
\c smartcity_db;

-- USERS
CREATE TABLE users (
    id          BIGSERIAL PRIMARY KEY,
    name        VARCHAR(100) NOT NULL,
    email       VARCHAR(150) NOT NULL UNIQUE,
    password    VARCHAR(255) NOT NULL,
    role        VARCHAR(20)  NOT NULL DEFAULT 'ROLE_USER',
    active      BOOLEAN      NOT NULL DEFAULT TRUE,
    created_at  TIMESTAMP    NOT NULL DEFAULT NOW()
);
CREATE INDEX idx_users_email ON users(email);

-- COMPLAINTS
CREATE TABLE complaints (
    id          BIGSERIAL PRIMARY KEY,
    title       VARCHAR(200) NOT NULL,
    description TEXT         NOT NULL,
    category    VARCHAR(30)  NOT NULL,   -- WATER, ROADS, ELECTRICITY, GARBAGE, OTHER
    status      VARCHAR(20)  NOT NULL DEFAULT 'PENDING',
    image_url   VARCHAR(500),
    audio_url   VARCHAR(500),
    address     VARCHAR(300),
    user_id     BIGINT       NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    created_at  TIMESTAMP    NOT NULL DEFAULT NOW(),
    updated_at  TIMESTAMP    NOT NULL DEFAULT NOW()
);
CREATE INDEX idx_complaints_status   ON complaints(status);
CREATE INDEX idx_complaints_category ON complaints(category);
CREATE INDEX idx_complaints_user     ON complaints(user_id);

-- PAYMENTS
CREATE TABLE payments (
    id              BIGSERIAL PRIMARY KEY,
    bill_type       VARCHAR(30)      NOT NULL,   -- ELECTRICITY, WATER, TAX
    amount          NUMERIC(10,2)    NOT NULL,
    status          VARCHAR(20)      NOT NULL DEFAULT 'PENDING',
    transaction_id  VARCHAR(100)     UNIQUE,
    user_id         BIGINT           NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    created_at      TIMESTAMP        NOT NULL DEFAULT NOW()
);
CREATE INDEX idx_payments_user ON payments(user_id);

-- CITY SERVICES
CREATE TABLE city_services (
    id          BIGSERIAL PRIMARY KEY,
    name        VARCHAR(150) NOT NULL,
    category    VARCHAR(50)  NOT NULL,   -- HOSPITAL, POLICE, FIRE
    phone       VARCHAR(20),
    address     VARCHAR(300),
    description TEXT,
    available   BOOLEAN      NOT NULL DEFAULT TRUE
);

-- ANNOUNCEMENTS
CREATE TABLE announcements (
    id          BIGSERIAL PRIMARY KEY,
    title       VARCHAR(200) NOT NULL,
    content     TEXT         NOT NULL,
    admin_id    BIGINT       NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    created_at  TIMESTAMP    NOT NULL DEFAULT NOW()
);

-- FEEDBACK
CREATE TABLE feedback (
    id          BIGSERIAL PRIMARY KEY,
    message     TEXT         NOT NULL,
    rating      SMALLINT     NOT NULL CHECK (rating BETWEEN 1 AND 5),
    user_id     BIGINT       NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    created_at  TIMESTAMP    NOT NULL DEFAULT NOW()
);

-- ============================================================
-- SEED DATA
-- ============================================================

-- Admin user (password: admin123)
INSERT INTO users (name, email, password, role) VALUES
('Admin User', 'admin@smartcity.com',
 '$2a$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcfl7p92ldGxad68LJZdL17lhWy', 'ROLE_ADMIN');

-- Regular user (password: user123)
INSERT INTO users (name, email, password, role) VALUES
('John Doe', 'john@example.com',
 '$2a$10$GRLdNijSQMUvl/au9ofL.eDwmoohzzS7.rmNSJZ.0FxO/BTk2Kgqq', 'ROLE_USER');

-- City Services
INSERT INTO city_services (name, category, phone, address, description) VALUES
('City General Hospital',  'HOSPITAL', '1800-111-222', '12 Health Ave',    '24/7 emergency services'),
('Central Police Station', 'POLICE',   '100',          '5 Law Street',     'Emergency & non-emergency'),
('Fire Station No. 1',     'FIRE',     '101',          '8 Safety Road',    'Fire & rescue services'),
('City Water Authority',   'WATER',    '1800-333-444', '20 Water Lane',    'Water supply & complaints'),
('Power Grid Office',      'ELECTRICITY','1800-555-666','15 Power Blvd',   'Electricity complaints');

-- ============================================================
-- SAMPLE QUERIES (Reports & Joins)
-- ============================================================

-- 1. All complaints with user info
SELECT c.id, c.title, c.category, c.status, u.name AS user_name, u.email, c.created_at
FROM complaints c
JOIN users u ON c.user_id = u.id
ORDER BY c.created_at DESC;

-- 2. Complaint count by status
SELECT status, COUNT(*) AS total
FROM complaints
GROUP BY status;

-- 3. Complaint count by category
SELECT category, COUNT(*) AS total
FROM complaints
GROUP BY category
ORDER BY total DESC;

-- 4. Payment history with user info
SELECT p.id, p.bill_type, p.amount, p.status, p.transaction_id, u.name, p.created_at
FROM payments p
JOIN users u ON p.user_id = u.id
ORDER BY p.created_at DESC;

-- 5. Total revenue by bill type
SELECT bill_type, SUM(amount) AS total_revenue
FROM payments
WHERE status = 'SUCCESS'
GROUP BY bill_type;

-- 6. Average feedback rating
SELECT ROUND(AVG(rating), 2) AS avg_rating, COUNT(*) AS total_reviews
FROM feedback;

-- 7. Users with complaint count
SELECT u.id, u.name, u.email, COUNT(c.id) AS complaint_count
FROM users u
LEFT JOIN complaints c ON u.id = c.user_id
GROUP BY u.id, u.name, u.email
ORDER BY complaint_count DESC;

-- 8. Unresolved complaints older than 7 days
SELECT id, title, category, created_at
FROM complaints
WHERE status != 'RESOLVED'
  AND created_at < NOW() - INTERVAL '7 days';
