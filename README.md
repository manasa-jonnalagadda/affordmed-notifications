# 🔔 AffordMed Notifications Dashboard

[![Next.js](https://img.shields.io/badge/Next.js-15-black?style=for-the-badge&logo=next.js)](https://nextjs.org/)
[![Material UI](https://img.shields.io/badge/Material--UI-007FFF?style=for-the-badge&logo=mui&logoColor=white)](https://mui.com/)
[![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)

A high-performance, aesthetically pleasing notification management system built for **AffordMed**. This application provides a seamless interface for monitoring real-time updates, featuring advanced filtering, secure authentication, and a modern dark-themed user experience.

---

## 🚀 Features

- **🎯 Intelligent Filtering**: Quickly sort through notifications by category (Events, Placements, Results, External) to stay focused on what matters.
- **🌓 Modern Dark UI**: A custom-designed Material UI theme optimized for long-term productivity and visual comfort.
- **📱 Fully Responsive**: Optimized for every device, from high-resolution monitors to mobile screens.
- **🔐 Secure Proxy Architecture**: Implements a Next.js API proxy to handle complex authentication flows (OAuth2-style) securely on the server side.
- **⚡ Performance First**: Optimized for speed with efficient state management and dynamic pagination.
- **🆕 Real-time Status**: Visual indicators for "New" vs. "Viewed" notifications with interactive hover effects.

---

## 🛠️ Tech Stack

| Layer | Technology |
|---|---|
| **Frontend** | React 19, Next.js 15 (App Router) |
| **Styling** | Material UI (MUI), Emotion, CSS-in-JS |
| **Language** | TypeScript |
| **Icons** | Material Design Icons |
| **API** | Next.js API Routes (Backend-for-Frontend pattern) |

---

## 📂 Project Structure

```text
affordmed-frontend/
├── app/
│   ├── api/                # Backend API Routes (Server-side proxy)
│   │   └── notifications/  # Secure notification fetching & auth
│   ├── layout.tsx          # Root layout & providers
│   ├── page.tsx            # Main Dashboard interface (MUI Components)
│   └── globals.css         # Custom design tokens
├── public/                 # Static assets
├── .env.local              # Environment configuration
└── tsconfig.json           # TypeScript configuration
```

---

## ⚙️ Setup & Installation

### Prerequisites
- Node.js 18.x or higher
- npm or yarn

### 1. Clone the repository
```bash
git clone https://github.com/manasa-jonnalagadda/affordmed-notifications.git
cd affordmed-notifications
```

### 2. Configure Environment Variables
Create a `.env.local` file in the root directory and add your credentials:
```env
NEXT_PUBLIC_CLIENT_ID=your_id
NEXT_PUBLIC_CLIENT_SECRET=your_secret
NEXT_PUBLIC_EMAIL=your_email
NEXT_PUBLIC_NAME=your_name
NEXT_PUBLIC_ROLL=your_roll
NEXT_PUBLIC_ACCESS_CODE=your_access_code
```

### 3. Install Dependencies
```bash
npm install
```

### 4. Run Development Server
```bash
npm run dev
```
Navigate to [http://localhost:3000](http://localhost:3000) to see the application in action.

---

## 🛡️ Architecture & Design Decisions

### **Backend-for-Frontend (BFF) Pattern**
The application uses Next.js API routes as a proxy layer. This approach ensures:
- **Security**: Sensitive credentials and API tokens never reach the client-side.
- **Abstraction**: Complex authentication handshakes with the external Evaluation Service are handled on the server.
- **Efficiency**: The frontend receives only the cleaned, necessary data.

### **State Management & UI**
- **Material UI**: Chosen for its robust component library and excellent accessibility (a11y) standards.
- **Custom Theming**: Developed a bespoke dark theme using the `ThemeProvider` to align with modern SaaS aesthetics.

---

## 👨‍💻 Author

**Lakshmi Manasa Jonnalagadda**  
*Full Stack Developer*

---

## 📄 License
This project is for educational/evaluation purposes at AffordMed.

