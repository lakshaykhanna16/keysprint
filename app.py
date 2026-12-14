from flask import Flask, render_template, jsonify
import random

app = Flask(__name__)

passages = [
    "The secret of getting ahead is getting started.",
    "Success is the sum of small efforts repeated every day.",
    "Focus on progress rather than perfection.",
    "Great things are done by a series of small things brought together.",
    "Believe you can and you are halfway there."
]


@app.route("/")
def home():
    return render_template("index.html")


@app.route("/test")
def test():
    return render_template("test.html")

@app.route("/api/passages/random")
def random_passage():
    passage = random.choice(passages)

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