import smtplib
from email.message import EmailMessage

from app.settings import settings


def send_mail(template: EmailMessage):
    with smtplib.SMTP_SSL(settings.email.HOST, settings.email.PORT, timeout=10) as server:
        server.set_debuglevel(1)
        server.login(settings.email.USERNAME, settings.email.PASSWORD)
        server.send_message(template)
