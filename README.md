# Foreign Student Monitoring System

A full-stack web application designed to track and monitor records, activities, and specific details related to foreign students.

## 🚀 Tech Stack

*   **Frontend:** React.js, React Router, Bootstrap, Axios
*   **Backend:** Java, Spring Boot, Spring Data JPA, Spring Mail
*   **Database:** MySQL
*   **Build Tools:** Maven (Backend), npm/Node.js (Frontend)

## 📁 Project Structure

The repository is divided into two main components:
*   `/api`: Contains the Java Spring Boot backend server code.
*   `/foreignstudent`: Contains the React.js frontend user interface code.

## ⚙️ Prerequisites

Make sure you have the following installed on your local machine:
*   [Java JDK 17+](https://www.oracle.com/java/technologies/javase/jdk17-archive-downloads.html)
*   [Node.js and npm](https://nodejs.org/)
*   [MySQL Server](https://dev.mysql.com/downloads/mysql/)

## 🛠️ Local Development Setup

### 1. Database Configuration
1. Open your MySQL client (like MySQL Workbench or command line).
2. Create a new database named exactly: `foreignstudent`
3. By default, the application expects the MySQL credentials to be:
   *   **Username:** `root`
   *   **Password:** `root`
   *   *(If your local MySQL uses different credentials, update them in `api/src/main/resources/application.properties`)*

### 2. Running the Backend (Spring Boot)
1. Open a terminal and navigate to the backend directory:
   ```bash
   cd api
   ```
2. Start the Spring Boot server using the Maven wrapper:
   ```bash
   # On Windows (Command Prompt or PowerShell)
   mvnw.cmd spring-boot:run
   
   # On Mac/Linux
   ./mvnw spring-boot:run
   ```
   *The backend will typically start on `http://localhost:8080`.*

### 3. Running the Frontend (React.js)
1. Open a **new, separate terminal** and navigate to the frontend directory:
   ```bash
   cd foreignstudent
   ```
2. Install the necessary dependencies:
   ```bash
   npm install
   ```
3. Start the React development server:
   ```bash
   npm start
   ```
   *The frontend will automatically launch in your default web browser, usually at `http://localhost:3000`.*
