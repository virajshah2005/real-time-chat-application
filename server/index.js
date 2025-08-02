const express = require('express');
const http = require('http');
const socketIo = require('socket.io');
const cors = require('cors');
const path = require('path');
const dotenv = require('dotenv');

// Load environment variables
dotenv.config();

const app = express();
const server = http.createServer(app);
const io = socketIo(server, {
  cors: {
    origin: "http://localhost:5173",
    methods: ["GET", "POST"]
  }
});

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, '../client/dist')));

// Database connection
const mysql = require('mysql2/promise');
const dbConfig = {
  host: 'localhost',
  user: 'root',
  password: 'root',
  database: 'chat_app'
};

// Initialize database
async function initializeDatabase() {
  try {
    const connection = await mysql.createConnection({
      host: dbConfig.host,
      user: dbConfig.user,
      password: dbConfig.password
    });

    // Create database if it doesn't exist
    await connection.execute('CREATE DATABASE IF NOT EXISTS chat_app');
    
    // Close the initial connection and create a new one to the chat_app database
    await connection.end();
    
    // Create a new connection to the chat_app database
    const dbConnection = await mysql.createConnection({
      host: dbConfig.host,
      user: dbConfig.user,
      password: dbConfig.password,
      database: 'chat_app'
    });

    // Create users table
    await dbConnection.execute(`
      CREATE TABLE IF NOT EXISTS users (
        id INT AUTO_INCREMENT PRIMARY KEY,
        username VARCHAR(50) UNIQUE NOT NULL,
        email VARCHAR(100) UNIQUE NOT NULL,
        password VARCHAR(255) NOT NULL,
        avatar VARCHAR(255) DEFAULT NULL,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `);

    // Create rooms table
    await dbConnection.execute(`
      CREATE TABLE IF NOT EXISTS rooms (
        id INT AUTO_INCREMENT PRIMARY KEY,
        name VARCHAR(100) NOT NULL,
        description TEXT,
        is_private BOOLEAN DEFAULT FALSE,
        created_by INT,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY (created_by) REFERENCES users(id)
      )
    `);

    // Create messages table
    await dbConnection.execute(`
      CREATE TABLE IF NOT EXISTS messages (
        id INT AUTO_INCREMENT PRIMARY KEY,
        content TEXT NOT NULL,
        sender_id INT,
        room_id INT,
        message_type ENUM('text', 'file', 'image') DEFAULT 'text',
        file_url VARCHAR(255) DEFAULT NULL,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY (sender_id) REFERENCES users(id),
        FOREIGN KEY (room_id) REFERENCES rooms(id)
      )
    `);

    // Create user_rooms table for room membership
    await dbConnection.execute(`
      CREATE TABLE IF NOT EXISTS user_rooms (
        id INT AUTO_INCREMENT PRIMARY KEY,
        user_id INT,
        room_id INT,
        joined_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY (user_id) REFERENCES users(id),
        FOREIGN KEY (room_id) REFERENCES rooms(id),
        UNIQUE KEY unique_user_room (user_id, room_id)
      )
    `);

    // Insert default room if it doesn't exist
    const [rooms] = await dbConnection.execute('SELECT * FROM rooms WHERE name = "General"');
    if (rooms.length === 0) {
      await dbConnection.execute(`
        INSERT INTO rooms (name, description, is_private) 
        VALUES ('General', 'Welcome to the general chat room!', FALSE)
      `);
    }

    console.log('Database initialized successfully');
    await dbConnection.end();
  } catch (error) {
    console.error('Database initialization error:', error);
  }
}

// Initialize database on startup
initializeDatabase();

// Socket.io connection handling
const connectedUsers = new Map();

io.on('connection', (socket) => {
  console.log('User connected:', socket.id);

  // Handle user login
  socket.on('user_login', async (userData) => {
    try {
      const bcrypt = require('bcryptjs');
      const connection = await mysql.createConnection(dbConfig);
      const [users] = await connection.execute(
        'SELECT id, username, email, avatar, password FROM users WHERE username = ?',
        [userData.username]
      );
      
      if (users.length > 0) {
        const user = users[0];
        const isValidPassword = await bcrypt.compare(userData.password, user.password);
        
        if (isValidPassword) {
          // Remove password from user object before sending to client
          const { password, ...userWithoutPassword } = user;
          connectedUsers.set(socket.id, userWithoutPassword);
          socket.emit('login_success', userWithoutPassword);
          socket.broadcast.emit('user_joined', userWithoutPassword);
        } else {
          socket.emit('login_error', 'Invalid password');
        }
      } else {
        socket.emit('login_error', 'User not found');
      }
      await connection.end();
    } catch (error) {
      console.error('Login error:', error);
      socket.emit('login_error', 'Login failed');
    }
  });

  // Handle user registration
  socket.on('user_register', async (userData) => {
    try {
      const bcrypt = require('bcryptjs');
      const hashedPassword = await bcrypt.hash(userData.password, 10);
      
      const connection = await mysql.createConnection(dbConfig);
      const [result] = await connection.execute(
        'INSERT INTO users (username, email, password) VALUES (?, ?, ?)',
        [userData.username, userData.email, hashedPassword]
      );
      
      const [users] = await connection.execute(
        'SELECT id, username, email, avatar FROM users WHERE id = ?',
        [result.insertId]
      );
      
      if (users.length > 0) {
        connectedUsers.set(socket.id, users[0]);
        socket.emit('register_success', users[0]);
        socket.broadcast.emit('user_joined', users[0]);
      }
      await connection.end();
    } catch (error) {
      console.error('Registration error:', error);
      socket.emit('register_error', 'Registration failed');
    }
  });

  // Handle joining a room
  socket.on('join_room', async (roomId) => {
    try {
      const user = connectedUsers.get(socket.id);
      if (!user) return;

      const connection = await mysql.createConnection(dbConfig);
      
      // Add user to room if not already a member
      await connection.execute(
        'INSERT IGNORE INTO user_rooms (user_id, room_id) VALUES (?, ?)',
        [user.id, roomId]
      );
      
      socket.join(`room_${roomId}`);
      socket.emit('room_joined', roomId);
      
      // Get room messages
      const [messages] = await connection.execute(`
        SELECT m.*, u.username, u.avatar 
        FROM messages m 
        JOIN users u ON m.sender_id = u.id 
        WHERE m.room_id = ? 
        ORDER BY m.created_at ASC
      `, [roomId]);
      
      socket.emit('room_messages', messages);
      await connection.end();
    } catch (error) {
      console.error('Join room error:', error);
    }
  });

  // Handle sending messages
  socket.on('send_message', async (messageData) => {
    try {
      const user = connectedUsers.get(socket.id);
      if (!user) return;

      const connection = await mysql.createConnection(dbConfig);
      const [result] = await connection.execute(
        'INSERT INTO messages (content, sender_id, room_id, message_type, file_url) VALUES (?, ?, ?, ?, ?)',
        [messageData.content, user.id, messageData.roomId, messageData.type || 'text', messageData.fileUrl || null]
      );
      
      const [messages] = await connection.execute(`
        SELECT m.*, u.username, u.avatar 
        FROM messages m 
        JOIN users u ON m.sender_id = u.id 
        WHERE m.id = ?
      `, [result.insertId]);
      
      if (messages.length > 0) {
        const message = messages[0];
        io.to(`room_${messageData.roomId}`).emit('new_message', message);
      }
      
      await connection.end();
    } catch (error) {
      console.error('Send message error:', error);
    }
  });

  // Handle creating new rooms
  socket.on('create_room', async (roomData) => {
    try {
      const user = connectedUsers.get(socket.id);
      if (!user) return;

      const connection = await mysql.createConnection(dbConfig);
      const [result] = await connection.execute(
        'INSERT INTO rooms (name, description, is_private, created_by) VALUES (?, ?, ?, ?)',
        [roomData.name, roomData.description || '', roomData.isPrivate || false, user.id]
      );
      
      // Add the creator to the room
      await connection.execute(
        'INSERT INTO user_rooms (user_id, room_id) VALUES (?, ?)',
        [user.id, result.insertId]
      );
      
      // Get the created room with creator info
      const [rooms] = await connection.execute(`
        SELECT r.*, u.username as creator_name 
        FROM rooms r 
        JOIN users u ON r.created_by = u.id 
        WHERE r.id = ?
      `, [result.insertId]);
      
      if (rooms.length > 0) {
        const room = rooms[0];
        // Emit to all connected users
        io.emit('room_created', room);
      }
      
      await connection.end();
    } catch (error) {
      console.error('Create room error:', error);
      socket.emit('room_creation_error', 'Failed to create room');
    }
  });

  // Handle typing indicator
  socket.on('typing', (data) => {
    socket.to(`room_${data.roomId}`).emit('user_typing', {
      username: connectedUsers.get(socket.id)?.username,
      roomId: data.roomId
    });
  });

  // Handle user disconnect
  socket.on('disconnect', () => {
    const user = connectedUsers.get(socket.id);
    if (user) {
      socket.broadcast.emit('user_left', user);
      connectedUsers.delete(socket.id);
    }
    console.log('User disconnected:', socket.id);
  });
});

// API Routes
app.get('/api/rooms', async (req, res) => {
  try {
    const connection = await mysql.createConnection(dbConfig);
    const [rooms] = await connection.execute('SELECT * FROM rooms ORDER BY created_at DESC');
    await connection.end();
    res.json(rooms);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch rooms' });
  }
});

app.get('/api/users', async (req, res) => {
  try {
    const connection = await mysql.createConnection(dbConfig);
    const [users] = await connection.execute('SELECT id, username, email, avatar FROM users');
    await connection.end();
    res.json(users);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch users' });
  }
});

// Serve React app
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, '../client/dist/index.html'));
});

const PORT = process.env.PORT || 3001;
server.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
}); 