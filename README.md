# Game Management System - Backend Task

This project is a simplified game management system developed as a backend technical task. It manages users, games, and participants using **Node.js**, **Prisma ORM**, and **PostgreSQL**.

## Features
- **Data Modeling**: Robust schema with Users, Games, and GameParticipants (Many-to-Many).
- **Business Logic**: Validation-heavy `joinGame` service to ensure data integrity.
- **Dockerized**: Fully containerized environment for "Plug & Play" execution.

## Prerequisites
- [Docker](https://www.docker.com/) & Docker Compose installed.

## How to Run
1. Clone the repository.
2. Run the following command in the terminal:
   ```bash
   docker-compose up --build

Watch the logs. The system will automatically:

Start the PostgreSQL database.

Run Prisma migrations/sync.

Execute main.js to create dummy data and test the logic.

Display success/error messages in the console
   




 