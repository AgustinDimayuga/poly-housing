from app.email_service import send_email

send_email(
    to="miguel.mmedina2006@gmail.com",
    subject="Poly Housing Test",
    html="<h1>It works!</h1><p>Your email service is ready.</p>",
)
