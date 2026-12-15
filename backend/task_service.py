from db import supabase

def _format_task(row: dict) -> dict:
    return {
        "id": row["id"],
        "title": row["title"],
        "priority": row.get("priority", "medium"),
        "dueDate": row.get("due_date", ""),
        "completed": row["completed"],
        "category": row.get("category", "Team"),
        "created_at": row.get("created_at"),
    }

def get_all_tasks():
    response = supabase.table("tasks").select("*").order("created_at", desc=True).execute()
    return [_format_task(row) for row in response.data]

def create_task(title: str, priority: str = "medium", due_date: str = "", category: str = "Team"):
    response = supabase.table("tasks").insert({
        "title": title,
        "priority": priority,
        "due_date": due_date,
        "category": category,
    }).execute()
    return _format_task(response.data[0])

def update_task(task_id: str, completed: bool):
    response = supabase.table("tasks").update({"completed": completed}).eq("id", task_id).execute()
    return _format_task(response.data[0]) if response.data else None

def delete_task(task_id: str):
    response = supabase.table("tasks").delete().eq("id", task_id).execute()
    return _format_task(response.data[0]) if response.data else None