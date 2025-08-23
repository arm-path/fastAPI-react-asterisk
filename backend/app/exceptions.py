from fastapi import HTTPException, status

GeneralIntegrityErrorException = lambda detail: HTTPException(
    status_code=status.HTTP_409_CONFLICT,
    detail={'msg': 'General integrity error.', 'detail': detail}
)

GeneralDatabaseErrorException = lambda detail: HTTPException(
    status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
    detail={'msg': 'General database error.', 'detail': detail}
)

GeneralServerError = HTTPException(
    status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
    detail={'msg': 'Server error. Contact the administrator.'}
)

DuplicationErrorException = lambda msg: HTTPException(
    status_code=status.HTTP_409_CONFLICT,
    detail={'msg': msg}
)

ValueErrorException = lambda msg: HTTPException(
    status_code=status.HTTP_409_CONFLICT,
    detail={'msg': msg}
)

ObjectNotFoundException = lambda msg: HTTPException(
    status_code=status.HTTP_404_NOT_FOUND,
    detail={'msg': msg}
)

ErNOReferenceRowException = lambda msg: HTTPException(
    status_code=status.HTTP_409_CONFLICT,
    detail={'msg': msg}
)

ErrorChangingReservedDataException = lambda msg: HTTPException(
    status_code=status.HTTP_409_CONFLICT,
    detail={'msg': msg}
)

DoesNotFKErrorException = ErNOReferenceRowException

UserRegistrationErrorException = HTTPException(
    status_code=status.HTTP_409_CONFLICT,
    detail={'msg': 'Failed to register, please contact the administrator.'}
)

NotRegisteredUserException = HTTPException(
    status_code=status.HTTP_409_CONFLICT,
    detail={'msg': 'Not registered user.'}
)

UserNotAuthorizedException = HTTPException(
    status_code=status.HTTP_401_UNAUTHORIZED,
    detail={'msg': 'User is not authorized.'}
)

AccessDeniedException = HTTPException(
    status_code=status.HTTP_403_FORBIDDEN,
    detail={'msg': 'Access Denied.'}
)

LoginErrorException = lambda msg: HTTPException(
    status_code=status.HTTP_401_UNAUTHORIZED,
    detail={'msg': msg}
)

ErrorAddedUserInGroupException = HTTPException(
    status_code=status.HTTP_409_CONFLICT,
    detail={'msg': 'Error added user in group, group for added not found.'}
)
