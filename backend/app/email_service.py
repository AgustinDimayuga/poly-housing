import os

import resend
from dotenv import load_dotenv

load_dotenv()

resend.api_key = os.environ["RESEND_API_KEY"]


def send_email(to: str, subject: str, html: str):
    params = {
        "from": "Poly Housing <onboarding@resend.dev>",
        "to": [to],
        "subject": subject,
        "html": html,
    }

    return resend.Emails.send(params)
