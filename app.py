
from flask import Flask, render_template

app = Flask(__name__)
app.secret_key = "placify-development-secret"

@app.route("/")
def home():
    return render_template("login.html")

@app.route("/register")
def register():
    return render_template("register.html")

if __name__ == "__main__":
    app.run(debug=True)
