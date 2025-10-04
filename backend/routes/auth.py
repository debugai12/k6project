from flask import Blueprint, request, jsonify

auth_bp = Blueprint('auth', __name__)

users = {
    "user@example.com": "password123",      # Existing user
    "test@example.com": "password123"       # Add test user for k6
}

@auth_bp.route('/api/login', methods=['POST'])
def login():
    data = request.json
    email = data.get('email')
    password = data.get('password')

    if email in users and users[email] == password:
        # Return a dummy token for testing
        return jsonify({"message": "Login successful", "token": "dummy-token"}), 200
    return jsonify({"message": "Invalid email or password"}), 401

@auth_bp.route('/api/logout', methods=['POST'])
def logout():
    return jsonify({"message": "Logout successful"}), 200