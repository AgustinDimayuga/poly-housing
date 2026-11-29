from bird import AsyncBird, APIError
from fastapi import HTTPException, APIRouter
from dotenv import load_dotenv

load_dotenv()

router = APIRouter(prefix="/email", tags=["email"])

client = AsyncBird()


@router.post("/test-email")
async def test_email():
    try:
        message = await client.email.send(
            from_="onboarding@messagebird.dev",
            to=["delivered@messagebird.dev"],
            subject="Poly Housing Email Test",
            html="<h1>Welcome to Poly Housing!</h1>",
        )

        return {"id": message.id, "status": message.status}

    except APIError as err:
        raise HTTPException(status_code=502, detail=str(err))


# async def send_listing_notification(email,listing):
