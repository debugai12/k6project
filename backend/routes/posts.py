from flask import Blueprint, request, jsonify

posts_bp = Blueprint('posts', __name__)

# In-memory storage for posts
posts = []

@posts_bp.route('/api/posts', methods=['POST'])
def add_post():
    data = request.get_json()
    title = data.get('title')
    content = data.get('content')
    
    if not title or not content:
        return jsonify({'error': 'Title and content are required'}), 400
    
    post = {
        'id': len(posts) + 1,
        'title': title,
        'content': content
    }
    posts.append(post)
    return jsonify(post), 201

@posts_bp.route('/api/posts', methods=['GET'])
def get_posts():
    return jsonify(posts), 200