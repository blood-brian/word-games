from flask import Flask

from api.v1.routes import routes

app = Flask(__name__)

routes(app)
