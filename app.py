from flask import Flask, render_template, request, redirect, url_for, session

app = Flask("My Lola's Fresh & Yummy Suman")

# Change this to your own secret random text
app.secret_key = "lolas-secret-key-2026"

# ADMIN LOGIN
ADMIN_USERNAME = "lola"
ADMIN_PASSWORD = "123"


# Store orders while the app is running
orders = []


@app.route("/")
def home():
    return render_template("index.html")


# =========================
# ORDER PAGE
# =========================

@app.route("/order", methods=["GET", "POST"])
def order():

    if request.method == "POST":

        new_order = {
            "name": request.form.get("name"),
            "phone": request.form.get("phone"),
            "address": request.form.get("address"),
            "suman": request.form.get("suman"),
            "quantity": request.form.get("quantity"),
            "notes": request.form.get("notes")
        }

        orders.append(new_order)

        return redirect(url_for("order_success"))

    return render_template("order.html")


# =========================
# ORDER SUCCESS
# =========================

@app.route("/order-success")
def order_success():

    return """
    <!DOCTYPE html>
    <html>
    <head>
        <title>Order Received</title>
        <style>
            body {
                font-family: Arial, sans-serif;
                background: #fff5df;
                text-align: center;
                padding: 80px 20px;
                color: #4b2b1d;
            }

            .box {
                max-width: 500px;
                margin: auto;
                background: white;
                padding: 40px;
                border-radius: 25px;
                box-shadow: 0 10px 30px rgba(0,0,0,.12);
            }

            h1 {
                color: #7a421f;
            }

            a {
                display: inline-block;
                margin-top: 20px;
                padding: 12px 25px;
                background: #a85d1c;
                color: white;
                text-decoration: none;
                border-radius: 25px;
            }
        </style>
    </head>

    <body>

        <div class="box">

            <h1>❤️ Thank You!</h1>

            <p>Your order has been received.</p>

            <p>
                My Lola's Fresh & Yummy Suman
                will check your order soon.
            </p>

            <a href="/">Back to My Lola's Suman</a>

        </div>

    </body>
    </html>
    """


# =========================
# ADMIN LOGIN
# =========================

@app.route("/admin", methods=["GET", "POST"])
def admin():

    # Already logged in?
    if session.get("admin_logged_in"):
        return render_template("admin.html", orders=orders)

    # Login submitted
    if request.method == "POST":

        username = request.form.get("username")
        password = request.form.get("password")

        if username == ADMIN_USERNAME and password == ADMIN_PASSWORD:

            session["admin_logged_in"] = True

            return redirect(url_for("admin"))

        return render_template(
            "admin_login.html",
            error="Wrong username or password."
        )

    return render_template("admin_login.html")


# =========================
# ADMIN LOGOUT
# =========================

@app.route("/admin/logout")
def admin_logout():

    session.pop("admin_logged_in", None)

    return redirect(url_for("admin"))


if __name__ == "__main__":
    app.run(debug=True)