# To-Do List API Contract

Base URL: `http://localhost:8000`

## Task Object
```json
{
  "id": "uuid",
  "title": "Agree on the first project scope",
  "priority": "high",
  "dueDate": "2026-12-16",
  "completed": false,
  "category": "Planning",
  "created_at": "2026-12-15T18:00:00+00:00"
}
```

## Endpoints

### 1. Health Check
- **GET** `/health`
- **Response (`200 OK`)**:
  ```json
  { "status": "healthy" }
  ```

### 2. Get All Tasks
- **GET** `/tasks`
- **Response (`200 OK`)**: Array of Task objects ordered by newest first.

### 3. Create a Task
- **POST** `/tasks`
- **Request Body**:
  ```json
  {
    "title": "Agree on the first project scope",
    "priority": "high",
    "dueDate": "2026-12-16",
    "category": "Planning"
  }
  ```
  *(Only `title` is required; `priority` defaults to `"medium"`, `dueDate` to `""`, and `category` to `"Team"`.)*
- **Response (`201 Created`)**: The created Task object.

### 4. Update Task Completion
- **PATCH** `/tasks/{task_id}`
- **Request Body**:
  ```json
  { "completed": true }
  ```
- **Response (`200 OK`)**: The updated Task object (`404` if not found).

### 5. Delete a Task
- **DELETE** `/tasks/{task_id}`
- **Response (`200 OK`)**:
  ```json
  {
    "message": "Task deleted",
    "task": { "...deleted task..." }
  }
  ```