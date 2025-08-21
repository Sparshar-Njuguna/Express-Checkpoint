# Working Hours Web App

This project is a Node.js web application built with Express. It includes three pages—Home, Our Services, and Contact Us—and is only accessible during working hours (Monday to Friday, 9am to 5pm).

## 📂 Project Structure

working-hours-app/ ├── app.js ├── middleware/ │   └── workingHours.js ├── public/ │   └── styles.css ├── views/ │   ├── home.html │   ├── services.html │   └── contact.html ├── package.json


## 🚀 Features

- 🕒 **Time-based access control**: Custom middleware restricts access outside working hours.
- 🧭 **Navigation bar**: Each page includes links to Home, Services, and Contact.
- 🎨 **CSS styling**: Pages are styled using a shared stylesheet.
- ⚙️ **Express routing**: Routes are handled cleanly and efficiently.

## 🛠 How to Run

1. Clone the repo and navigate to the project folder.
2. Install dependencies:
   ```bash
   npm install

   - Start the server:
node app.js

node app.js
- Visit http://localhost:3000 in your browser.
Note: If accessed outside working hours, the app will display a message instead of the pages.🧼 Notes- All credentials and sensitive data have been excluded.
- No template engine was used—HTML files are served directly.
- This project was built as part of a bootcamp checkpoint to demonstrate Express routing, middleware, and static file serving
