# CodeCraftHub Server

CodeCraftHub is a lightweight learning-focused RESTful API built with Node.js that lets users manage a collection of courses. This application demonstrates how to implement basic CRUD operations using Node.js and file-based storage.

---

## ✨ Features

- Create a new course with a name, description, target date, and status.
- Retrieve all courses or get details of a specific course.
- Update course details, including status and deadlines.
- Delete a course.
- Simple file-based storage (`courses.json`) for easy access and management.

---

## 🛠️ Installation Instructions

### Prerequisites

- **Node.js**: Install Node.js (version 14.x or higher recommended).
- **Git** (optional): Clone the repository if working with version control.

### Steps to Install

1. **Clone the Repository**
   ```bash
   git clone <repository-url>
   cd codecrafthub
   ```

2. **Install Dependencies**
   ```bash
   npm install
   ```

3. **Prepare Backend**
   If no `courses.json` file exists, the server will create it automatically on startup.

---

## 🚀 How to Run the Application

1. **Start the Server**
   ```bash
   node app.js
   ```

   The server will start and will be accessible at:
2.    To modify the port, edit `app.js`:
   ```javascript
   const PORT = 3000; // Replace 3000 with your desired port.
   ```

2. **Use the API**
   Use a REST client like `curl` or Postman to interact with the endpoints.

---

## 📚 API Endpoint Documentation

### **Base URL**
### Endpoints

#### 1. **Add a New Course**

- **POST `/api/courses`**
- **Request**:
   ```bash
   curl -X POST http://localhost:3000/api/courses \
   -H "Content-Type: application/json" \
   -d '{
     "name": "Learn JavaScript",
     "description": "Master the fundamentals of JavaScript programming.",
     "target_date": "2024-02-28",
     "status": "Not Started"
   }'
   ```
- **Response**:
   ```json
   {
     "id": 1,
     "name": "Learn JavaScript",
     "description": "Master the fundamentals of JavaScript programming.",
     "target_date": "2024-02-28",
     "status": "Not Started",
     "created_at": "2023-10-01T12:34:56.789Z"
   }
   ```

#### 2. **Get All Courses**

- **GET `/api/courses`**
- **Request**:
   ```bash
   curl -X GET http://localhost:3000/api/courses
   ```
- **Response**:
   ```json
   [
     {
       "id": 1,
       "name": "Learn JavaScript",
       "description": "Master the fundamentals of JavaScript programming.",
       "target_date": "2024-02-28",
       "status": "Not Started",
       "created_at": "2023-10-01T12:34:56.789Z"
     }
   ]
   ```

#### 3. **Get a Single Course**

- **GET `/api/courses/:id`**
- **Request**:
   ```bash
   curl -X GET http://localhost:3000/api/courses/1
   ```
- **Response**:
   ```json
   {
     "id": 1,
     "name": "Learn JavaScript",
     "description": "Master the fundamentals of JavaScript programming.",
     "target_date": "2024-02-28",
     "status": "Not Started",
     "created_at": "2023-10-01T12:34:56.789Z"
   }
   ```

#### 4. **Update a Course**

- **PUT `/api/courses/:id`**
- **Request**:
   ```bash
   curl -X PUT http://localhost:3000/api/courses/1 \
   -H "Content-Type: application/json" \
   -d '{
     "status": "In Progress",
     "target_date": "2024-03-01"
   }'
   ```
- **Response**:
   ```json
   {
     "id": 1,
     "name": "Learn JavaScript",
     "description": "Master the fundamentals of JavaScript programming.",
     "target_date": "2024-03-01",
     "status": "In Progress",
     "created_at": "2023-10-01T12:34:56.789Z"
   }
   ```

#### 5. **Delete a Course**

- **DELETE `/api/courses/:id`**
- **Request**:
   ```bash
   curl -X DELETE http://localhost:3000/api/courses/1
   ```
- **Response**:
   - Returns a `204 No Content` status if successful.

---

## 🔧 Troubleshooting

### Problem: **Port Conflict**
- **Cause**: macOS services or other applications might occupy the port.
- **Solution**: Change the port in the `app.js` file to an available one (e.g., 8080). Restart the server.

### Problem: **Empty Responses**
- **Cause**: No courses saved in the `courses.json` file.
- **Solution**: Add a new course using the `POST` endpoint, then fetch all courses via the `GET` endpoint.

### Problem: **`courses.json` File Corruption**
- **Cause**: Improper JSON format in the `courses.json` file.
- **Solution**: Delete `courses.json` and restart the server. A new file will be created automatically.

---

## 📬 Feedback

If you encounter issues or have suggestions for improvement, feel free to submit feedback or report bugs via GitHub.

---

🏗️ Happy Developing! 🚀
