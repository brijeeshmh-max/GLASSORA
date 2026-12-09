
from datetime import datetime, timedelta, timezone

import jwt
from fastapi import Depends, HTTPException, status
from fastapi.security import OAuth2PasswordBearer
from pwdlib import PasswordHash

from app.database import settings


# ---------- PASSWORD SECURITY ----------

password_hash = PasswordHash.recommended()

oauth2_scheme = OAuth2PasswordBearer(
    tokenUrl="/api/admin/login"
)

# JWT configuration
ALGORITHM = "HS256"
ACCESS_TOKEN_EXPIRE_MINUTES = 60


# ---------- VERIFY ADMIN PASSWORD ----------

def verify_admin_password(password: str) -> bool:
    return password_hash.verify(
        password,
        settings.admin_password_hash,
    )


# ---------- CREATE ACCESS TOKEN ----------

def create_access_token(username: str) -> str:
    expiration = datetime.now(timezone.utc) + timedelta(
        minutes=ACCESS_TOKEN_EXPIRE_MINUTES
    )

    payload = {
        "sub": username,
        "exp": expiration,
    }

    return jwt.encode(
        payload,
        settings.jwt_secret,
        algorithm=ALGORITHM,
    )


# ---------- VERIFY ACCESS TOKEN ----------

def get_current_admin(
    token: str = Depends(oauth2_scheme),
):
    credentials_error = HTTPException(
        status_code=status.HTTP_401_UNAUTHORIZED,
        detail="Invalid or expired admin session.",
        headers={"WWW-Authenticate": "Bearer"},
    )

    try:
        payload = jwt.decode(
            token,
            settings.jwt_secret,
            algorithms=[ALGORITHM],
        )

        username = payload.get("sub")

        if username != settings.admin_username:
            raise credentials_error

        return username

    except jwt.InvalidTokenError:
        raise credentials_error
