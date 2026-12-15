from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from schemas import TaskCreate, TaskUpdate
import task_service

# Create the FastAPI application
app = FastAPI(title="Collaborative To-Do API")


# Allow frontend communication
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=False,
    allow_methods=["*"],
    allow_headers=["*"],
)


# Homepage
@app.get("/")
def home():
    return {
        "message": "To-Do API is running!"
    }


# Health check
@app.get("/health")
def health():
    return {
        "status": "healthy"
    }


# Get all tasks
@app.get("/tasks")
def get_tasks():
    return task_service.get_all_tasks()


# Create a new task
@app.post("/tasks", status_code=201)
def create_task(task: TaskCreate):
    if not task.title.strip():
        raise HTTPException(status_code=400, detail="Title cannot be empty")
    return task_service.create_task(
        title=task.title.strip(),
        priority=task.priority,
        due_date=task.dueDate,
        category=task.category.strip() or "Team",
    )


# Update a task's completed status
@app.patch("/tasks/{task_id}")
def update_task(task_id: str, task: TaskUpdate):
    updated = task_service.update_task(task_id, task.completed)
    if not updated:
        raise HTTPException(status_code=404, detail="Task not found")
    return updated


# Delete a task
@app.delete("/tasks/{task_id}")
def delete_task(task_id: str):
    deleted = task_service.delete_task(task_id)
    if not deleted:
        raise HTTPException(status_code=404, detail="Task not found")
    return {"message": "Task deleted", "task": deleted}