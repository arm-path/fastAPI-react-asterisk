from email.message import EmailMessage

from pydantic import EmailStr

from app.settings import settings


def confirmation_registration(email: EmailStr, token: str):
    template_message = EmailMessage()
    confirmation_url = f'{settings.user.registration.confirmation_url}{token}' #TODO: URL Frontend, token-GET.
    template_message.add_header('From', settings.email.username)
    template_message.add_header('To', email)
    template_message.add_header('Subject', 'Confirmation of registration')
    content = f"""
        <h1>Confirmation of registration</h1>
        <p>To confirm your registration and set a password, follow the link:
        <a href="{confirmation_url}"> Подтвердить электронную почту </a></p>"""

    template_message.set_content(content, subtype='html')
    return template_message