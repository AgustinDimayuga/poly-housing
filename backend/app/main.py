from fastapi import APIRouter, FastAPI
from fastapi.middleware.cors import CORSMiddleware
<<<<<<< HEAD
from app.routers import users, reviews

=======
from app.routers import auth, user, listings, reviews
>>>>>>> 0b03238028a5d5a9d71ddd6e09b0a0b897422068
from app.config import settings

app = FastAPI(title="Poly Housing API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.cors_origin_list,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

api = APIRouter(prefix="/api")
<<<<<<< HEAD
users = users.router
reviews = reviews.router
=======
>>>>>>> 0b03238028a5d5a9d71ddd6e09b0a0b897422068


@api.get("/health", tags=["meta"])
def health():
    return {"status": "ok"}


app.include_router(api)
<<<<<<< HEAD
app.include_router(users)
app.include_router(reviews)
=======
app.include_router(auth.router)
app.include_router(user.router)
app.include_router(listings.router)
app.include_router(reviews.router)
>>>>>>> 0b03238028a5d5a9d71ddd6e09b0a0b897422068
