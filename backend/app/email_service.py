import os
import smtplib
from email.message import EmailMessage

from dotenv import load_dotenv

load_dotenv()

GMAIL_ADDRESS = os.environ["GMAIL_ADDRESS"]
GMAIL_APP_PASSWORD = os.environ["GMAIL_APP_PASSWORD"]


def send_email(to: str, subject: str, html: str):
    message = EmailMessage()

    message["From"] = f"Poly Housing <{GMAIL_ADDRESS}>"
    message["To"] = to
    message["Subject"] = subject

    message.set_content("This email contains HTML content.")
    message.add_alternative(html, subtype="html")

    with smtplib.SMTP_SSL("smtp.gmail.com", 465) as smtp:
        smtp.login(GMAIL_ADDRESS, GMAIL_APP_PASSWORD)
        smtp.send_message(message)

    return {"success": True}
