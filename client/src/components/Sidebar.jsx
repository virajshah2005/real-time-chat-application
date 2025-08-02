import { useState } from 'react';
import { 
  MessageCircle, 
  Users, 
  Hash, 
  LogOut, 
  User, 
  Wifi, 
  WifiOff,
  Plus,
  Settings
} from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';

const Sidebar = ({ 
  rooms, 
  users, 
  currentRoom, 
  onRoomChange, 
  onLogout, 
  user, 
  isConnected 
}) => {
  const [activeTab, setActiveTab] = useState('rooms');
  const [showCreateRoom, setShowCreateRoom] = useState(false);
  const [newRoomData, setNewRoomData] = useState({
    name: '',
    description: '',
    isPrivate: false
  });
  const [isCreatingRoom, setIsCreatingRoom] = useState(false);
  const { socket } = useAuth();

  const handleLogout = () => {
    onLogout();
  };

  const handleCreateRoom = async (e) => {
    e.preventDefault();
    if (!newRoomData.name.trim()) return;

    setIsCreatingRoom(true);
    try {
      socket.emit('create_room', newRoomData);
      setNewRoomData({ name: '', description: '', isPrivate: false });
      setShowCreateRoom(false);
    } catch (error) {
      console.error('Error creating room:', error);
    } finally {
      setIsCreatingRoom(false);
    }
  };

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setNewRoomData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  return (
    <div className="h-full flex flex-col bg-chat-card border-r border-chat-border">
      {/* Header */}
      <div className="p-4 border-b border-chat-border">
        <div className="flex items-center justify-between mb-4">
          <h1 className="text-xl font-bold text-chat-text">Chat App</h1>
          <div className="flex items-center space-x-2">
            <div className={`w-2 h-2 rounded-full ${isConnected ? 'bg-green-500' : 'bg-red-500'}`} />
            {isConnected ? <Wifi className="h-4 w-4 text-green-500" /> : <WifiOff className="h-4 w-4 text-red-500" />}
          </div>
        </div>
        
        {/* User Profile */}
        <div className="flex items-center space-x-3 p-3 bg-chat-bg rounded-lg">
          <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center">
            <User className="h-5 w-5 text-white" />
          </div>
          <div className="flex-1">
            <p className="text-sm font-medium text-chat-text">{user?.username}</p>
            <p className="text-xs text-chat-muted">{user?.email}</p>
          </div>
          <button
            onClick={handleLogout}
            className="p-2 text-chat-muted hover:text-chat-text hover:bg-chat-bg rounded-lg transition-colors"
          >
            <LogOut className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Tab Navigation */}
      <div className="flex border-b border-chat-border">
        <button
          onClick={() => setActiveTab('rooms')}
          className={`flex-1 py-3 px-4 text-sm font-medium transition-colors ${
            activeTab === 'rooms'
              ? 'text-blue-400 border-b-2 border-blue-400'
              : 'text-chat-muted hover:text-chat-text'
          }`}
        >
          <Hash className="h-4 w-4 inline mr-2" />
          Rooms
        </button>
        <button
          onClick={() => setActiveTab('users')}
          className={`flex-1 py-3 px-4 text-sm font-medium transition-colors ${
            activeTab === 'users'
              ? 'text-blue-400 border-b-2 border-blue-400'
              : 'text-chat-muted hover:text-chat-text'
          }`}
        >
          <Users className="h-4 w-4 inline mr-2" />
          Users
        </button>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto">
        {activeTab === 'rooms' && (
          <div className="p-4">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold text-chat-text">Chat Rooms</h2>
              <button
                onClick={() => setShowCreateRoom(!showCreateRoom)}
                className="p-2 text-chat-muted hover:text-chat-text hover:bg-chat-bg rounded-lg transition-colors"
              >
                <Plus className="h-4 w-4" />
              </button>
            </div>

            {/* Create Room Form */}
            {showCreateRoom && (
              <div className="mb-4 p-4 bg-chat-bg rounded-lg border border-chat-border">
                <h3 className="text-sm font-medium text-chat-text mb-2">Create New Room</h3>
                <form onSubmit={handleCreateRoom} className="space-y-3">
                  <input
                    type="text"
                    name="name"
                    placeholder="Room name"
                    value={newRoomData.name}
                    onChange={handleInputChange}
                    className="w-full p-2 bg-chat-card border border-chat-border rounded text-chat-text placeholder-chat-muted focus:outline-none focus:ring-2 focus:ring-blue-500"
                    required
                  />
                  <textarea
                    name="description"
                    placeholder="Room description (optional)"
                    value={newRoomData.description}
                    onChange={handleInputChange}
                    className="w-full p-2 bg-chat-card border border-chat-border rounded text-chat-text placeholder-chat-muted focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
                    rows="2"
                  />
                  <label className="flex items-center space-x-2 text-sm text-chat-text">
                    <input
                      type="checkbox"
                      name="isPrivate"
                      checked={newRoomData.isPrivate}
                      onChange={handleInputChange}
                      className="rounded border-gray-600 text-blue-600 focus:ring-blue-500"
                    />
                    <span>Private room</span>
                  </label>
                  <div className="flex space-x-2">
                    <button 
                      type="submit"
                      disabled={isCreatingRoom || !newRoomData.name.trim()}
                      className="flex-1 py-2 px-3 bg-blue-600 text-white rounded text-sm hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      {isCreatingRoom ? 'Creating...' : 'Create'}
                    </button>
                    <button 
                      type="button"
                      onClick={() => {
                        setShowCreateRoom(false);
                        setNewRoomData({ name: '', description: '', isPrivate: false });
                      }}
                      className="flex-1 py-2 px-3 bg-chat-border text-chat-text rounded text-sm hover:bg-gray-600 transition-colors"
                    >
                      Cancel
                    </button>
                  </div>
                </form>
              </div>
            )}

            {/* Rooms List */}
            <div className="space-y-2">
              {rooms.map((room) => (
                <button
                  key={room.id}
                  onClick={() => onRoomChange(room)}
                  className={`w-full p-3 text-left rounded-lg transition-all duration-200 ${
                    currentRoom?.id === room.id
                      ? 'bg-blue-600 text-white'
                      : 'text-chat-text hover:bg-chat-bg'
                  }`}
                >
                  <div className="flex items-center space-x-3">
                    <MessageCircle className="h-4 w-4" />
                    <div className="flex-1">
                      <p className="font-medium">{room.name}</p>
                      {room.description && (
                        <p className={`text-xs ${currentRoom?.id === room.id ? 'text-blue-100' : 'text-chat-muted'}`}>
                          {room.description}
                        </p>
                      )}
                    </div>
                    {room.is_private && (
                      <div className="w-2 h-2 bg-yellow-500 rounded-full"></div>
                    )}
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'users' && (
          <div className="p-4">
            <h2 className="text-lg font-semibold text-chat-text mb-4">Online Users</h2>
            <div className="space-y-2">
              {users.map((userItem) => (
                <div
                  key={userItem.id}
                  className="flex items-center space-x-3 p-3 rounded-lg hover:bg-chat-bg transition-colors"
                >
                  <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center">
                    <User className="h-4 w-4 text-white" />
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-medium text-chat-text">{userItem.username}</p>
                    <p className="text-xs text-chat-muted">{userItem.email}</p>
                  </div>
                  <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Footer */}
      <div className="p-4 border-t border-chat-border">
        <div className="flex items-center justify-between text-xs text-chat-muted">
          <span>Connected users: {users.length}</span>
          <span>Rooms: {rooms.length}</span>
        </div>
      </div>
    </div>
  );
};

export default Sidebar; 