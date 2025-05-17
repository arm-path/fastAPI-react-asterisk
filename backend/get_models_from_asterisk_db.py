import subprocess
from app.settings import settings


def generate_models(import_in: str):
    connection_string = settings.get_database_url_sync

    command = [
        "sqlacodegen",
        connection_string,
        "--outfile",
        import_in
    ]

    try:
        subprocess.run(command, check=True)
        print('Модели успешно сгенерированы и сохранены в models.py')
    except subprocess.CalledProcessError as e:
        print(f'Ошибка при генерации моделей: {e}')


if __name__ == '__main__':
    import_in = "app/asterisk/models_asterisk.py"
    generate_models(import_in)
