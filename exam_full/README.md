# MERN Stack Authentication Portal

A comprehensive user authentication system built with MongoDB, Express.js, React, and Node.js featuring secure user registration, login, profile management, and modern UI design.

## 🚀 Features

### Backend Features
- **Secure Authentication**: JWT-based authentication with bcrypt password hashing
- **User Registration**: Complete user registration with validation
- **User Login**: Secure login with credential validation
- **Profile Management**: Update user profiles and change passwords
- **Data Validation**: Comprehensive input validation and error handling
- **MongoDB Integration**: Efficient data storage with Mongoose ODM
- **API Security**: CORS protection and Helmet security headers
- **Environment Configuration**: Secure environment variable management

### Frontend Features
- **Modern React Interface**: Built with React 18 and modern hooks
- **Responsive Design**: Mobile-first design with Bootstrap 5
- **Interactive Forms**: Form validation with real-time feedback
- **Protected Routes**: Private route protection for authenticated users
- **Toast Notifications**: User-friendly success and error notifications
- **Dashboard**: Comprehensive user dashboard with account information
- **Profile Management**: Update personal information and security settings

## 📋 Prerequisites

Before running this application, make sure you have the following installed:

- Node.js (v14 or higher)
- MongoDB (v4.4 or higher)
- npm or yarn package manager

## 🛠️ Installation

### 1. Clone the repository
```bash
git clone <repository-url>
cd mern-auth-portal
```

### 2. Install Backend Dependencies
```bash
npm install
```

### 3. Install Frontend Dependencies
```bash
cd client
npm install
cd ..
```

### 4. Environment Configuration
Create a `.env` file in the root directory:

```env
NODE_ENV=development
PORT=5000
MONGODB_URI=mongodb://localhost:27017/mern_auth_portal
JWT_SECRET=your_super_secret_jwt_key_here_make_it_long_and_complex
JWT_EXPIRE=7d
CLIENT_URL=http://localhost:3000
```

### 5. Start MongoDB
Make sure MongoDB is running on your local machine:
```bash
# On Windows
net start MongoDB

# On macOS (using Homebrew)
brew services start mongodb-community

# On Linux
sudo systemctl start mongod
```

## 🚀 Running the Application

### Development Mode

#### Start the Backend Server
```bash
npm run dev
```
The backend server will start on `http://localhost:5000`

#### Start the Frontend (in a new terminal)
```bash
npm run client
```
The React app will start on `http://localhost:3000`

#### Start Both Simultaneously
```bash
npm run dev
```

### Production Mode
```bash
npm run build
npm start
```

## 📁 Project Structure

```
mern-auth-portal/
├── client/                 # React frontend
│   ├── public/
│   ├── src/
│   │   ├── components/     # Reusable components
│   │   │   ├── auth/       # Authentication components
│   │   │   └── layout/     # Layout components
│   │   ├── context/        # React context providers
│   │   ├── pages/          # Page components
│   │   ├── App.js          # Main App component
│   │   └── index.js        # Entry point
│   └── package.json
├── middleware/             # Express middleware
│   ├── auth.js            # Authentication middleware
│   └── validation.js      # Input validation middleware
├── models/                # MongoDB models
│   └── User.js            # User model
├── routes/                # API routes
│   ├── auth.js           # Authentication routes
│   └── user.js           # User management routes
├── .env                  # Environment variables
├── server.js            # Express server
└── package.json         # Backend dependencies
```

## 🔧 API Endpoints

### Authentication Routes (`/api/auth`)
- `POST /register` - Register a new user
- `POST /login` - User login
- `GET /me` - Get current user profile
- `POST /logout` - User logout
- `GET /verify` - Verify JWT token

### User Routes (`/api/user`)
- `PUT /profile` - Update user profile
- `PUT /password` - Change password
- `DELETE /account` - Delete user account
- `GET /all` - Get all users (Admin only)
- `GET /:id` - Get user by ID (Admin only)
- `PUT /:id/status` - Update user status (Admin only)

## 🔐 Security Features

- **Password Hashing**: Bcrypt with salt rounds of 12
- **JWT Authentication**: Secure token-based authentication
- **Input Validation**: Comprehensive server-side validation
- **XSS Protection**: Helmet.js security headers
- **CORS Protection**: Configured Cross-Origin Resource Sharing
- **Environment Variables**: Sensitive data stored securely

## 🎨 Frontend Technologies

- **React 18**: Modern React with hooks and functional components
- **React Router**: Client-side routing
- **Bootstrap 5**: Responsive CSS framework
- **Font Awesome**: Icon library
- **React Toastify**: Toast notifications
- **Axios**: HTTP client for API requests

## 🛡️ Backend Technologies

- **Express.js**: Web application framework
- **MongoDB**: NoSQL database
- **Mongoose**: MongoDB object modeling
- **JWT**: JSON Web Tokens for authentication
- **Bcrypt**: Password hashing
- **Express Validator**: Input validation
- **Helmet**: Security middleware
- **CORS**: Cross-origin resource sharing

## 📝 Usage Examples

### User Registration
```javascript
const userData = {
  firstName: "John",
  lastName: "Doe",
  email: "john.doe@example.com",
  password: "SecurePass123",
  phone: "1234567890",
  dateOfBirth: "1990-01-01"
};
```

### User Login
```javascript
const credentials = {
  email: "john.doe@example.com",
  password: "SecurePass123"
};
```

### Profile Update
```javascript
const profileData = {
  firstName: "John",
  lastName: "Smith",
  phone: "0987654321",
  dateOfBirth: "1990-01-01"
};
```

## 🚨 Error Handling

The application includes comprehensive error handling:

- **Frontend**: Toast notifications for user feedback
- **Backend**: Structured error responses with appropriate HTTP status codes
- **Validation**: Real-time form validation with error messages
- **Authentication**: Proper handling of authentication failures

## 🧪 Testing

To run tests:
```bash
# Frontend tests
cd client
npm test

# Backend tests (if implemented)
npm test
```

## 🔄 Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| `NODE_ENV` | Environment mode | `development` |
| `PORT` | Server port | `5000` |
| `MONGODB_URI` | MongoDB connection string | `mongodb://localhost:27017/mern_auth_portal` |
| `JWT_SECRET` | JWT signing secret | Required |
| `JWT_EXPIRE` | JWT expiration time | `7d` |
| `CLIENT_URL` | Frontend URL for CORS | `http://localhost:3000` |

## 📦 Deployment

### Heroku Deployment
1. Create a Heroku app
2. Set environment variables in Heroku dashboard
3. Connect to GitHub repository
4. Deploy the main branch

### MongoDB Atlas
1. Create a MongoDB Atlas cluster
2. Update `MONGODB_URI` in environment variables
3. Whitelist Heroku IP addresses

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🐛 Known Issues

- Email verification not implemented (future feature)
- Password reset functionality not implemented (future feature)
- File upload for profile pictures not implemented (future feature)

## 🔮 Future Enhancements

- [ ] Email verification system
- [ ] Password reset via email
- [ ] Profile picture upload
- [ ] Two-factor authentication
- [ ] Social media login (Google, Facebook)
- [ ] Admin dashboard
- [ ] User activity logs
- [ ] Email notifications

## 📞 Support

If you encounter any issues or have questions, please:

1. Check the [Issues](https://github.com/yourusername/mern-auth-portal/issues) page
2. Create a new issue if your problem isn't already listed
3. Provide detailed information about the issue

## 🙏 Acknowledgments

- React team for the amazing framework
- Express.js community for the robust backend framework
- MongoDB team for the flexible database solution
- Bootstrap team for the responsive CSS framework
- All open-source contributors who made this project possible

---

**Made with ❤️ using the MERN Stack**
