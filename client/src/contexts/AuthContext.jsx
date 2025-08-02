import { createContext, useContext, useState, useEffect } from 'react';
import { io } from 'socket.io-client';
import toast from 'react-hot-toast';

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [socket, setSocket] = useState(null);
  const [isConnected, setIsConnected] = useState(false);

  useEffect(() => {
    // Initialize socket connection
    const newSocket = io('http://localhost:3001');
    setSocket(newSocket);

    // Socket event listeners
    newSocket.on('connect', () => {
      setIsConnected(true);
      console.log('Connected to server');
    });

    newSocket.on('disconnect', () => {
      setIsConnected(false);
      console.log('Disconnected from server');
    });

    newSocket.on('login_success', (userData) => {
      console.log('Login success:', userData);
      setUser(userData);
      toast.success(`Welcome back, ${userData.username}!`);
    });

    newSocket.on('login_error', (error) => {
      console.log('Login error:', error);
      toast.error(error || 'Login failed');
    });

    newSocket.on('register_success', (userData) => {
      console.log('Register success:', userData);
      setUser(userData);
      toast.success(`Welcome, ${userData.username}!`);
    });

    newSocket.on('register_error', (error) => {
      toast.error(error || 'Registration failed');
    });

    newSocket.on('user_joined', (userData) => {
      toast.success(`${userData.username} joined the chat`);
    });

    newSocket.on('user_left', (userData) => {
      toast(`${userData.username} left the chat`, {
        icon: '👋',
      });
    });

    return () => {
      newSocket.close();
    };
  }, []);

  const login = (userData) => {
    console.log('Attempting login with:', userData);
    if (socket) {
      socket.emit('user_login', userData);
    } else {
      console.log('No socket available for login');
    }
  };

  const register = (userData) => {
    if (socket) {
      socket.emit('user_register', userData);
    }
  };

  const logout = () => {
    setUser(null);
    toast.success('Logged out successfully');
  };

  const value = {
    user,
    socket,
    isConnected,
    login,
    register,
    logout,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}; 