# Frontend README.md

# User System App - Frontend

This is the frontend part of the User System App, built using React Native. It provides a user interface for users to log in, view posts, add new posts, and log out.

## Getting Started

To get started with the frontend, follow these steps:

1. **Clone the repository:**
   ```
   git clone <repository-url>
   cd user-system-app/frontend
   ```

2. **Install dependencies:**
   ```
   npm install
   ```

3. **Run the application:**
   ```
   npm start
   ```

   This will start the React Native development server. You can then run the app on an emulator or a physical device.

## Components

- **Login**: A component for user authentication. It allows users to enter their email and password to log in.
- **Home**: The main component that displays a welcome message, a form to add new posts, and a list of existing posts.
- **PostList**: A component that fetches and displays all posts from the backend.
- **AddPost**: A component that provides a form for users to create new posts.

## API Integration

The frontend communicates with the backend API for user authentication and post management. Ensure that the backend is running before using the frontend.

## Performance Testing

Performance tests are defined in the `performance/k6/user-system-test.js` file. You can run these tests to evaluate the performance of the API endpoints.

## License

This project is licensed under the MIT License.