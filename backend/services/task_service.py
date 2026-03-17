from models.task import Task, db

class TaskService:
    @staticmethod
    def get_user_tasks(user_id):
        return Task.query.filter_by(user_id=user_id).all()

    @staticmethod
    def create_task(user_id, data):
        task = Task(
            title=data['title'],
            description=data.get('description'),
            user_id=user_id
        )
        db.session.add(task)
        db.session.commit()
        return task

    @staticmethod
    def get_task_by_id(task_id, user_id):
        return Task.query.filter_by(id=task_id, user_id=user_id).first()

    @staticmethod
    def update_task(task, data):
        task.title = data.get('title', task.title)
        task.description = data.get('description', task.description)
        task.status = data.get('status', task.status)
        db.session.commit()
        return task

    @staticmethod
    def delete_task(task):
        db.session.delete(task)
        db.session.commit()
        return True
