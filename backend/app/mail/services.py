import smtplib
from email.message import EmailMessage

from app.settings import settings


def send_mail(template: EmailMessage):
    with smtplib.SMTP_SSL(settings.email.host, settings.email.port, timeout=10) as server:
        server.set_debuglevel(1)
        server.login(settings.email.username, settings.email.password)
        server.send_message(template)
