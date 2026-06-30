from flask import Flask, jsonify, request
from flask_cors import CORS
from data import events

app = Flask(__name__, static_folder="client", static_url_path="")
CORS(app)

@app.route("/", methods=["GET"])
def welcome():
    return jsonify({"message": "Welcome to my page"}), 200

@app.route("/events", methods=["GET"])
def get_events():
    return jsonify(events)

@app.route("/events", methods=["POST"])
def add_event():
    data = request.get_json()
    if not data or "title" not in data:
        return jsonify({"error": "Title is required"}), 400

    new_id = max([e["id"] for e in events], default=0) + 1
    new_event = {"id": new_id, "title": data["title"]}
    events.append(new_event)
    return jsonify(new_event), 201

@app.route("/events/<int:id>", methods= ["DELETE"])
def delete_event(id):
    data = request.get_json()
    global events
    event = next((e for e in events if e["id"] == id), None)
    if not events:
        return ("Event not Found "), 404
    events = [ e for e in events if e["e"] != id]
    return ("Event deleted ", 204)
    

if __name__ == "__main__":
    app.run(debug=True)
