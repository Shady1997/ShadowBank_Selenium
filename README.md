# 💳 Mobile Banking Dashboard (Frontend)

A modern React-based frontend application built for managing users, bank accounts, and transactions. This UI integrates with the Spring Boot backend [Mobile Banking API](https://www.linkedin.com/in/shady-ahmed97/), offering full CRUD capabilities, responsive design, and developer-friendly features.

---

## 🧩 Features

### 👤 User Management
- Create new users (username, email, full name, password, phone number)
- Search users by username
- View and delete users
- Display creation timestamps

### 🏦 Account Management
- Create bank accounts: account number, type (Savings, Checking, Credit), status, credit limit, balance
- View all accounts
- Search accounts by account number or user
- Display user details from linked user object

### 💸 Transaction Management
- Create transactions (Deposit, Withdrawal, Transfer, Payment)
- Includes fee and transaction status (Pending, Completed, Failed, Cancelled)
- Search by reference or account
- Displays source and destination accounts

### 🎨 UI & UX
- Tailwind CSS design
- Responsive layout (desktop & mobile)
- Color-coded status badges
- Notifications for success/error
- Loading states for async actions
- Tabbed navigation for easy use

---

## 🏗️ Project Structure

banking-frontend/
├── public/
├── src/
│ ├── App.jsx # Main application logic
│ ├── index.css # Tailwind CSS setup
│ └── main.jsx # React entry point
├── index.html # Root HTML
├── package.json
├── tailwind.config.js
├── vite.config.js


---

## ⚙️ Setup Instructions

### 1. Backend Setup (Spring Boot)
Ensure the backend is running locally at:
http://localhost:8083


If using Spring Security or any other CORS-sensitive middleware, add this configuration:

**`src/main/java/org/banking/config/CorsConfig.java`**
```java
@Configuration
public class CorsConfig {
    @Bean
    public CorsFilter corsFilter() {
        CorsConfiguration config = new CorsConfiguration();
        config.setAllowCredentials(true);
        config.setAllowedOrigins(Arrays.asList("http://localhost:5173", "http://localhost:3000"));
        config.setAllowedHeaders(Arrays.asList("Origin", "Content-Type", "Accept", "Authorization"));
        config.setExposedHeaders(Arrays.asList("Authorization", "Content-Type"));
        config.setAllowedMethods(Arrays.asList("GET", "POST", "PUT", "DELETE", "OPTIONS"));
        
        UrlBasedCorsConfigurationSource source = new UrlBasedCorsConfigurationSource();
        source.registerCorsConfiguration("/**", config);
        return new CorsFilter(source);
    }
}

2. Frontend Setup
# Create frontend project using Vite
npm create vite@latest banking-frontend -- --template react
cd banking-frontend

# Install dependencies
npm install
npm install lucide-react
npm install -D tailwindcss postcss autoprefixer
npx tailwindcss init -p

3. File Configuration
package.json
(Pre-configured by Vite, ensure this is included)

{
  "name": "banking-frontend",
  "version": "1.0.0",
  "scripts": {
    "dev": "vite",
    "build": "vite build",
    "preview": "vite preview"
  },
  "dependencies": {
    "react": "^18.2.0",
    "react-dom": "^18.2.0",
    "lucide-react": "^0.263.1"
  },
  "devDependencies": {
    "@vitejs/plugin-react": "^4.0.3",
    "autoprefixer": "^10.4.14",
    "postcss": "^8.4.27",
    "tailwindcss": "^3.3.3",
    "vite": "^4.4.5"
  }
}

tailwind.config.js
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {},
  },
  plugins: [],
}

src/index.css
@tailwind base;
@tailwind components;
@tailwind utilities;

src/main.jsx

import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App.jsx';
import './index.css';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);

index.html
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Mobile Banking Dashboard</title>
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/src/main.jsx"></script>
  </body>
</html>

🚀 Running the Project
🔁 Start the Backend

# Maven
mvn spring-boot:run

# OR Gradle
./gradlew bootRun

Verify it's running at http://localhost:8083

🧑‍💻 Start the Frontend
- npm install
- npm install lucide-react
- npm install -D tailwindcss postcss autoprefixer
- npx tailwindcss init -p
- npm run dev

Frontend will start at : http://localhost:5173/


🌐 API Endpoints Overview
Users

POST /api/users

GET /api/users

GET /api/users/{id}

GET /api/users/username/{username}

DELETE /api/users/{id}

Accounts

POST /api/accounts

GET /api/accounts

GET /api/accounts/user/{userId}

GET /api/accounts/number/{accountNumber}

DELETE /api/accounts/{id}

Transactions

POST /api/transactions

GET /api/transactions

GET /api/transactions/account/{accountId}

GET /api/transactions/reference/{reference}


🛠 Future Enhancements (Ideas)

🔐 JWT authentication & login flow

📊 Dashboard with graphs and charts

🧾 PDF or CSV export

🌓 Dark mode toggle

🔎 Advanced filtering & pagination

✅ Client-side form validation

📱 PWA Support


📄 License

This project is open-source and licensed under the MIT License.

## 👨‍💻 Author
### Shady Ahmed
📆 Date: September 27, 2025
🔗 LinkedIn Profile ()