from fastapi import APIRouter

router = APIRouter()

# ------------------------
# 🔹 Fake DB
# ------------------------
todos = [
    {"id": "1", "item": "Read a book."},
    {"id": "2", "item": "Cycle around town."}
]

# ------------------------
# 🔹 GET /todo
# ------------------------
@router.get("/todo", tags=["todos"])
async def get_todos():
    return todos

# ------------------------
# 🔹 POST /todo
# ------------------------
@router.post("/todo", tags=["todos"])
async def add_todo(todo: dict) -> dict:
    # Créer un id automatique si non fourni
    if "id" not in todo:
        todo["id"] = str(int(todos[-1]["id"]) + 1 if todos else 1)
    todos.append(todo)
    return {"data": "Todo added.", "todo": todo}

# ------------------------
# 🔹 PUT /todo/{id}
# ------------------------
@router.put("/todo/{id}", tags=["todos"])
async def update_todo(id: int, body: dict) -> dict:
    for todo in todos:
        if int(todo["id"]) == id:
            todo["item"] = body.get("item", todo["item"])
            return {"data": f"Todo with id {id} updated.", "todo": todo}
    return {"data": f"Todo with id {id} not found."}

# ------------------------
# 🔹 DELETE /todo/{id}
# ------------------------
@router.delete("/todo/{id}", tags=["todos"])
async def delete_todo(id: int) -> dict:
    for todo in todos:
        if int(todo["id"]) == id:
            todos.remove(todo)
            return {"data": f"Todo with id {id} has been removed."}
    return {"data": f"Todo with id {id} not found."}
