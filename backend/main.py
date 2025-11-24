from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.api import router  # Remarque : chemin correct

# ⚡ L'instance FastAPI principale
app = FastAPI()

# -------------------------
# 🔹 CORS (autorise React)
# -------------------------
origins = [
    "http://localhost:5173",
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# -------------------------
# 🔹 Inclusion du routeur
# -------------------------
app.include_router(router)

# -------------------------
# 🔹 Route racine
# -------------------------
@app.get("/", tags=["root"])
async def read_root() -> dict:
    return {"message": "Welcome to your todo list."}
