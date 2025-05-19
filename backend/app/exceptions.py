from fastapi import HTTPException, status

DuplicationErrorException = lambda msg: HTTPException(
    status_code=status.HTTP_409_CONFLICT,
    detail={'msg': msg}
)

ValueErrorException = lambda msg: HTTPException(
    status_code=status.HTTP_409_CONFLICT,
    detail={'msg': msg}
)
