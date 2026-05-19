from flask import Flask, render_template, request
import socket
from urllib.parse import urlparse

app = Flask(__name__)

@app.route("/", methods=["GET", "POST"])
def home():

    result = ""

    if request.method == "POST":

        url = request.form["url"]

        try:
            parsed_url = urlparse(url)

            domain = parsed_url.netloc

            socket.gethostbyname(domain)

            result = "✅ Domain Exists and Appears Safe"

        except:
            result = "⚠ Invalid or Suspicious Domain"

    return render_template("index.html", result=result)


@app.route("/login")
def login():
    return render_template("login.html")


if __name__ == "__main__":
    app.run(debug=True)