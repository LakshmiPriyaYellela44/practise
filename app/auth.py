import logging
from flask import Flask, request, jsonify, abort
import jwt
from datetime import datetime, timedelta
from werkzeug.security import generate_password_hash, check_password_hash

app = Flask(__name__)
logger = logging.getLogger(__name__)

SECRET_KEY = 'YOUR_SECRET_KEY'
ALGORITHM = 'HS256'

def create_token(user_id: int) -> str:
    """Generate a JWT token for authenticated users."""
    try:
        payload = {
            'user_id': user_id,
            'exp': datetime.utcnow() + timedelta(days=1)
        }
        token = jwt.encode(payload, SECRET_KEY, algorithm=ALGORITHM)
        logger.info(f'Token created for user_id {user_id}')
        return token
    except Exception as e:
        logger.error(f'Error creating token: {str(e)}')
        raise

def verify_token(token: str) -> int:
    """Verify the JWT token and return the user ID."""
    try:
        payload = jwt.decode(token, SECRET_KEY, algorithms=[ALGORITHM])
        logger.info(f'Token verified for user_id {payload['user_id']}')
        return payload['user_id']
    except jwt.ExpiredSignatureError:
        logger.error('Token expired')
        abort(401, description='Token expired')
    except jwt.InvalidTokenError:
        logger.error('Invalid token')
        abort(401, description='Invalid token')

@app.route('/login', methods=['POST'])
def login():
    email = request.json.get('email')
    password = request.json.get('password')
    if not email or not password:
        logger.error('Email or password not provided')
        abort(400, description='Email and password are required')
    # Assuming user lookup and password verification:
    user_id = 1  # Placeholder for actual user ID
    if not check_password_hash('stored_hash', password):
        logger.error('Invalid credentials')
        abort(401, description='Invalid credentials')
    token = create_token(user_id)
    return jsonify({'token': token}), 200

@app.route('/protected', methods=['GET'])
def protected():
    token = request.headers.get('Authorization')
    if not token:
        logger.error('No token provided')
        abort(401, description='Token required')
    user_id = verify_token(token)
    return jsonify({'message': f'Access granted for user_id {user_id}'}), 200

if __name__ == '__main__':
    app.run(debug=True)