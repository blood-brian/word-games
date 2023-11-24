from flask import jsonify


def routes(app):
    @app.route("/api/v1")
    def hello_world():
        return jsonify({"hello": "world"})
