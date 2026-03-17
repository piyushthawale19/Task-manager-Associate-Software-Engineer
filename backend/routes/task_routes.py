from flask import Blueprint, request, jsonify
from flask_jwt_extended import jwt_required, get_jwt_identity
from services.task_service import TaskService
from schemas.task_schema import TaskSchema
from marshmallow import ValidationError

task_bp = Blueprint('tasks', __name__)
task_schema = TaskSchema()
tasks_schema = TaskSchema(many=True)

@task_bp.route('', methods=['GET'])
@jwt_required()
def get_tasks():
    user_id = get_jwt_identity()
    tasks = TaskService.get_user_tasks(user_id)
    return jsonify(tasks_schema.dump(tasks)), 200

@task_bp.route('', methods=['POST'])
@jwt_required()
def create_task():
    user_id = get_jwt_identity()
    try:
        data = task_schema.load(request.json)
    except ValidationError as err:
        return jsonify(err.messages), 400

    task = TaskService.create_task(user_id, data)
    return jsonify(task_schema.dump(task)), 201

@task_bp.route('/<int:task_id>', methods=['GET'])
@jwt_required()
def get_task(task_id):
    user_id = get_jwt_identity()
    task = TaskService.get_task_by_id(task_id, user_id)
    if not task:
        return jsonify({"error": "Task not found"}), 404
    return jsonify(task_schema.dump(task)), 200

@task_bp.route('/<int:task_id>', methods=['PUT'])
@jwt_required()
def update_task(task_id):
    user_id = get_jwt_identity()
    task = TaskService.get_task_by_id(task_id, user_id)
    if not task:
        return jsonify({"error": "Task not found"}), 404

    try:
        data = task_schema.load(request.json, partial=True)
    except ValidationError as err:
        return jsonify(err.messages), 400

    updated_task = TaskService.update_task(task, data)
    return jsonify(task_schema.dump(updated_task)), 200

@task_bp.route('/<int:task_id>', methods=['DELETE'])
@jwt_required()
def delete_task(task_id):
    user_id = get_jwt_identity()
    task = TaskService.get_task_by_id(task_id, user_id)
    if not task:
        return jsonify({"error": "Task not found"}), 404

    TaskService.delete_task(task)
    return jsonify({"message": "Task deleted"}), 200
