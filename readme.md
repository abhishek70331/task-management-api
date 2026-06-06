# Task Management API

A backend REST API for task tracking and management built using Node.js, Express.js, MongoDB, and JWT Authentication.

## Features

### Authentication

* User Registration
* Secure Password Hashing using bcrypt
* User Login
* JWT Authentication
* Protected Routes
* User Profile API

### Task Management

* Create Task
* Get All Tasks
* Task Status Tracking
* Due Date Support
* Task Assignment
* Sorting by Creation Date

## Tech Stack

* Node.js
* Express.js
* MongoDB
* Mongoose
* JWT
* bcryptjs
* dotenv
* Nodemon

## Project Structure

```text
src/
├── config/
├── controllers/
├── middleware/
├── models/
├── routes/
└── app.js

server.js
.env
```

## Installation

Clone the repository:

```bash
git clone <repository-url>
```

Move into the project:

```bash
cd task-management-api
```

Install dependencies:

```bash
npm install
```

Create a `.env` file:

```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/task_user
JWT_SECRET=your_secret_key
```

Run the server:

```bash
npm run dev
```

---

## API Endpoints

### Authentication

#### Register

```http
POST /api/auth/register
```

#### Login

```http
POST /api/auth/login
```

---

### User

#### Get Profile

```http
GET /api/users/profile
```

Requires JWT token.

---

### Tasks

#### Create Task

```http
POST /api/tasks
```

Requires JWT token.

#### Get All Tasks

```http
GET /api/tasks
```

Requires JWT token.

---

## Authentication

JWT token should be passed in the Authorization header:

```http
Authorization: Bearer <token>
```

---

## Future Improvements

* Update Task
* Delete Task
* Task Search
* Task Filtering
* Team Management
* Comments
* Attachments
* Notifications using Socket.io
* AI-generated Task Descriptions

---
