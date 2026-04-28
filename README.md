# 💬 Chatty — Real-Time Chat Application

A full-stack real-time chat application built with the **MERN stack** (MongoDB, Express, React, Node.js). Chatty allows users to sign up, log in, send text & image messages, update their profile, and customize the app theme — all in real time.

![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)
![Express](https://img.shields.io/badge/Express-000000?style=for-the-badge&logo=express&logoColor=white)
![React](https://img.shields.io/badge/React-61DAFB?style=for-the-badge&logo=react&logoColor=black)
![MongoDB](https://img.shields.io/badge/MongoDB-47A248?style=for-the-badge&logo=mongodb&logoColor=white)
![TailwindCSS](https://img.shields.io/badge/Tailwind_CSS-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)

---

## ✨ Features

- 🔐 **Authentication** — Secure signup, login & logout with JWT tokens stored in HTTP-only cookies
- 💬 **Real-Time Messaging** — Send and receive text messages instantly
- 🖼️ **Image Sharing** — Upload and share images in chat (powered by Cloudinary)
- 👤 **User Profiles** — Update your profile picture anytime
- 🎨 **Theme Customization** — Switch between multiple DaisyUI themes
- 🟢 **Online Status** — See which users are currently online
- 📱 **Responsive Design** — Works great on desktop and mobile

---

## 🛠️ Tech Stack

### Backend
| Technology | Purpose |
|---|---|
| **Node.js** | Runtime environment |
| **Express.js** | Web framework |
| **MongoDB + Mongoose** | Database & ODM |
| **JWT** | Authentication |
| **bcrypt.js** | Password hashing |
| **Cloudinary** | Image upload & storage |
| **Socket.IO** | Real-time communication |
| **cookie-parser** | Cookie handling |

### Frontend
| Technology | Purpose |
|---|---|
| **React 18** | UI library |
| **Vite** | Build tool & dev server |
| **React Router** | Client-side routing |
| **Zustand** | State management |
| **Tailwind CSS 4** | Utility-first styling |
| **DaisyUI** | UI component library |
| **Axios** | HTTP client |
| **Lucide React** | Icon library |
| **React Hot Toast** | Toast notifications |

---

## 📁 Project Structure

```
chat-app/
├── backend/
│   ├── src/
│   │   ├── controllers/       # Route handlers
│   │   │   ├── auth.controller.js
│   │   │   └── message.controller.js
│   │   ├── lib/               # Utilities & config
│   │   │   ├── cloudinary.js
│   │   │   ├── db.js
│   │   │   └── utils.js
│   │   ├── middleware/        # Auth middleware
│   │   │   └── auth.middleware.js
│   │   ├── models/            # Mongoose schemas
│   │   │   ├── user.model.js
│   │   │   └── message.model.js
│   │   ├── routes/            # API routes
│   │   │   ├── auth.route.js
│   │   │   └── message.route.js
│   │   └── index.js           # Entry point
│   └── package.json
│
├── frontend/
│   ├── src/
│   │   ├── components/        # Reusable UI components
│   │   │   ├── ChatContainer.jsx
│   │   │   ├── ChatHeader.jsx
│   │   │   ├── MessageInput.jsx
│   │   │   ├── Navbar.jsx
│   │   │   ├── NoChatSelected.jsx
│   │   │   ├── SideBar.jsx
│   │   │   └── skeletons/
│   │   ├── pages/             # Page components
│   │   │   ├── HomePage.jsx
│   │   │   ├── LoginPage.jsx
│   │   │   ├── SignupPage.jsx
│   │   │   ├── ProfilePage.jsx
│   │   │   └── SettingsPage.jsx
│   │   ├── store/             # Zustand state stores
│   │   │   ├── useAuthStore.js
│   │   │   ├── useChatStore.js
│   │   │   └── useThemeStore.js
│   │   ├── lib/               # Utility functions
│   │   ├── constants/         # App constants
│   │   ├── App.jsx
│   │   └── main.jsx
│   └── package.json
│
├── .gitignore
└── README.md
```

---

## 🔌 API Endpoints

### Auth Routes — `/api/auth`
| Method | Endpoint | Description | Auth Required |
|---|---|---|---|
| `POST` | `/signup` | Register a new user | ❌ |
| `POST` | `/login` | Log in an existing user | ❌ |
| `POST` | `/logout` | Log out the current user | ❌ |
| `PUT` | `/update-profile` | Update profile picture | ✅ |
| `GET` | `/check` | Check authentication status | ✅ |

### Message Routes — `/api/messages`
| Method | Endpoint | Description | Auth Required |
|---|---|---|---|
| `GET` | `/users` | Get all users for sidebar | ✅ |
| `GET` | `/:id` | Get messages with a specific user | ✅ |
| `POST` | `/send/:id` | Send a message to a user | ✅ |

---

## 🚀 Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (v18 or higher)
- [MongoDB](https://www.mongodb.com/) (local or Atlas)
- [Cloudinary](https://cloudinary.com/) account (for image uploads)

### 1. Clone the Repository

```bash
git clone https://github.com/srujalmane33/chat-app.git
cd chat-app
```

### 2. Set Up Environment Variables

Create a `.env` file inside the `backend/` directory:

```env
PORT=5001
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret_key
CLOUDINARY_CLOUD_NAME=your_cloudinary_cloud_name
CLOUDINARY_API_KEY=your_cloudinary_api_key
CLOUDINARY_API_SECRET=your_cloudinary_api_secret
```

### 3. Install Dependencies

```bash
# Install backend dependencies
cd backend
npm install

# Install frontend dependencies
cd ../frontend
npm install
```

### 4. Run the Application

Open **two terminal windows**:

```bash
# Terminal 1 — Start the backend server
cd backend
npm run dev
```

```bash
# Terminal 2 — Start the frontend dev server
cd frontend
npm run dev
```

The app will be available at:
- **Frontend:** http://localhost:5173
- **Backend API:** http://localhost:5001

---

<<<<<<< HEAD
=======
## 📸 Screenshots

> _Coming soon — add screenshots of the login, signup, chat, profile, and settings pages here._

---

## 🤝 Contributing

Contributions, issues, and feature requests are welcome! Feel free to open an issue or submit a pull request.

---

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

---

>>>>>>> 80fd051 (Optimize rerenders, fix socket disconnect, update components)
## 👤 Author

**Srujal Mane**
- GitHub: [@srujalmane33](https://github.com/srujalmane33)
