# PrimeTrade - Task Management Application

A modern, secure, and beautiful task management web application built with Next.js, Express, and MongoDB.

## 📁 Project Structure

```
primetrade/
├── backend/
│   ├── models/
│   │   ├── User.js          # User model with password hashing
│   │   └── Task.js          # Task model
│   ├── routes/
│   │   ├── auth.js          # Authentication routes (signup/login)
│   │   ├── profile.js       # Profile routes (get/update)
│   │   └── tasks.js         # Task CRUD routes
│   ├── middleware/
│   │   └── auth.js          # JWT authentication middleware
│   ├── server.js            # Express server setup
│   ├── .env                 # Environment variables
│   └── package.json
│
├── frontend/
│   ├── src/
│   │   ├── app/
│   │   │   ├── page.tsx           # Landing page
│   │   │   ├── login/page.tsx     # Login page
│   │   │   ├── signup/page.tsx    # Signup page
│   │   │   ├── dashboard/page.tsx # Dashboard with CRUD
│   │   │   ├── layout.tsx         # Root layout
│   │   │   └── globals.css        # Global styles
│   │   ├── context/
│   │   │   └── AuthContext.tsx    # Authentication context
│   │   └── lib/
│   │       └── api.ts             # API utility functions
│   └── package.json
│
└── README.md
```

## 🛠️ Installation & Setup

### Prerequisites
- Node.js (v18 or higher)
- MongoDB (local or MongoDB Atlas)
- npm or yarn

### Backend Setup

1. Navigate to the backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Configure environment variables:
Create a `.env` file in the backend directory with:
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/primetrade
JWT_SECRET=your_super_secret_jwt_key_change_this_in_production
NODE_ENV=development
```

**Important:** Change the `JWT_SECRET` to a strong, random string in production.

4. Start MongoDB:
```bash
# If using local MongoDB
mongod
```

5. Start the backend server:
```bash
# Development mode with auto-reload
npm run dev

# Production mode
npm start
```

The backend will run on `http://localhost:5000`

### Frontend Setup

1. Navigate to the frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Configure environment variables:
Create a `.env.local` file in the frontend directory with:
```env
NEXT_PUBLIC_API_URL=http://localhost:5000/api
```

4. Start the development server:
```bash
npm run dev
```

The frontend will run on `http://localhost:3000`

## 🔌 API Documentation

### Authentication Endpoints

#### POST /api/auth/signup
Register a new user.

**Request Body:**
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123"
}
```

**Response:**
```json
{
  "success": true,
  "message": "User registered successfully",
  "token": "jwt_token_here",
  "user": {
    "id": "user_id",
    "name": "John Doe",
    "email": "john@example.com",
    "bio": "",
    "avatar": ""
  }
}
```

#### POST /api/auth/login
Login existing user.

**Request Body:**
```json
{
  "email": "john@example.com",
  "password": "password123"
}
```

**Response:**
```json
{
  "success": true,
  "message": "Login successful",
  "token": "jwt_token_here",
  "user": { ... }
}
```

### Profile Endpoints (Protected)

#### GET /api/profile
Get user profile.

**Headers:**
```
Authorization: Bearer <jwt_token>
```

**Response:**
```json
{
  "success": true,
  "user": {
    "id": "user_id",
    "name": "John Doe",
    "email": "john@example.com",
    "bio": "My bio",
    "avatar": ""
  }
}
```

#### PUT /api/profile
Update user profile.

**Headers:**
```
Authorization: Bearer <jwt_token>
```

**Request Body:**
```json
{
  "name": "John Updated",
  "bio": "Updated bio"
}
```

### Task Endpoints (Protected)

#### GET /api/tasks
Get all tasks for the authenticated user.

**Headers:**
```
Authorization: Bearer <jwt_token>
```

**Query Parameters:**
- `status` (optional): Filter by status (pending, in-progress, completed)
- `priority` (optional): Filter by priority (low, medium, high)
- `search` (optional): Search in title and description
- `sortBy` (optional): Sort field (default: createdAt)
- `order` (optional): Sort order (asc, desc)

**Response:**
```json
{
  "success": true,
  "count": 5,
  "tasks": [
    {
      "_id": "task_id",
      "title": "Complete project",
      "description": "Finish the task manager",
      "status": "in-progress",
      "priority": "high",
      "dueDate": "2026-01-20T00:00:00.000Z",
      "userId": "user_id",
      "createdAt": "2026-01-13T00:00:00.000Z"
    }
  ]
}
```

#### POST /api/tasks
Create a new task.

**Headers:**
```
Authorization: Bearer <jwt_token>
```

**Request Body:**
```json
{
  "title": "New Task",
  "description": "Task description",
  "status": "pending",
  "priority": "medium",
  "dueDate": "2026-01-20"
}
```

#### PUT /api/tasks/:id
Update a task.

**Headers:**
```
Authorization: Bearer <jwt_token>
```

**Request Body:**
```json
{
  "title": "Updated Task",
  "status": "completed"
}
```

#### DELETE /api/tasks/:id
Delete a task.

**Headers:**
```
Authorization: Bearer <jwt_token>
```

## 🎨 UI/UX Features

- **Premium Dark Theme**: Modern dark color scheme with gradient accents
- **Glassmorphism**: Frosted glass effects on cards and modals
- **Smooth Animations**: Fade-in and slide-in animations
- **Responsive Design**: Works perfectly on mobile, tablet, and desktop
- **Interactive Elements**: Hover effects and micro-animations
- **Custom Scrollbar**: Styled scrollbar matching the theme
- **Loading States**: Spinners and loading indicators
- **Error Handling**: User-friendly error messages

## 🔒 Security Features

1. **Password Security**
   - Passwords hashed with bcrypt (10 salt rounds)
   - Passwords never stored in plain text
   - Passwords excluded from API responses

2. **JWT Authentication**
   - Secure token generation
   - Token expiration (7 days)
   - Token validation on protected routes
   - Automatic logout on token expiration

3. **Input Validation**
   - Client-side validation with HTML5
   - Server-side validation with express-validator
   - Mongoose schema validation
   - XSS protection through input sanitization

4. **API Security**
   - CORS configuration
   - Protected routes with authentication middleware
   - Error handling without exposing sensitive data

## 📈 Scalability Considerations

### Frontend
- **Component-based architecture**: Reusable components for easy maintenance
- **Context API**: Centralized state management
- **Code splitting**: Next.js automatic code splitting
- **API abstraction**: Centralized API calls in `/lib/api.ts`
- **TypeScript**: Type safety for better code quality

### Backend
- **Modular structure**: Separated routes, models, and middleware
- **Database indexing**: Optimized queries with MongoDB indexes
- **Environment configuration**: Easy deployment to different environments
- **Error handling**: Centralized error handling middleware
- **Validation layer**: Reusable validation middleware

### Production Deployment Recommendations

1. **Frontend**
   - Deploy to Vercel, Netlify, or similar platforms
   - Enable CDN for static assets
   - Configure environment variables
   - Enable production optimizations

2. **Backend**
   - Deploy to Heroku, Railway, or AWS
   - Use MongoDB Atlas for database
   - Enable HTTPS
   - Configure CORS for production domain
   - Use strong JWT secret
   - Enable rate limiting
   - Add request logging
   - Set up monitoring and alerts

3. **Database**
   - Use MongoDB Atlas or managed MongoDB service
   - Enable database backups
   - Set up replica sets for high availability
   - Configure proper indexes

4. **Security Enhancements for Production**
   - Enable HTTPS everywhere
   - Add rate limiting (express-rate-limit)
   - Add helmet.js for security headers
   - Enable request logging
   - Add input sanitization
   - Implement refresh tokens
   - Add 2FA (optional)

## 🧪 Testing

To test the application:

1. Start MongoDB
2. Start the backend server (`npm run dev` in backend folder)
3. Start the frontend server (`npm run dev` in frontend folder)
4. Open `http://localhost:3000` in your browser
5. Create an account using the signup page
6. Login and access the dashboard
7. Create, edit, filter, and delete tasks

## 📝 Notes

- The application uses localStorage for token storage (consider httpOnly cookies for production)
- MongoDB must be running before starting the backend
- Default MongoDB connection is to localhost (change in .env for production)
- JWT tokens expire after 7 days
- All API endpoints use JSON format

## 🎯 Future Enhancements

- Task categories/tags
- Task sharing and collaboration
- Email notifications
- File attachments
- Calendar view
- Task comments
- Activity timeline
- Dark/light theme toggle
- Export tasks to CSV/PDF
- Mobile app (React Native)

## 👨‍💻 Developer

Built as a Frontend Developer Intern assignment demonstrating:
- Modern web development skills
- Full-stack capabilities
- Security best practices
- Clean code architecture
- Beautiful UI/UX design

---

**Tech Stack:** Next.js 16, TypeScript, TailwindCSS, Node.js, Express, MongoDB, JWT, Bcrypt
