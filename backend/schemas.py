from pydantic import BaseModel

class TaskCreate(BaseModel):
    title: str
    priority: str = "medium"
    dueDate: str = ""
    category: str = "Team"

class TaskUpdate(BaseModel):
    completed: bool