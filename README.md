# Student Management CRUD App (Spring Boot)

A Spring Boot application for managing students with REST API and web UI.

## Features

- RESTful API for CRUD operations on students
- Web interface using Thymeleaf
- In-memory data storage

## API Endpoints

- `GET /api/students` - Get all students
- `GET /api/students/{id}` - Get student by ID
- `POST /api/students` - Create new student (JSON: {name, course})
- `PUT /api/students/{id}` - Update student
- `DELETE /api/students/{id}` - Delete student

## Running the Application

1. Ensure JDK 17+ and Maven are installed.
2. Run: `mvn spring-boot:run`
3. Open http://localhost:8080 for web UI
4. API available at http://localhost:8080/api/students

## IDE

- Use IntelliJ IDEA or Eclipse for development
- Import as Maven project

## Code Structure

- `src/main/java/com/example/studentcrud/` - Java source
- `src/main/resources/templates/` - Thymeleaf templates
- `pom.xml` - Maven configuration
