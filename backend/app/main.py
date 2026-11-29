from fastapi import APIRouter, FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.routers import auth, user, listings, reviews
from app.services import email_services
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


@api.get("/health", tags=["meta"])
def health():
    return {"status": "ok"}


app.include_router(api)
app.include_router(auth.router)
app.include_router(user.router)
app.include_router(listings.router)
app.include_router(reviews.router)
app.include_router(email_services.router)
