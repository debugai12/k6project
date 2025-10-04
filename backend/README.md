# User System Application Backend

This is the backend for the User System Application built using Flask. It provides a simple user authentication system and allows users to create and view posts.

## Setup Instructions

1. **Clone the repository:**
   ```
   git clone <repository-url>
   cd user-system-app/backend
   ```

2. **Install dependencies:**
   Make sure you have Python and pip installed. Then run:
   ```
   pip install -r requirements.txt
   ```

3. **Run the application:**
   You can start the Flask application by running:
   ```
   python app.py
   ```

   The application will be available at `http://127.0.0.1:5000`.

## API Endpoints

### Authentication

- **POST /api/login**
  - Request body: `{ "email": "user@example.com", "password": "yourpassword" }`
  - Response: `{ "message": "Login successful" }`

- **POST /api/logout**
  - Response: `{ "message": "Logout successful" }`

### Posts

- **GET /api/posts**
  - Response: `[ { "id": 1, "content": "Post content" }, ... ]`

- **POST /api/posts**
  - Request body: `{ "content": "New post content" }`
  - Response: `{ "message": "Post added successfully" }`

## Directory Structure

- `app.py`: Entry point of the Flask application.
- `models.py`: Defines the data models for users and posts.
- `routes/`: Contains route handlers for authentication and posts.
- `requirements.txt`: Lists the required Python packages.

## Performance Testing

Performance tests are located in the `performance/k6` directory. You can run the tests using k6 to evaluate the performance of the API endpoints.