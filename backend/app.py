# Flask app entry point. Create the app, register blueprints, run the server.
from flask import Flask
from flask_cors import CORS 
from database import init_db 

from routes.items import items_bp

app = Flask(__name__)
CORS(app)

init_db()

@app.route("/")
def home():
    return {
        "Message" : "Flask backend server is running"
    }

app.register_blueprint(items_bp)
if __name__ == '__main__':
    app.run(debug=True, port=5000)

