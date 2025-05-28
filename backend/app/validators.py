import re


def email_validator(email: str):
    pattern = r"(^[a-zA-Z0-9_.+-]+@[a-zA-Z0-9-]+\.[a-zA-Z0-9-.]+$)"

    if re.match(pattern, email) is not None:
        return True
    else:
        return False


def phone_validator(phone: str):
    if len(phone) == 11 and (phone[0] == '8' or phone[0] == '7') and phone.isnumeric():
        return True
    return False


def password_validator(password: str):
    pattern = r'^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*#?&])[A-Za-z\d@$!%*#?&]{8,}$'
    if re.match(pattern, password) is not None:
        return True
    return False