# CloudFlow Metrics

## Overview

CloudFlow Metrics is a React.js based cloud infrastructure monitoring dashboard designed to simulate real-world serverless cloud management systems. The project demonstrates how modern cloud functions can be monitored, configured, secured, optimized, and balanced using React components and practical Data Structures & Algorithms concepts.

The dashboard allows administrators to:

* monitor serverless functions
* manage environment variables
* handle incoming request queues
* verify secure router access
* sort functions by memory usage
* visualize cloud server connections
* analyze fastest network routes
* simulate load balancing and warm-up requests

This project was developed as part of the React.js Project Evaluation VIVA.

---

# Tech Stack

## Frontend

* React.js
* JavaScript (ES6+)
* CSS3

## Libraries Used

* React Hooks
* React Functional Components

## Deployment

* Vercel

## Version Control

* GitHub

---

# Features

## 1. Program Settings List

* Displays all cloud functions in a structured nested view
* Shows:

  * runtime
  * memory
  * region
  * provider
  * status
* Expand/collapse functionality
* Edit environment settings directly

### DSA Used

Tree / Hierarchical Structure

---

## 2. Environment Undo

* Edit environment variables
* Add and remove variables
* Save configuration history
* Restore previous versions

### DSA Used

Stack (LIFO)

---

## 3. Request Queue

* Simulates incoming cloud requests
* FIFO request processing
* Add request
* Process next request
* Clear queue

### DSA Used

Queue (FIFO)

---

## 4. Access Checker

* Verifies security router IDs
* Shows access granted or denied
* Simulates security verification system

### DSA Used

HashMap / Fast Lookup

---

## 5. Memory Usage Sorter

* Sorts functions by memory allocation
* Displays memory usage bars
* High-to-low and low-to-high sorting

### DSA Used

Sorting Algorithms

---

## 6. Server Map Hub

* Visualizes cloud functions grouped by provider
* Shows server-to-server connections
* Displays cross-cloud communication

### DSA Used

Graph

---

## 7. Fastest Connection Route

* Calculates fastest route between cloud functions
* Simulates network latency analysis
* Direct vs relay route comparison

### DSA Used

Dijkstra Algorithm / Graph Traversal

---

## 8. Server Balancer

* Detects cold and running functions
* Sends warm-up requests
* Simulates cloud load balancing

### DSA Used

Priority Queue / Heap

---

# React Concepts Used

* Functional Components
* useState
* useEffect
* Props
* Conditional Rendering
* Dynamic Rendering
* Array Mapping
* Event Handling
* State Management
* Reusable Components

---

# Folder Structure

```bash
src/
│
├── components/
│   ├── OverviewTab.jsx
│   ├── EnvSettingsTab.jsx
│   ├── RequestQueueTab.jsx
│   ├── AccessCheckerTab.jsx
│   ├── MemorySorterTab.jsx
│   ├── ServerMapTab.jsx
│   ├── FastRouteTab.jsx
│   ├── LoadBalancerTab.jsx
│   └── UI.jsx
│
├── data/
│   └── functions.js
│
├── App.js
├── index.js
└── index.css
```

---

# Installation & Setup

## Clone Repository

```bash
git clone YOUR_GITHUB_LINK
```

---

## Move Into Project

```bash
cd cloudflow-metrics
```

---

## Install Dependencies

```bash
npm install
```

---

## Start Development Server

```bash
npm start
```

---

# Live Demo

Live Project:
https://cloudflow-metrics.vercel.app/

---

# GitHub Repository

GitHub Repo:


---


---

# Future Improvements

* Real-time API integration
* Authentication system
* Charts and analytics
* Multi-user management
* Dark/light theme toggle
* Mobile optimization

---

# Conclusion

CloudFlow Metrics successfully demonstrates the implementation of React.js concepts along with practical applications of Data Structures & Algorithms in cloud infrastructure simulation. The project focuses on scalability, modular architecture, reusable UI components, and real-world cloud operations management.

---

# Developed By

Maasar 

React.js Project Evaluation
ITM Skills University
