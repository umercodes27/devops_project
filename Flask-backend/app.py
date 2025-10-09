from flask import Flask, jsonify

app = Flask(__name__)

@app.route('/')
def home():
    return jsonify({"message": "Welcome to Flask Backend!"})

@app.route('/api/tasks')
def get_tasks():
    tasks = [
        {"id": 1, "title": "Build React Frontend", "completed": True},
        {"id": 2, "title": "Connect Flask Backend", "completed": False}
    ]
    return jsonify(tasks)

if __name__ == '__main__':
    app.run(host='0.0.0.0', port=5000)
