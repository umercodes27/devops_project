# 🧩 Smart Task Manager – Multi-Container Docker Setup

A continuation to my Devops learning journey where i learn Dockerization and multi-container setup, great for micro-services. 

This project runs three real apps inside Docker containers using Docker Compose:

- **React Frontend** – Node.js + React  
- **Flask Backend** – Python API  
- **Laravel Backend** – PHP + Composer

---


## 🧱 Services

| Service | Stack | Port |
|----------|--------|------|
| React Frontend | Node.js / React | 3000 |
| Flask Backend | Python / Flask | 5000 |
| Laravel Backend | PHP / Laravel | 8000 |

---

## ⚙️ How to Run

### 1️⃣ Prerequisites
- Install **Docker Desktop**
- Clone or download this repository

### 2️⃣ Build & Run
```bash
docker-compose up --build
