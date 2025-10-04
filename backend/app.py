from flask import Flask
from flask import jsonify
from flask_cors import CORS
from routes.auth import login, logout
from routes.home import home
from routes.posts import add_post, get_posts

app = Flask(__name__)
CORS(app)

# In-memory storage for users and posts
users = {}
posts = []

@app.route('/')
def index():
    return home()

@app.route('/api/login', methods=['POST'])
def login_route():
    return login()

@app.route('/api/logout', methods=['POST'])
def logout_route():
    return logout()

@app.route('/api/posts', methods=['GET'])
def get_posts_route():
    return jsonify(posts)

@app.route('/api/posts', methods=['POST'])
def add_post_route():
    return add_post()

if __name__ == '__main__':
    app.run(debug=True, host='0.0.0.0')