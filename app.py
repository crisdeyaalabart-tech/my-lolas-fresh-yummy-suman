from flask import Flask, render_template

app = Flask("My Lola's Fresh & Yummy Suman")


@app.route("/")
def home():
    return render_template("index.html")


@app.route("/order")
def order():
    return render_template("order.html")


if __name__ == "__main__":
    app.run(debug=True)
    