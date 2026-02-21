# React Load Balancer Lab (Docker + Nginx)

## 📌 Overview

This project demonstrates how multiple frontend application instances can be load balanced using **Nginx**.

It simulates a real-world production-like setup where:

* Multiple React apps run in parallel
* Nginx acts as a Load Balancer
* Traffic is distributed across instances

This helps understand:

* Horizontal scaling
* Reverse proxy behavior
* Container-based frontend deployment
* Load balancing fundamentals

---

## 🏗️ Architecture

```
Client → Nginx Load Balancer → React App Instances
                                ├── app1
                                ├── app2
                                ├── app3
                                ├── app4
                                └── app5
```

Nginx distributes incoming requests across all running frontend containers.

---

## ⚙️ Tech Stack

* React (Vite)
* Docker
* Docker Compose
* Nginx

---

## 🚀 Setup Instructions

### 1️⃣ Clone the Repository

```bash
git clone https://github.com/<your-username>/react-lb-lab.git
cd react-lb-lab
```

---

### 2️⃣ Build & Run Containers

```bash
docker compose up --build
```

---

### 3️⃣ Access Application

Open browser:

```
http://localhost:8080
```

Requests will be routed via Nginx to different app instances.

---

## 📂 Project Structure

```
react-lb-lab/
│
├── docker-compose.yml
├── Dockerfile
├── nginx/
│   └── nginx.conf
├── src/
├── package.json
└── README.md
```

---

## 🧠 Learning Goals

This lab helps understand:

* Load balancing basics
* Containerized frontend scaling
* Nginx upstream configuration
* Reverse proxy setup
* Multi-instance deployment

---

## 📌 Future Enhancements

* Display instance ID in UI
* Log request routing
* Health checks
* Sticky sessions
* Auto scaling simulation

---

## 🧑‍💻 Author

Built as part of System Design hands-on lab.
