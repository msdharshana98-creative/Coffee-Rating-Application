from flask import Flask, render_template, jsonify
import sqlite3

app = Flask(__name__)

DATABASE = "coffee.db"


# Connect to database
def get_db():
    conn = sqlite3.connect(DATABASE)
    conn.row_factory = sqlite3.Row
    return conn


# Create database and coffee items
def init_db():
    conn = get_db()

    conn.execute("""
        CREATE TABLE IF NOT EXISTS items (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            name TEXT NOT NULL UNIQUE,
            votes INTEGER NOT NULL DEFAULT 0
        )
    """)

    count = conn.execute(
        "SELECT COUNT(*) FROM items"
    ).fetchone()[0]

    if count == 0:
        coffees = [
            ("Espresso", 0),
            ("Cappuccino", 0),
            ("Latte", 0),
            ("Americano", 0),
            ("Mocha", 0),
            ("Cold Coffee", 0)
        ]

        conn.executemany("""
            INSERT INTO items (name, votes)
            VALUES (?, ?)
        """, coffees)

    conn.commit()
    conn.close()


# Home page
@app.route("/")
def home():
    return render_template("index.html")


# GET all coffee items
@app.route("/items", methods=["GET"])
def get_items():

    conn = get_db()

    items = conn.execute("""
        SELECT id, name, votes
        FROM items
        ORDER BY votes DESC, id ASC
    """).fetchall()

    conn.close()

    return jsonify({
        "items": [dict(item) for item in items]
    })


# POST vote for a coffee
@app.route("/items/<int:item_id>/vote", methods=["POST"])
def vote(item_id):

    conn = get_db()

    cursor = conn.execute("""
        UPDATE items
        SET votes = votes + 1
        WHERE id = ?
    """, (item_id,))

    if cursor.rowcount == 0:
        conn.close()

        return jsonify({
            "error": "Coffee item not found"
        }), 404

    conn.commit()

    item = conn.execute("""
        SELECT id, name, votes
        FROM items
        WHERE id = ?
    """, (item_id,)).fetchone()

    conn.close()

    return jsonify({
        "message": "Vote added successfully",
        "item": dict(item)
    })


if __name__ == "__main__":
    init_db()
    app.run(debug=True)
