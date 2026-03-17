import pytest
from app import create_app
from models import db, User, Task

@pytest.fixture
def app():
    app = create_app()
    app.config.update({
        "TESTING": True,
        "SQLALCHEMY_DATABASE_URI": "sqlite:///:memory:"
    })

    with app.app_context():
        db.create_all()
        yield app
        db.drop_all()

@pytest.fixture
def client(app):
    return app.test_client()

def test_user_registration(client):
    response = client.post('/api/auth/register', json={
        "username": "testuser",
        "email": "test@example.com",
        "password": "password123"
    })
    if response.status_code != 201:
        print("Register failed:", response.get_data(as_text=True))
    assert response.status_code == 201
    assert response.get_json()['message'] == "User registered successfully"

def test_user_login(client):
    # Register first
    client.post('/api/auth/register', json={
        "username": "testuser",
        "email": "test@example.com",
        "password": "password123"
    })
    
    response = client.post('/api/auth/login', json={
        "username": "testuser",
        "password": "password123"
    })
    assert response.status_code == 200
    data = response.get_json()
    assert 'access_token' in data
    assert data['user']['username'] == "testuser"

def test_create_task(client):
    # Register and login
    client.post('/api/auth/register', json={
        "username": "testuser",
        "email": "test@example.com",
        "password": "password123"
    })
    login_res = client.post('/api/auth/login', json={
        "username": "testuser",
        "password": "password123"
    })
    token = login_res.get_json()['access_token']
    
    headers = {"Authorization": f"Bearer {token}"}
    response = client.post('/api/tasks', json={
        "title": "Test Task",
        "description": "Test Description"
    }, headers=headers)
    
    if response.status_code != 201:
        print("Create task failed:", response.get_data(as_text=True))
    assert response.status_code == 201
    assert response.get_json()['title'] == "Test Task"
