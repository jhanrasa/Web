from flask import Flask, jsonify
from flask_cors import CORS

app = Flask(__name__)
CORS(app)  # Enable CORS for all routes

# Mock Data
clients = [
    {"id": 1, "name": "Alice Johnson", "email": "alice.j@example.com", "status": "Active", "date_joined": "2024-01-15"},
    {"id": 2, "name": "Bob Smith", "email": "bob.smith@example.com", "status": "Pending", "date_joined": "2024-02-10"},
    {"id": 3, "name": "Charlie Brown", "email": "charlie.b@example.com", "status": "Inactive", "date_joined": "2023-11-20"},
    {"id": 4, "name": "Diana Ross", "email": "diana.r@example.com", "status": "Active", "date_joined": "2024-03-05"},
    {"id": 5, "name": "Edward Norton", "email": "ed.norton@example.com", "status": "Active", "date_joined": "2024-03-12"}
]

employees = [
    {"id": 101, "name": "John Doe", "role": "Software Engineer", "department": "Tech", "salary": "$95,000"},
    {"id": 102, "name": "Jane Doe", "role": "Product Manager", "department": "Product", "salary": "$110,000"},
    {"id": 103, "name": "Samuel L. Jackson", "role": "Security Officer", "department": "Operations", "salary": "$85,000"},
    {"id": 104, "name": "Emma Watson", "role": "UX Designer", "department": "Design", "salary": "$92,000"},
    {"id": 105, "name": "Morgan Freeman", "role": "President", "department": "Executive", "salary": "$250,000"}
]

@app.route('/api/clients', methods=['GET'])
def get_clients():
    return jsonify(clients)

@app.route('/api/employees', methods=['GET'])
def get_employees():
    return jsonify(employees)

@app.route('/')
def home():
    return "Web Report API is running."

if __name__ == '__main__':
    app.run(port=5000, debug=True)
