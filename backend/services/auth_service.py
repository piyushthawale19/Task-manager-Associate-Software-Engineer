import logging
from flask_jwt_extended import create_access_token, create_refresh_token
from models.user import User, db

logger = logging.getLogger(__name__)

class AuthService:
    @staticmethod
    def register_user(username, email, password):
        if User.query.filter_by(username=username).first():
            logger.warning(f"Registration failed: Username '{username}' already exists")
            return {"error": "Username already exists"}, 400
        if User.query.filter_by(email=email).first():
            logger.warning(f"Registration failed: Email '{email}' already exists")
            return {"error": "Email already exists"}, 400

        user = User(username=username, email=email)
        user.set_password(password)
        db.session.add(user)
        db.session.commit()
        logger.info(f"User '{username}' registered successfully")
        return {"message": "User registered successfully"}, 201

    @staticmethod
    def login_user(username, password):
        user = User.query.filter_by(username=username).first()
        if not user or not user.check_password(password):
            logger.warning(f"Failed login attempt for username '{username}'")
            return {"error": "Invalid username or password"}, 401
        
        logger.info(f"User '{username}' logged in successfully")

        access_token = create_access_token(identity=str(user.id))
        refresh_token = create_refresh_token(identity=str(user.id))
        return {
            "access_token": access_token,
            "refresh_token": refresh_token,
            "user": {
                "id": user.id,
                "username": user.username,
                "email": user.email
            }
        }, 200

    @staticmethod
    def refresh_user(user_id):
        new_access_token = create_access_token(identity=str(user_id))
        return {"access_token": new_access_token}, 200
