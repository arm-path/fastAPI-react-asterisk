### Описание:

- Регистрация и авторизация пользователей.
- CRUD групп, устройств, пользователей и pjsip (endpoints, aors, auths)
- Взаимодействие с базой данных Asterisk.
- Подтверждение учетной записи по email.

### Начало работы:

#### Установить зависимости:
> pip install requirements.txt

#### Применить миграции:
> alembic upgrade head

#### Запустить сервер FastApi:
> uvicorn app.main:app --reload
