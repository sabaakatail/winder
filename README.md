# Match Me - Hiking Partner Matching App
a web-based platform designed to connect hiking enthusiasts based on their location, experience, and hiking preferences. 
The service provides a complete RESTful and WebSocket API for user management, recommendations, connections, and real-time chat.


## 🌟 Core Features

🔒 Secure signup/login using JWT authentication. Passwords are securely hashed using BCrypt.

- **Profile management:** Users can create and manage detailed profiles including

- **Recommendation Engine:** A service that suggests potential hiking partners to users based on a scoring algorithm that matches profile attributes and preferences.

- **Connection Management:** A full connection lifecycle system allows users to send, accept, decline, and disconnect from other hikers.

💬 Real-time chat via WebSocket (using STOMP) It includes: Persistent chat history, Real-time presence indicators, "Typing in progress" notifications.

- **Access Control:** A robust security layer ensures users can only view profiles they are permitted to see (i.e., they are connected, have a pending request, or have been recommended).

🧪 Seed support for 100+ fake profiles for testing

## 🛠️ Tech Stack

- Frontend: React

- Backend: Java + Spring Boot

- Security: Spring Security

- Database: Spring Data JPA / Hibernate with PostgreSQL

- Real-Time: Spring WebSockets with STOMP & SockJS

- Authentication: JSON Web Tokens (JWT)

- Build Tool: Apache Maven

- Data Seeding: Spring @Profile(seed-data) + Java Faker

- Deployment: Docker

- API Documentation: OpenAPI 3.0 (Swagger UI)


## 🔐 Security & Access Control

## 👩🏽‍💻 Setup Instructions

### 📦 Prerequisites

- ✅ Java 17+

- ✅ Maven 3.8+

- ✅ Docker & Docker Compose (required for PostgreSQL)

### Step 1: Clone the Repository

### Step 2: Set JWT_SECRET Environment Variable

1. Run the helper script:
```bash
./setup.sh
```
2. Edit `.env` and replace the placeholder value with a real long secret (32+ characters).
3. Run `./setup.sh` again → ✅ Export the real values

### Step 3: Start PostgreSQL with Docker
```bash
docker compose up -d
```
We use Docker to provide a consistent, pre-configured PostgreSQL service

### Step 4: Build the Backend

```bash
mvn clean install
```

## Usage

### ✅ Run the app normally
```bash
mvn spring-boot:run
```
Make sure it's running at: [port 8080](http://localhost:8080)

OpenAPI Specification: http://localhost:8080/v3/api-docs.yaml

Open swagger UI: http://localhost:8080/swagger-ui/index.html

### 🧪 Optional: Seed 100 Fake Users

1. Run in seed mode:
```bash
mvn spring-boot:run -Dspring-boot.run.profiles=seed-data
```
- You can change the count in `application-seed-data.properties`:
```bash
# Change the value as you like
seed.count=100
```

2. Then re-run the app in normal mode: `mvn spring-boot:run`

Once fake users are seeded, they're in the shared database, and new users can get matched with them.

### Then Run Frontend

```bash
cd frontend
npm install
npm start
```
This will be running on http://localhost:3000


### Resources

- [Implementing Swagger with SpringBoot](https://medium.com/@ruwanpradeep9911/implementing-swagger-with-spring-boot-a-step-by-step-guide-4b121e607bd1)
- For adding react and configuring maven to add frontend: [CRUD Application With React](https://www.baeldung.com/spring-boot-react-crud)

