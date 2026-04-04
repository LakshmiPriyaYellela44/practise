import unittest
from unittest.mock import patch
from auth.authentication import generate_token, token_required

class TestAuthentication(unittest.TestCase):
    def test_generate_token_returns_valid_token(self):
        """
        Test that generate_token returns a valid JWT token.
        """
        token = generate_token(1)
        self.assertTrue(isinstance(token, str), 'Token should be a string.')
        self.assertTrue(len(token) > 0, 'Token should not be empty.')
    def test_token_required_decorator_valid_token(self):
        """
        Test that the token_required decorator allows access with a valid token.
        """
        with patch('auth.authentication.jwt.decode') as mock_decode:
            mock_decode.return_value = {'user_id': 1}
            @token_required
            def protected_route():
                return 'Access granted'
            self.assertEqual(protected_route(), 'Access granted', 'Access should be granted with a valid token.')
    def test_token_required_decorator_invalid_token_raises(self):
        """
        Test that the token_required decorator raises an exception with an invalid token.
        """
        with patch('auth.authentication.abort') as mock_abort:
            mock_abort.side_effect = Exception('Invalid token')
            @token_required
            def protected_route():
                return 'Access denied'
            with self.assertRaises(Exception) as context:
                protected_route()
            self.assertIn('Invalid token', str(context.exception))