# Queing System using Microservices and WebSockets

This project is a real-time queue ticket system built with Node.js and Express using a microservice architecture. The system consists of the following components:

- **API Gateway:** entry point for all HTTP requests
- **Patients (port 8001):** serves the patient web interface
- **Receptionist (port 8002):** serves the receptionist web interface
- **Server (port 8003):** WebSocket server responsible for queue logic and real-time updates

The server microservice uses WebSockets to support event-driven, real-time communication



## Microservice architecture

All client requests go through an **API Gateway**, which routes incoming requests to the appropriate microservice. This provides a single entry point and keeps the system structure clear.

- The **API Gateway** redirects requests to either the patients or receptionist service

- The **server microservice** manages the queue state and current ticket number

- The **patients** and **receptionist** microservices serve seperate front-end views and communicate with the server through WebSockets from the browser



## Data structure choice

The queue is implemented using a **FIFO (First in, First out)** data structure.

- When a patient takes a number, it is added to the end of the queue

- When the receptionist calls the next patient, the first element in the queue is removed



## Event driven behaviour

The application follows an event driven model using WebSockets:

- Clients send events such as "take number" and "call next"

- The server listens for these events, updates the queue, and broadcasts changes to all connected clients

This ensures that all interfaces stay synchronized in real time without page reloads.



## Why this design

- **Microservices:** seperating the system into small services keeps responsibilities clear and makes the system easier to maintain and extend

- **API Gateway:** a single entry point simplifies client interaction and centralises request routing

- **FIFO data structure:** provides predictable and fair handling of queue tickets

- **WebSockets:** allow the server to push updates instantly to clients, enabling real-time communication without polling