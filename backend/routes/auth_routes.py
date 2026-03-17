from flask import Blueprint, request, jsonify
from flask_jwt_extended import jwt_required, get_jwt_identity
from services.auth_service import AuthService
from schemas.user_schema import UserSchema, LoginSchema
from marshmallow import ValidationError

auth_bp = Blueprint('auth', __name__)
user_schema = UserSchema()
login_schema = LoginSchema()

@auth_bp.route('/register', methods=['POST'])
def register():
    try:
        data = user_schema.load(request.json)
    except ValidationError as err:
        return jsonify(err.messages), 400

    result, status = AuthService.register_user(
        data['username'],
        data['email'],
        data['password']
    )
    return jsonify(result), status

@auth_bp.route('/login', methods=['POST'])
def login():
    try:
        data = login_schema.load(request.json)
    except ValidationError as err:
        return jsonify(err.messages), 400

    result, status = AuthService.login_user(
        data['username'],
        data['password']
    )
    return jsonify(result), status
@auth_bp.route('/refresh', methods=['POST'])
@jwt_required(refresh=True)
def refresh():
    user_id = get_jwt_identity()
    result, status = AuthService.refresh_user(user_id)
    return jsonify(result), status
