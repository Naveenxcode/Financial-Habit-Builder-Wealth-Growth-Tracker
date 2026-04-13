# 💰 Finance Habit Builder

A full-stack web application designed to help users **build strong financial habits** while tracking their income, expenses, and savings through a simple and intuitive dashboard.

---

## 📌 Problem

Most financial apps focus only on tracking expenses or budgeting.
However, they fail to help users build **consistent financial habits** like saving regularly, controlling spending, and maintaining discipline.

As a result, users struggle with:

* Inconsistent saving behavior
* Lack of financial awareness
* Poor long-term wealth management

---

## 💡 Solution

Finance Habit Builder solves this by combining **finance tracking + habit building**.

It allows users to:

* Track income and expenses
* Monitor savings in real-time
* Build daily financial habits
* Maintain streaks to stay consistent

---

## 🚀 Features

### 🔐 Authentication

* User registration & login (JWT-based authentication)
* Secure password hashing using Bcrypt

### 💸 Finance Tracking

* Add income and expense transactions
* Categorize expenses
* View total income, expenses, and savings

### 🔥 Habit Builder (Core Feature)

* Daily “Save Money” habit tracking
* Streak counter to maintain consistency
* Encourages disciplined financial behavior

### 📊 Dashboard

* Real-time financial summary
* Savings calculation (Income - Expense)
* Clean and minimal UI

---

## 🧱 Tech Stack

### Frontend

* React.js (TypeScript)
* Axios
* Recharts

### Backend

* Node.js
* Express.js (TypeScript)

### Database

* PostgreSQL

### Authentication

* JWT (JSON Web Tokens)
* Bcrypt

---

## 📂 Project Structure

```
finance-habit-builder/
│
├── backend/
│   ├── src/
│   │   ├── controllers/
│   │   ├── routes/
│   │   ├── middleware/
│   │   ├── config/
│   │   └── index.ts
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   └── api.ts
```

---

## ⚙️ Setup Instructions

### 1. Clone Repository

```
git clone https://github.com/your-username/finance-habit-builder.git
cd finance-habit-builder
```

---

### 2. Backend Setup

```
cd backend
npm install
npx ts-node-dev src/index.ts
```

---

### 3. Frontend Setup

```
cd frontend
npm install
npm run dev
```

---

## 🗄️ Database Setup (PostgreSQL)

Create database:

```
CREATE DATABASE finance_tracker;
```

Create tables:

```
CREATE TABLE users (
  id SERIAL PRIMARY KEY,
  name VARCHAR(100),
  email VARCHAR(100) UNIQUE,
  password TEXT
);

CREATE TABLE transactions (
  id SERIAL PRIMARY KEY,
  user_id INT REFERENCES users(id),
  type VARCHAR(10),
  amount NUMERIC,
  category VARCHAR(50),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE habits (
  id SERIAL PRIMARY KEY,
  user_id INT REFERENCES users(id),
  streak INT DEFAULT 0,
  last_completed DATE
);
```

---

## 📸 Screenshots

(Add screenshots here after building UI)

* Dashboard
* Habit Tracker
* Add Transaction Page

---

## 🧠 Key Learnings

* Building REST APIs using Node.js & TypeScript
* Working with PostgreSQL and relational databases
* Implementing authentication using JWT
* Designing real-world habit tracking logic (streak system)
* Connecting frontend with backend APIs

---

## 🔮 Future Improvements

* Savings goal tracking
* Monthly financial analytics charts
* Notifications and reminders
* Investment tracking
* AI-based financial insights

---

## 🌟 Key Highlight

> This project focuses on **habit building + financial discipline**, not just expense tracking — making it more impactful than traditional finance apps.

---

## 👨‍💻 Author

**Naveen**
Aspiring Full Stack Developer | Fintech Enthusiast

---
