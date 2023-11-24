from flask import jsonify

from .service import synonyms


def routes(app):
    @app.route("/api/v1/synonyms/<word>")
    def hello_world(word):
        return jsonify(synonyms(word))
