# PopX Frontend (React + Vite)

This project is a **React-based frontend application** built using **Vite**. It implements a simple user authentication flow including **Signup, Signin, and Account Settings pages** with modern UI design.

The application demonstrates **React routing, form validation, state management, and dynamic user data rendering**.

---

# Features

* User **Signup page** with validation
* User **Signin page**
* **Account Settings dashboard**
* Dynamic user data passed between pages using **React Router**
* Success popup after registration
* Responsive UI styled with **CSS**
* Built with **React + Vite for fast development**

---

# Tech Stack

* **React**
* **Vite**
* **React Router DOM**
* **JavaScript (ES6+)**
* **CSS**

---

# Project Structure

```
src
 ├── pages
 │   ├── signup.jsx
 │   ├── signin.jsx
 │   ├── account.jsx
 │   ├── signup.css
 │   ├── signin.css
 │   └── account.css
 │
 ├── App.jsx
 ├── App.css
 └── main.jsx
```

---

# Application Flow

```
Home Page
   ↓
Signup / Signin
   ↓
User Validation
   ↓
Success Popup
   ↓
Account Settings Page
```

User information is passed between pages using **React Router state**.

---

# Installation & Setup

Clone the repository:

```bash
git clone https://github.com/yourusername/popx-frontend.git
```

Navigate to the project folder:

```bash
cd popx-frontend
```

Install dependencies:

```bash
npm install
```

Start development server:

```bash
npm run dev
```

The application will run on:

```
http://localhost:5173
```

---

# Future Improvements

* Backend authentication integration
* Database connection for user storage
* JWT-based login system
* Improved UI animations and accessibility

---

# Author

Developed as a **React frontend assignment project** demonstrating authentication flow and UI implementation.
