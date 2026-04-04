# API Authentication Module

This module handles JWT-based authentication for API access, ensuring that only authorized requests can interact with the protected routes.

## Setup Instructions
1. Install dependencies: `pip install flask jwt`
2. Set your secret key in the `authentication.py` file.
3. Import and use `token_required` decorator on protected routes.

## Usage
Use the `generate_token` function to create a token when a user logs in. Protect API routes using the `token_required` decorator, which requires a valid JWT token in the request headers.

## Running the Application
Run the application using Flask's development server: `flask run`

## API Endpoints
- `/login`: Authenticate user and return JWT token
- Protected routes: Use `@token_required` to secure access

## Common Issues
- Token expiration: Ensure the token expiration time suits your application's needs.
- Invalid tokens: Handle cases where tokens are invalid or expired gracefully.

## Contributing
Contributions to improve the authentication mechanisms or any other part of the application are welcome.