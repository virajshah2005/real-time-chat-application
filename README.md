# ChatBot - Real-Time Chat Application

A complete ChatBot-style real-time chat application built with React, Node.js, Express, and MySQL. This application replicates ChatBot's design and functionality with a modern, responsive interface.

## 🎨 **Features**

### **Landing Page & Navigation**

- ✅ **ChatBot-style landing page** with animated backgrounds
- ✅ **Responsive navigation** with mobile menu
- ✅ **Multiple pages**: Home, Nitro, Discover, Safety, Support, Blog, Careers
- ✅ **Smooth transitions** and hover effects

### **Authentication System**

- ✅ **Modern login/register forms** with ChatBot styling
- ✅ **Password strength indicator** with visual feedback
- ✅ **Password confirmation** with real-time validation
- ✅ **Remember me** functionality
- ✅ **Terms of service** and privacy policy links
- ✅ **Automatic redirection** after successful login

### **Chat Interface (ChatBot-Style)**

- ✅ **Server sidebar** with home and add server buttons
- ✅ **Channel sidebar** with ChatBot's familiar layout
- ✅ **Member list** with online status indicators
- ✅ **User controls** (mic, headphones, settings, logout)
- ✅ **Real-time messaging** with timestamps
- ✅ **Typing indicators** with bouncing dots
- ✅ **Emoji picker** with ChatBot-style design
- ✅ **File upload** functionality
- ✅ **Voice message** button (UI only)

### **Additional Pages**

- ✅ **Nitro Page**: Premium features and pricing plans
- ✅ **Discover Page**: Server discovery with search and categories
- ✅ **Safety Page**: Safety guidelines and reporting tools
- ✅ **Support Page**: Help resources and contact options
- ✅ **Blog Page**: Articles and news with newsletter signup
- ✅ **Careers Page**: Job listings and company culture

## 🚀 **Technology Stack**

### **Frontend**

- **React 18** with Vite for fast development
- **Tailwind CSS** with custom ChatBot color palette
- **React Router DOM** for client-side routing
- **Socket.io Client** for real-time communication
- **Lucide React** for beautiful icons
- **React Hot Toast** for notifications
- **Date-fns** for date formatting

### **Backend**

- **Node.js** with Express.js
- **Socket.io** for real-time WebSocket communication
- **MySQL** database with mysql2/promise
- **bcryptjs** for password hashing
- **CORS** for cross-origin requests
- **Multer** for file uploads (ready for implementation)

### **Database**

- **MySQL** with tables for users, rooms, messages, and user_rooms
- **Automatic database initialization** on server startup
- **Proper relationships** and foreign keys

## 📁 **Project Structure**

```
real-time-chat-application/
├── client/                 # React frontend
│   ├── src/
│   │   ├── components/     # React components
│   │   │   ├── LandingPage.jsx
│   │   │   ├── Login.jsx
│   │   │   ├── Register.jsx
│   │   │   ├── Chat.jsx
│   │   │   ├── MessageArea.jsx
│   │   │   ├── Nitro.jsx
│   │   │   ├── Discover.jsx
│   │   │   ├── Safety.jsx
│   │   │   ├── Support.jsx
│   │   │   ├── Blog.jsx
│   │   │   └── Careers.jsx
│   │   ├── contexts/       # React contexts
│   │   │   └── AuthContext.jsx
│   │   ├── App.jsx
│   │   └── index.css
│   ├── package.json
│   ├── vite.config.js
│   ├── tailwind.config.js
│   └── postcss.config.js
├── server/                 # Node.js backend
│   ├── index.js           # Main server file
│   └── package.json
├── package.json           # Root package.json
└── README.md
```

## 🛠️ **Installation & Setup**

### **Prerequisites**

- Node.js (v16 or higher)
- MySQL Server
- npm or yarn

### **1. the Repository**

```bash
git clone <repository-url>
cd real-time-chat-application
```

### **2. Install Dependencies**

```bash
# Install root dependencies
npm install

# Install all dependencies (client + server)
npm run install-all
```

### **3. Database Setup**

- Ensure MySQL is running
- The application will automatically create the database and tables
- Uses 'root' for both username and password (as specified)

### **4. Start the Application**

```bash
# Start both frontend and backend
npm run dev

# Or start individually
npm run server    # Backend only
npm run client    # Frontend only
```

### **5. Access the Application**

- **Frontend**: http://localhost:5173
- **Backend**: http://localhost:3001

## 🎯 **Usage Guide**

### **Landing Page**

- Visit the homepage to see the ChatBot-style landing page
- Navigate through different sections using the top navigation
- Click "Open ChatBot in your browser" to access the chat application

### **Authentication**

1. **Register**: Create a new account with username, email, and password
2. **Login**: Sign in with your credentials
3. **Password Strength**: See real-time password strength feedback
4. **Auto-redirect**: Automatically redirected to the chat app after login

### **Chat Application**

1. **Server Sidebar**: Navigate between servers (home server + add server)
2. **Channel Sidebar**: Switch between channels and view members
3. **Member List**: See online users with status indicators
4. **Messaging**: Send real-time messages with emoji support
5. **File Upload**: Upload files and share them
6. **User Controls**: Access mic, headphones, settings, and logout

### **Additional Pages**

- **Nitro**: View premium features and pricing plans
- **Discover**: Browse and search for servers
- **Safety**: Learn about safety features and guidelines
- **Support**: Get help and contact support
- **Blog**: Read latest news and updates
- **Careers**: Browse job opportunities

## 🔧 **API Endpoints**

### **REST API**

- `GET /api/rooms` - Get all chat rooms
- `GET /api/users` - Get all users

### **Socket.io Events**

- `user_register` - User registration
- `user_login` - User login
- `join_room` - Join a chat room
- `send_message` - Send a message
- `typing` - Typing indicator

## 🎨 **Design Features**

### **ChatBot-Style Design**

- **Dark theme** with ChatBot's signature colors
- **Glass morphism** effects with backdrop blur
- **Gradient backgrounds** and smooth animations
- **Responsive design** for all devices
- **Custom scrollbars** matching ChatBot's style

### **Color Palette**

- **Primary**: ChatBot Purple (#5865f2)
- **Secondary**: ChatBot Blue (#4752c4)
- **Success**: Green (#43b581)
- **Danger**: Red (#f04747)
- **Warning**: Orange (#faa61a)

### **Animations**

- **Fade-in effects** for smooth transitions
- **Hover animations** for interactive elements
- **Typing indicators** with bouncing dots
- **Loading spinners** for async operations

## 🔒 **Security Features**

- **Password hashing** with bcryptjs
- **Input validation** on both frontend and backend
- **CORS protection** for cross-origin requests
- **SQL injection prevention** with prepared statements
- **XSS protection** with proper input sanitization

## 🚀 **Deployment**

### **Development**

```bash
npm run dev
```

### **Production Build**

```bash
npm run build
```

### **Environment Variables**

Create a `.env` file in the server directory:

```env
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=root
DB_NAME=chat_app
PORT=3001
```

## 🤝 **Contributing**

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📝 **License**

This project is for educational purposes and demonstrates building a ChatBot-style chat application.

## 🎉 **Features Summary**

### **✅ Completed Features**

- Complete ChatBot-style UI/UX
- Real-time messaging with Socket.io
- User authentication system
- Server and channel management
- Member list with online status
- Emoji picker and file upload
- Responsive design for mobile/desktop
- Multiple pages (Nitro, Discover, Safety, etc.)
- Modern animations and transitions
- Password strength indicators
- Typing indicators
- Message timestamps
- User avatars and status

### **🔄 Ready for Enhancement**

- Voice chat functionality
- Video calling features
- Server creation and management
- Advanced moderation tools
- Push notifications
- Message reactions
- Thread conversations
- Screen sharing
- Game integrations

This ChatBot clone provides a solid foundation for a real-time chat application with all the essential features and a beautiful, modern interface that closely matches ChatBot's design language.
