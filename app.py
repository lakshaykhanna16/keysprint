from flask import Flask, render_template, jsonify, request
import random

from passage_data import passages

app = Flask(__name__)


@app.route("/")
def home():
    return render_template("index.html")


@app.route("/test")
def test():
    return render_template("test.html")


@app.route("/api/passages/random")
def random_passage():
    duration = request.args.get("duration", default=30, type=int)

    if duration not in passages:
        return jsonify({"error": "Invalid duration"}), 400

    passage = random.choice(passages[duration]).split()

    passage = " ".join(passage)
    return jsonify({"passage": passage})


@app.route("/about")
def about():
    return render_template("about.html")


@app.route("/contact")
def contact():
    return render_template("contact.html")


@app.errorhandler(404)
def page_not_found(error):
    return render_template("404.html"), 404


if __name__ == "__main__":
    app.run(debug=True)