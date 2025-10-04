# User System Application

This project implements a simple user system using Flask for the backend and React Native for the frontend. It allows users to log in, view a home page, add and view posts, and log out.

## Project Structure

```
user-system-app
├── backend
│   ├── app.py
│   ├── models.py
│   ├── routes
│   │   ├── auth.py
│   │   ├── home.py
│   │   └── posts.py
│   ├── requirements.txt
│   └── README.md
├── frontend
│   ├── App.js
│   ├── components
│   │   ├── Login.js
│   │   ├── Home.js
│   │   ├── PostList.js
│   │   └── AddPost.js
│   ├── package.json
│   └── README.md
├── performance
│   ├── k6
│   │   └── user-system-test.js
│   └── README.md
└── README.md
```

## Backend Setup

1. Navigate to the `backend` directory.
2. Install the required dependencies using:
   ```
   pip install -r requirements.txt
   ```
3. Run the Flask application:
   ```
   python app.py
   ```

## Frontend Setup

1. Navigate to the `frontend` directory.
2. Install the required dependencies using:
   ```
   npm install
   ```
3. Run the React Native application:
   ```
   npm start
   ```

## Performance Testing

1. Navigate to the `performance/k6` directory.
2. Run the k6 tests using:
   ```
   k6 run user-system-test.js
   ```

## Features

- User authentication (login/logout)
- Home page with a welcome message
- Ability to add and view posts
- Performance testing with k6

## License

This project is licensed under the MIT License.