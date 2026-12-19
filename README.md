# Coffee-Rating-Application
A coffee voting web application built with Python Flask and SQLite where users can vote for their favorite coffee, view vote counts, and see the leading coffee.
Coffee Rating Application

Project Description

Coffee Rating Application is a web-based voting application developed using Python Flask and SQLite. Users can vote for their favorite coffee, and every vote is stored in the database.

Features

- Display 6 coffee items
- Vote for favorite coffee
- Store votes in SQLite database
- Update vote count after each vote
- Sort coffees by vote count
- Highlight the leading coffee
- Return 404 for unavailable coffee items
- Responsive website design

Technologies Used

- Python
- Flask
- SQLite
- HTML
- CSS
- JavaScript

API Endpoints

- GET "/items" - Display all coffee items.
- POST "/items/<id>/vote" - Add one vote to a coffee.

Installation and Setup

1. Install Python.

2. Install Flask:
   
   "pip install -r requirements.txt"

3. Run the application:
   
   "python app.py"

4. Open your browser:
   
   "http://127.0.0.1:5000"

Database

SQLite is used to store coffee names and vote counts.

Conclusion

This project demonstrates database operations, API development, voting functionality, and responsive web design using Python Flask.
