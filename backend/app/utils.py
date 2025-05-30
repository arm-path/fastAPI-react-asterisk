import secrets
import string


def generate_password(count_chars: int):
    alphabet = string.ascii_letters + string.digits
    return ''.join(secrets.choice(alphabet) for i in range(count_chars))