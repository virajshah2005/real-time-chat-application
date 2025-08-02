import { useState, useEffect, useRef } from 'react';
import { useAuth } from '../contexts/AuthContext';
import Sidebar from './Sidebar';
import MessageArea from './MessageArea';
import Profile from './Profile';
import { LogOut, Menu, X, Hash, Users, Settings, Mic, Headphones, Plus } from 'lucide-react';

const Chat = () => {
  const { user, logout, socket, isConnected } = useAuth();
  const [currentRoom, setCurrentRoom] = useState(null);
  const [messages, setMessages] = useState([]);
  const [rooms, setRooms] = useState([]);
  const [users, setUsers] = useState([]);
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [typingUsers, setTypingUsers] = useState([]);
  const [activeTab, setActiveTab] = useState('channels');
  const [showProfile, setShowProfile] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  useEffect(() => {
    console.log('Chat component mounted, user:', user, 'socket:', socket, 'isConnected:', isConnected);
    
    if (!socket) {
      console.log('No socket available');
      return;
    }

    // Fetch rooms and users
    const fetchData = async () => {
      try {
        console.log('Fetching rooms and users...');
        const [roomsResponse, usersResponse] = await Promise.all([
          fetch('/api/rooms'),
          fetch('/api/users')
        ]);
        
        const roomsData = await roomsResponse.json();
        const usersData = await usersResponse.json();
        
        console.log('Fetched rooms:', roomsData);
        console.log('Fetched users:', usersData);
        
        setRooms(roomsData);
        setUsers(usersData);
        
        // Join the first room by default
        if (roomsData.length > 0 && !currentRoom) {
          console.log('Joining first room:', roomsData[0]);
          setCurrentRoom(roomsData[0]);
          socket.emit('join_room', roomsData[0].id);
        }
      } catch (error) {
        console.error('Error fetching data:', error);
      }
    };

    fetchData();

    // Socket event listeners
    socket.on('room_messages', (roomMessages) => {
      console.log('Received room messages:', roomMessages);
      setMessages(roomMessages);
    });

    socket.on('new_message', (message) => {
      console.log('Received new message:', message);
      setMessages(prev => [...prev, message]);
    });

    socket.on('user_typing', (data) => {
      console.log('User typing:', data);
      setTypingUsers(prev => {
        const filtered = prev.filter(u => u.username !== data.username);
        return [...filtered, data];
      });
    });

    socket.on('room_created', (newRoom) => {
      console.log('Room created:', newRoom);
      setRooms(prev => [...prev, newRoom]);
    });

    socket.on('room_creation_error', (error) => {
      console.error('Room creation error:', error);
      // You can add toast notification here
    });

    return () => {
      socket.off('room_messages');
      socket.off('new_message');
      socket.off('user_typing');
      socket.off('room_created');
      socket.off('room_creation_error');
    };
  }, [socket, currentRoom]);

  const handleRoomChange = (room) => {
    console.log('Changing to room:', room);
    setCurrentRoom(room);
    setMessages([]);
    setTypingUsers([]);
    socket.emit('join_room', room.id);
  };

  const handleSendMessage = (messageContent, type = 'text', fileUrl = null) => {
    if (!currentRoom || !messageContent.trim()) {
      console.log('Cannot send message - no room or empty content');
      return;
    }

    console.log('Sending message:', { content: messageContent, roomId: currentRoom.id, type, fileUrl });
    socket.emit('send_message', {
      content: messageContent,
      roomId: currentRoom.id,
      type,
      fileUrl
    });
  };

  const handleTyping = () => {
    if (!currentRoom) return;
    socket.emit('typing', { roomId: currentRoom.id });
  };

  const handleLogout = () => {
    logout();
  };

  console.log('Chat render - currentRoom:', currentRoom, 'messages:', messages.length, 'rooms:', rooms.length);

  return (
    <div className="h-screen bg-gray-900 flex">
      {/* Server Sidebar (ChatBot-style) */}
      <div className="w-16 bg-gray-800 flex flex-col items-center py-4 space-y-2">
        {/* Home Server */}
        <div className="discord-server-icon cursor-pointer">
          <Hash className="h-6 w-6" />
        </div>
        
        {/* Separator */}
        <div className="w-8 h-px bg-gray-600"></div>
        
        {/* Add Server Button */}
        <div className="discord-server-icon cursor-pointer hover:bg-green-500">
          <Plus className="h-6 w-6" />
        </div>
      </div>

      {/* Channel Sidebar */}
      <div className={`${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'} lg:translate-x-0 fixed lg:static inset-y-0 left-16 z-40 w-60 discord-sidebar transition-transform duration-300 ease-in-out`}>
        <div className="flex flex-col h-full">
          {/* Server Header */}
          <div className="p-4 border-b border-gray-700">
            <h1 className="text-lg font-bold text-white">ChatBot Clone</h1>
            <div className="flex items-center space-x-2 mt-2">
              <div className={`w-2 h-2 rounded-full ${isConnected ? 'bg-green-500' : 'bg-red-500'}`} />
              <span className="text-xs text-gray-400">
                {isConnected ? 'Connected' : 'Disconnected'}
              </span>
            </div>
          </div>

          {/* Tab Navigation */}
          <div className="flex border-b border-gray-700">
            <button
              onClick={() => setActiveTab('channels')}
              className={`flex-1 py-3 px-4 text-sm font-medium transition-colors ${
                activeTab === 'channels'
                  ? 'text-white border-b-2 border-purple-500'
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              <Hash className="h-4 w-4 inline mr-2" />
              Channels
            </button>
            <button
              onClick={() => setActiveTab('members')}
              className={`flex-1 py-3 px-4 text-sm font-medium transition-colors ${
                activeTab === 'members'
                  ? 'text-white border-b-2 border-purple-500'
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              <Users className="h-4 w-4 inline mr-2" />
              Members
            </button>
          </div>

          {/* Content */}
          <div className="flex-1 overflow-y-auto">
            {activeTab === 'channels' && (
              <div className="p-4">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-sm font-semibold text-gray-300 uppercase tracking-wide">Text Channels</h2>
                  <button className="text-gray-400 hover:text-white">
                    <Plus className="h-4 w-4" />
                  </button>
                </div>

                <div className="space-y-1">
                  {rooms.map((room) => (
                    <button
                      key={room.id}
                      onClick={() => handleRoomChange(room)}
                      className={`w-full text-left px-2 py-1 rounded discord-channel ${
                        currentRoom?.id === room.id ? 'active' : ''
                      }`}
                    >
                      <div className="flex items-center space-x-2">
                        <Hash className="h-4 w-4" />
                        <span>{room.name}</span>
                        {room.is_private && (
                          <div className="w-2 h-2 bg-yellow-500 rounded-full"></div>
                        )}
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'members' && (
              <div className="p-4">
                <h2 className="text-sm font-semibold text-gray-300 uppercase tracking-wide mb-4">Online — {users.length}</h2>
                <div className="space-y-1">
                  {users.map((userItem) => (
                    <div key={userItem.id} className="flex items-center space-x-2 px-2 py-1 rounded hover:bg-gray-700">
                      <div className="w-6 h-6 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center">
                        <span className="text-xs text-white font-medium">
                          {userItem.username.charAt(0).toUpperCase()}
                        </span>
                      </div>
                      <span className="text-sm text-gray-300">{userItem.username}</span>
                      <div className="w-2 h-2 bg-green-500 rounded-full ml-auto"></div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* User Controls */}
          <div className="p-4 border-t border-gray-700">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center">
                  <span className="text-sm text-white font-medium">
                    {user?.username?.charAt(0).toUpperCase()}
                  </span>
                </div>
                <div>
                  <p className="text-sm font-medium text-white">{user?.username}</p>
                  <p className="text-xs text-gray-400">Online</p>
                </div>
              </div>
              <div className="flex items-center space-x-1">
                <button
                  onClick={() => setShowProfile(true)}
                  className="p-1 text-gray-400 hover:text-white transition-colors"
                  title="User Settings"
                >
                  <Settings className="h-4 w-4" />
                </button>
                <button
                  className="p-1 text-gray-400 hover:text-white transition-colors"
                  title="Mute"
                >
                  <Mic className="h-4 w-4" />
                </button>
                <button
                  className="p-1 text-gray-400 hover:text-white transition-colors"
                  title="Deafen"
                >
                  <Headphones className="h-4 w-4" />
                </button>
                <button
                  onClick={handleLogout}
                  className="p-1 text-gray-400 hover:text-white transition-colors"
                  title="Logout"
                >
                  <LogOut className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Sidebar Toggle */}
      <button
        onClick={() => setIsSidebarOpen(!isSidebarOpen)}
        className="lg:hidden fixed top-4 left-20 z-50 p-2 bg-gray-800 rounded-lg text-white"
      >
        {isSidebarOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
      </button>

      {/* Main Chat Area */}
      <div className="flex-1 flex flex-col">
        {currentRoom ? (
          <MessageArea
            room={currentRoom}
            messages={messages}
            onSendMessage={handleSendMessage}
            onTyping={handleTyping}
            typingUsers={typingUsers}
            user={user}
            messagesEndRef={messagesEndRef}
          />
        ) : (
          <div className="flex-1 flex items-center justify-center">
            <div className="text-center">
              <div className="text-6xl mb-4">🎉</div>
              <h2 className="text-2xl font-bold text-white mb-2">Welcome to ChatApp!</h2>
              <p className="text-gray-400">Select a channel to start chatting</p>
            </div>
          </div>
        )}
      </div>

      {/* Profile Modal */}
      <Profile isOpen={showProfile} onClose={() => setShowProfile(false)} />
    </div>
  );
};

export default Chat; 