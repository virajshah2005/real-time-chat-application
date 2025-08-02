import { useState, useRef, useEffect } from 'react';
import { format } from 'date-fns';
import { 
  Send, 
  Paperclip, 
  Image, 
  File, 
  Smile,
  Mic,
  AtSign,
  Hash
} from 'lucide-react';

const MessageArea = ({ 
  room, 
  messages, 
  onSendMessage, 
  onTyping, 
  typingUsers, 
  user, 
  messagesEndRef 
}) => {
  const [message, setMessage] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [showEmojiPicker, setShowEmojiPicker] = useState(false);
  const fileInputRef = useRef(null);
  const typingTimeoutRef = useRef(null);

  const handleSendMessage = (e) => {
    e.preventDefault();
    if (message.trim()) {
      onSendMessage(message);
      setMessage('');
      setIsTyping(false);
    }
  };

  const handleTyping = (e) => {
    setMessage(e.target.value);
    
    if (!isTyping) {
      setIsTyping(true);
      onTyping();
    }

    // Clear existing timeout
    if (typingTimeoutRef.current) {
      clearTimeout(typingTimeoutRef.current);
    }

    // Set new timeout
    typingTimeoutRef.current = setTimeout(() => {
      setIsTyping(false);
    }, 1000);
  };

  const handleFileUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      // For now, we'll just send the file name as a message
      // In a real app, you'd upload the file to a server and get a URL
      onSendMessage(`📎 ${file.name}`, 'file', file.name);
    }
  };

  const handleEmojiClick = (emoji) => {
    setMessage(prev => prev + emoji);
    setShowEmojiPicker(false);
  };

  const emojis = ['😊', '😂', '❤️', '👍', '🎉', '🔥', '💯', '👏', '🙌', '🤔', '😎', '🤯', '🥳', '😍', '🤩'];

  return (
    <div className="flex-1 flex flex-col bg-gray-900">
      {/* Channel Header */}
      <div className="p-4 border-b border-gray-700 bg-gray-800">
        <div className="flex items-center space-x-3">
          <Hash className="h-5 w-5 text-gray-400" />
          <div>
            <h2 className="text-lg font-semibold text-white">{room.name}</h2>
            {room.description && (
              <p className="text-sm text-gray-400">{room.description}</p>
            )}
          </div>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.length === 0 ? (
          <div className="text-center py-8">
            <div className="text-4xl mb-4">🎉</div>
            <h3 className="text-xl font-bold text-white mb-2">Welcome to #{room.name}!</h3>
            <p className="text-gray-400">This is the beginning of the #{room.name} channel.</p>
          </div>
        ) : (
          messages.map((msg) => (
            <MessageBubble key={msg.id} message={msg} currentUser={user} />
          ))
        )}
        
        {/* Typing Indicators */}
        {typingUsers.length > 0 && (
          <div className="flex items-center space-x-2 text-gray-400 text-sm italic">
            <div className="flex space-x-1">
              <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
              <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
              <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
            </div>
            <span>{typingUsers.map(u => u.username).join(', ')} is typing...</span>
          </div>
        )}
        
        <div ref={messagesEndRef} />
      </div>

      {/* Message Input */}
      <div className="p-4 border-t border-gray-700 bg-gray-800">
        <form onSubmit={handleSendMessage} className="flex items-end space-x-3">
          {/* File Upload */}
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="p-2 text-gray-400 hover:text-white hover:bg-gray-700 rounded-lg transition-colors"
            title="Upload file"
          >
            <Paperclip className="h-5 w-5" />
          </button>

          {/* Emoji Picker */}
          <div className="relative">
            <button
              type="button"
              onClick={() => setShowEmojiPicker(!showEmojiPicker)}
              className="p-2 text-gray-400 hover:text-white hover:bg-gray-700 rounded-lg transition-colors"
              title="Add emoji"
            >
              <Smile className="h-5 w-5" />
            </button>
            
            {showEmojiPicker && (
              <div className="absolute bottom-full right-0 mb-2 discord-emoji-picker p-3">
                <div className="grid grid-cols-5 gap-2">
                  {emojis.map((emoji, index) => (
                    <button
                      key={index}
                      type="button"
                      onClick={() => handleEmojiClick(emoji)}
                      className="p-2 hover:bg-gray-600 rounded text-lg transition-colors"
                    >
                      {emoji}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Message Input */}
          <div className="flex-1">
            <div className="relative">
              <input
                value={message}
                onChange={handleTyping}
                placeholder={`Message #${room.name}`}
                className="w-full p-3 bg-gray-700 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500 transition-all duration-200"
              />
              <div className="absolute right-3 top-1/2 transform -translate-y-1/2 flex items-center space-x-2">
                <button type="button" className="text-gray-400 hover:text-white">
                  <AtSign className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>

          {/* Send Button */}
          <button
            type="submit"
            disabled={!message.trim()}
            className="p-3 bg-purple-600 text-white rounded-lg hover:bg-purple-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            title="Send message"
          >
            <Send className="h-5 w-5" />
          </button>

          {/* Voice Message */}
          <button
            type="button"
            className="p-3 text-gray-400 hover:text-white hover:bg-gray-700 rounded-lg transition-colors"
            title="Voice message"
          >
            <Mic className="h-5 w-5" />
          </button>
        </form>

        {/* Hidden file input */}
        <input
          ref={fileInputRef}
          type="file"
          onChange={handleFileUpload}
          className="hidden"
          accept="image/*,.pdf,.doc,.docx,.txt"
        />
      </div>
    </div>
  );
};

// Message Bubble Component
const MessageBubble = ({ message, currentUser }) => {
  const isOwnMessage = message.sender_id === currentUser?.id;
  const messageTime = format(new Date(message.created_at), 'HH:mm');

  const renderMessageContent = () => {
    switch (message.message_type) {
      case 'file':
        return (
          <div className="flex items-center space-x-2 p-2 bg-gray-700 rounded">
            <File className="h-4 w-4 text-blue-400" />
            <span className="text-blue-400">{message.content}</span>
          </div>
        );
      case 'image':
        return (
          <div>
            <img src={message.file_url} alt="Shared image" className="max-w-xs rounded" />
          </div>
        );
      default:
        return <span className="text-gray-100">{message.content}</span>;
    }
  };

  return (
    <div className={`flex ${isOwnMessage ? 'justify-end' : 'justify-start'}`}>
      <div className={`max-w-xs lg:max-w-md ${isOwnMessage ? 'order-2' : 'order-1'}`}>
        <div className={`p-3 rounded-lg discord-message ${isOwnMessage ? 'own' : ''}`}>
          {!isOwnMessage && (
            <div className="flex items-center space-x-2 mb-2">
              <div className="w-6 h-6 bg-purple-500 rounded-full flex items-center justify-center">
                <span className="text-white text-xs font-bold">{message.username?.charAt(0)}</span>
              </div>
              <div className="flex items-center space-x-2">
                <span className="text-sm font-medium text-white">{message.username}</span>
                <span className="text-xs text-gray-400">{messageTime}</span>
              </div>
            </div>
          )}
          
          <div className="ml-8">
            {renderMessageContent()}
            {isOwnMessage && (
              <div className="text-xs text-gray-400 mt-1 text-right">{messageTime}</div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default MessageArea; 