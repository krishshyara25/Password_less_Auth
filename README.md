# 🔐 Passwordless Authentication System

A modern, secure passwordless authentication system using OTP (One-Time Password) verification powered by MSG91. This full-stack application eliminates the need for traditional passwords, providing a seamless and secure user authentication experience.

![License](https://img.shields.io/badge/license-ISC-blue.svg)
![Node](https://img.shields.io/badge/node-%3E%3D14.0.0-brightgreen.svg)
![React](https://img.shields.io/badge/react-18.3.1-blue.svg)

## 📸 Screenshots

### Login Page
![Login Page](screenshots/login.png)
*Secure login using mobile number*

### OTP Verification
![OTP Verification](screenshots/otp-verification.png)
*Real-time OTP verification with MSG91 widget*

### User Dashboard
![Dashboard](screenshots/dashboard.png)
*Personalized user dashboard after authentication*

### Registration
![Registration](screenshots/register.png)
*Simple and intuitive registration process*

## ✨ Features

- 🚀 **Passwordless Authentication** - No passwords to remember or manage
- 📱 **OTP-based Verification** - Secure one-time password via SMS
- 🔒 **JWT Token Authentication** - Secure session management
- 📧 **Email & Mobile Support** - Dual authentication options
- 🎨 **Modern UI/UX** - Clean and responsive design
- 🔄 **Real-time Validation** - Instant feedback on user inputs
- 🌐 **Cross-tab Sync** - Authentication state synchronized across browser tabs
- 📊 **User Dashboard** - Personalized user experience post-login
- 🛡️ **Secure Password Hashing** - BCrypt encryption for sensitive data
- 🔌 **RESTful API** - Well-structured backend architecture

## 🛠️ Tech Stack

### Frontend
- **React 18.3.1** - Modern UI library
- **Vite 5.4.21** - Next-generation frontend tooling
- **React Router DOM 6.30.3** - Client-side routing
- **Axios 1.13.2** - HTTP client for API requests
- **Lucide React 0.290.0** - Beautiful icon library
- **CSS3** - Custom styling

### Backend
- **Node.js** - JavaScript runtime
- **Express 5.2.1** - Web application framework
- **MongoDB** - NoSQL database
- **Mongoose 9.1.4** - MongoDB object modeling
- **JWT (jsonwebtoken 9.0.3)** - Token-based authentication
- **BCryptJS 3.0.3** - Password hashing
- **MSG91** - OTP service provider
- **Axios 1.13.2** - HTTP client
- **CORS 2.8.5** - Cross-origin resource sharing
- **Dotenv 17.2.3** - Environment variable management

### Development Tools
- **Nodemon 3.1.11** - Auto-restart development server
- **Vite Dev Server** - Fast HMR (Hot Module Replacement)

## 📋 Prerequisites

Before you begin, ensure you have the following installed:
- **Node.js** (v14.0.0 or higher)
- **MongoDB** (v4.0 or higher)
- **npm** or **yarn** package manager
- **MSG91 Account** (for OTP services)

## 🚀 Installation & Setup

### 1. Clone the Repository
```bash
git clone <repository-url>
cd passwordLess_Auth
```

### 2. Backend Setup

```bash
# Navigate to backend directory
cd backend

# Install dependencies
npm install

# Create .env file
touch .env
```

Add the following environment variables to `backend/.env`:
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/passwordless_auth
JWT_SECRET=your_super_secret_jwt_key_here
MSG91_AUTH_KEY=your_msg91_auth_key
MSG91_TEMPLATE_ID=your_msg91_template_id
```

### 3. Frontend Setup

```bash
# Navigate to frontend directory
cd ../frontend

# Install dependencies
npm install

# Create .env file (if needed)
touch .env
```

Add the following environment variables to `frontend/.env`:
```env
VITE_API_URL=http://localhost:5000
VITE_MSG91_WIDGET_ID=your_msg91_widget_id
```

## 🎯 Running the Application

### Start MongoDB
Make sure MongoDB is running on your system:
```bash
# Windows
net start MongoDB

# macOS/Linux
sudo systemctl start mongodb
```

### Start Backend Server
```bash
cd backend
npm start
# or with nodemon
npx nodemon server.js
```
Backend will run on `http://localhost:5000`

### Start Frontend Development Server
```bash
cd frontend
npm run dev
```
Frontend will run on `http://localhost:5173` (or another port shown in terminal)

## 📁 Project Structure

```
passwordLess_Auth/
├── backend/
│   ├── controllers/
│   │   └── authController.js      # Authentication logic
│   ├── models/
│   │   ├── User.js                # User model schema
│   │   └── OTP.js                 # OTP model schema
│   ├── routes/
│   │   └── authRoutes.js          # API routes
│   ├── services/
│   │   └── msg91.js               # MSG91 integration
│   ├── server.js                  # Express server entry point
│   ├── package.json               # Backend dependencies
│   └── .env                       # Environment variables
│
├── frontend/
│   ├── src/
│   │   ├── api/
│   │   │   └── index.js           # API client configuration
│   │   ├── hooks/
│   │   │   └── useMsg91Widget.js  # MSG91 widget hook
│   │   ├── pages/
│   │   │   ├── Login.jsx          # Login page
│   │   │   ├── Register.jsx       # Registration page
│   │   │   ├── VerifyOTP.jsx      # OTP verification page
│   │   │   └── Dashboard.jsx      # User dashboard
│   │   ├── App.jsx                # Main app component
│   │   ├── main.jsx               # React entry point
│   │   └── index.css              # Global styles
│   ├── index.html                 # HTML template
│   ├── vite.config.js             # Vite configuration
│   ├── package.json               # Frontend dependencies
│   └── .env                       # Environment variables
│
└── README.md                       # Project documentation
```

## 🔐 API Endpoints

### Authentication Routes

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/auth/register` | Register new user |
| POST | `/api/auth/login` | Login with mobile/email |
| POST | `/api/auth/send-otp` | Send OTP to user |
| POST | `/api/auth/verify-otp` | Verify OTP code |
| POST | `/api/auth/verify-widget` | Verify MSG91 widget |
| GET | `/api/auth/my-ip` | Get server IP (for MSG91 whitelist) |
| GET | `/ping` | Health check endpoint |

## 🔑 MSG91 Configuration

1. **Sign up** for a MSG91 account at [https://msg91.com](https://msg91.com)
2. **Create an OTP template** in your MSG91 dashboard
3. **Get your Auth Key** from Settings > API Keys
4. **Whitelist your server IP** in MSG91 dashboard (use `/api/auth/my-ip` endpoint)
5. **Configure widget** if using MSG91 widget integration
6. Add credentials to your `.env` file

## 🔒 Security Features

- ✅ JWT-based authentication
- ✅ BCrypt password hashing
- ✅ OTP expiration mechanism
- ✅ CORS protection
- ✅ Input validation and sanitization
- ✅ Secure HTTP-only cookies (optional)
- ✅ Rate limiting ready
- ✅ Environment variable protection

## 🧪 Testing the Application

1. **Register a new user** with mobile number and email
2. **Receive OTP** via SMS through MSG91
3. **Verify OTP** to complete authentication
4. **Access Dashboard** after successful authentication
5. **Test logout** functionality and session management

## 🐛 Troubleshooting

### Common Issues

**MongoDB Connection Error**
```bash
Error: connect ECONNREFUSED 127.0.0.1:27017
```
**Solution:** Ensure MongoDB is running and the connection string in `.env` is correct

**MSG91 OTP Not Received**
```bash
Error: IP not whitelisted
```
**Solution:** Visit `/api/auth/my-ip` and whitelist the IP in MSG91 dashboard

**CORS Error**
```bash
Access-Control-Allow-Origin error
```
**Solution:** Check CORS configuration in `backend/server.js`

**Port Already in Use**
```bash
Error: listen EADDRINUSE: address already in use :::5000
```
**Solution:** Change the PORT in `.env` or kill the process using the port

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a new branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

