import jwt
import datetime
from flask import request, jsonify, abort
from functools import wraps
from typing import Callable, Dict, Any
import logging

logger = logging.getLogger(__name__)

SECRET_KEY = 'YOUR_SECRET_KEY'
ALGORITHM = 'HS256'

def token_required(f: Callable) -> Callable:
    """
    Decorator to ensure that a valid JWT token is present in the request headers.
    Args:
        f (Callable): The route function to be protected.
    Returns:
        Callable: The decorated function.
    Raises:
        ValueError: If the token is missing or invalid.
    """
    @wraps(f)
    def decorated(*args, **kwargs):
        token = request.headers.get('Authorization')
        if not token:
            logger.error('Token is missing.')
            abort(401, description='Token is missing.')
        try:
            jwt.decode(token, SECRET_KEY, algorithms=[ALGORITHM])
        except jwt.ExpiredSignatureError:
            logger.error('Token has expired.')
            abort(401, description='Token has expired.')
        except jwt.InvalidTokenError as e:
            logger.error(f'Invalid token: {str(e)}')
            abort(401, description='Invalid token.')
        return f(*args, **kwargs)
    return decorated

def generate_token(user_id: int) -> str:
    """
    Generate a JWT token for the given user ID.
    Args:
        user_id (int): The user's ID for which the token is generated.
    Returns:
        str: The JWT token as a string.
    """
    payload = {
        'user_id': user_id,
        'exp': datetime.datetime.utcnow() + datetime.timedelta(hours=1)
    }
    return jwt.encode(payload, SECRET_KEY, algorithm=ALGORITHM).decode('utf-8')