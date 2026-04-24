import React, { useState, useEffect, useRef } from 'react';
import { Send, Paperclip, Search, MoreVertical, Hash, Image as ImageIcon, FileText, Download, UserCircle2 } from 'lucide-react';
import useFetch from '../../../Hooks/useFetch';
import { useUser } from '../../../Context/UserContext';
import io from 'socket.io-client';

const socket = io("http://localhost:5000", { withCredentials: true });

const Chat = () => {
  const { fetchData } = useFetch();
  const { user } = useUser();
  const [channels, setChannels] = useState([]);
  const [activeEvent, setActiveEvent] = useState(null);
  const [messages, setMessages] = useState([]);
  const [newMessage, setNewMessage] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  
  const fileInputRef = useRef(null);
  const messagesEndRef = useRef(null);

  // 1. Fetch Events
  useEffect(() => {
    if (user) {
      fetchEvents();
    }
  }, [user]);

  async function fetchEvents() {
    if (user.role === 'organizer') {
      const data = await fetchData("http://localhost:5000/event/getAll", "get");
      if (data?.events) setChannels(data.events);
    } else {
      const data = await fetchData("http://localhost:5000/event/getAllEvents", "post", { userId: user.id });
      if (data?.events) {
        const approvedEvents = data.events.filter(e => e.eventParticipants && e.eventParticipants.length > 0 && e.eventParticipants[0].status === 'approved');
        setChannels(approvedEvents);
      }
    }
  }

  // 2. Fetch Chat History & Join Room
  useEffect(() => {
    if (activeEvent) {
      fetchHistory(activeEvent);
      socket.emit("join_event", activeEvent);
    }
  }, [activeEvent]);

  async function fetchHistory(eventId) {
    const data = await fetchData(`http://localhost:5000/chat/${eventId}`, "get");
    if (data?.success) {
      setMessages(data.messages);
      scrollToBottom();
    }
  }

  // 3. Socket Receive
  useEffect(() => {
    const handleReceive = (msg) => {
      setMessages((prev) => [...prev, msg]);
      scrollToBottom();
    };
    socket.on("receive_message", handleReceive);
    return () => socket.off("receive_message", handleReceive);
  }, []);

  const scrollToBottom = () => {
    setTimeout(() => {
      messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }, 100);
  };

  // 4. Send Message
  const handleSendMessage = async (e) => {
    e?.preventDefault();
    if (!newMessage.trim() || !activeEvent) return;

    const data = await fetchData("http://localhost:5000/chat/send", "post", {
      eventId: activeEvent,
      message: newMessage
    });

    if (data?.success) {
      socket.emit("send_message", { eventId: activeEvent, message: data.message });
      setNewMessage("");
    }
  };

  // 5. Upload File
  const handleFileUpload = async (e) => {
    const file = e.target.files[0];
    if (!file || !activeEvent) return;

    const formData = new FormData();
    formData.append("file", file);
    formData.append("eventId", activeEvent);

    const data = await fetchData("http://localhost:5000/chat/upload", "post", formData, true);

    if (data?.success) {
      socket.emit("send_message", { eventId: activeEvent, message: data.message });
    }
    // reset input
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  const filteredChannels = channels.filter(c => c.name.toLowerCase().includes(searchTerm.toLowerCase()));
  const activeChannel = channels.find(c => c.id === activeEvent);

  const formatTime = (dateString) => {
    return new Date(dateString).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  return (
    <div className="h-[calc(100vh-120px)] flex bg-surface border border-surface-dark rounded-3xl overflow-hidden shadow-sm animate-in fade-in duration-500">
      
      {/* LEFT: Sidebar */}
      <div className="w-80 border-r border-surface-dark flex flex-col bg-app-bg/30">
        <div className="p-6">
          <h2 className="text-xl font-black text-text-main mb-4">Event Chats</h2>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-text-muted" size={18} />
            <input 
              type="text" 
              placeholder="Search events..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 bg-surface border border-surface-dark rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary/20"
            />
          </div>
        </div>

        <div className="flex-1 overflow-y-auto">
          {filteredChannels.length === 0 ? (
            <p className="text-center text-text-muted text-sm mt-10">No events found.</p>
          ) : (
            filteredChannels.map((chat) => (
              <button
                key={chat.id}
                onClick={() => setActiveEvent(chat.id)}
                className={`w-full p-4 flex gap-3 transition-colors border-b border-surface-dark/50 ${
                  activeEvent === chat.id ? 'bg-white shadow-sm' : 'hover:bg-surface'
                }`}
              >
                <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center text-primary font-bold shrink-0">
                  <Hash size={20} />
                </div>
                <div className="flex-1 text-left overflow-hidden">
                  <div className="flex justify-between items-center mb-1">
                    <h4 className="font-bold text-text-main truncate">{chat.name}</h4>
                  </div>
                  <p className="text-xs text-text-muted truncate">Tap to view conversation</p>
                </div>
              </button>
            ))
          )}
        </div>
      </div>

      {/* RIGHT: Chat Window */}
      <div className="flex-1 flex flex-col bg-white">
        
        {!activeEvent ? (
           <div className="flex-1 flex flex-col items-center justify-center bg-app-bg/10">
              <Hash size={64} className="text-surface-dark mb-4" />
              <h3 className="text-xl font-black text-text-main">Select an Event</h3>
              <p className="text-text-muted mt-2">Choose an event from the sidebar to start chatting.</p>
           </div>
        ) : (
          <>
            {/* Chat Header */}
            <div className="p-4 border-b border-surface-dark flex justify-between items-center">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-primary text-white rounded-lg flex items-center justify-center font-bold">
                  {activeChannel?.name?.charAt(0).toUpperCase()}
                </div>
                <div>
                  <h3 className="font-bold text-text-main">{activeChannel?.name}</h3>
                  <p className="text-xs text-emerald-500 font-bold flex items-center gap-1">
                    <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse"></span>
                    Live Chat
                  </p>
                </div>
              </div>
              <button className="text-text-muted hover:text-text-main p-2 rounded-lg hover:bg-app-bg">
                <MoreVertical size={20} />
              </button>
            </div>

            {/* Message Area */}
            <div className="flex-1 overflow-y-auto p-6 space-y-6 bg-app-bg/10">
              {messages.length === 0 && (
                <div className="text-center py-10">
                  <p className="text-text-muted italic">No messages yet. Say hello!</p>
                </div>
              )}
              {messages.map((msg) => {
                const isMe = msg.sender_id === user.id;
                
                return (
                  <div key={msg.id} className={`flex ${isMe ? 'justify-end' : 'justify-start'}`}>
                    <div className={`max-w-[70%] ${isMe ? 'order-2' : 'order-1'}`}>
                      {!isMe && (
                        <div className="flex items-center gap-1 mb-1 ml-1">
                          <UserCircle2 size={12} className="text-primary" />
                          <p className="text-[10px] font-black text-text-muted uppercase tracking-wider">{msg.sender?.name}</p>
                          {msg.sender?.role === 'organizer' && (
                             <span className="bg-amber-100 text-amber-700 text-[8px] px-1.5 py-0.5 rounded font-bold ml-1">HOST</span>
                          )}
                        </div>
                      )}
                      
                      <div className={`p-4 rounded-2xl shadow-sm ${
                        isMe 
                        ? 'bg-primary text-white rounded-tr-none' 
                        : 'bg-surface border border-surface-dark text-text-main rounded-tl-none'
                      }`}>
                        
                        {/* If there's a file attached */}
                        {msg.file_url && (
                          <div className="mb-2">
                             {msg.file_type === 'image' ? (
                               <a href={`http://localhost:5000${msg.file_url}`} target="_blank" rel="noreferrer">
                                 <img src={`http://localhost:5000${msg.file_url}`} alt="attachment" className="max-w-full rounded-xl object-cover max-h-60" />
                               </a>
                             ) : (
                               <a href={`http://localhost:5000${msg.file_url}`} target="_blank" rel="noreferrer" className="flex items-center gap-3 bg-black/10 p-3 rounded-xl hover:bg-black/20 transition-colors">
                                 <FileText size={24} />
                                 <div className="text-left flex-1 overflow-hidden">
                                   <p className="text-sm font-bold truncate">Attached File</p>
                                   <p className="text-[10px] opacity-70 italic flex items-center gap-1"><Download size={10} /> Click to download</p>
                                 </div>
                               </a>
                             )}
                          </div>
                        )}

                        {/* Text Message */}
                        {msg.message && (
                          <p className="text-sm leading-relaxed whitespace-pre-wrap">{msg.message}</p>
                        )}
                      </div>
                      <p className={`text-[9px] mt-1.5 font-bold text-text-muted/60 uppercase ${isMe ? 'text-right mr-1' : 'ml-1'}`}>
                        {formatTime(msg.created_at)}
                      </p>
                    </div>
                  </div>
                );
              })}
              <div ref={messagesEndRef} />
            </div>

            {/* Input Area */}
            <form onSubmit={handleSendMessage} className="p-4 border-t border-surface-dark bg-white">
              <div className="flex items-center gap-3 bg-app-bg p-2 rounded-2xl border border-surface-dark focus-within:border-primary/50 transition-colors">
                
                {/* Hidden File Input */}
                <input 
                  type="file" 
                  ref={fileInputRef} 
                  onChange={handleFileUpload} 
                  className="hidden" 
                />

                <button 
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="p-2 text-text-muted hover:text-primary transition-colors cursor-pointer"
                  title="Attach File/Image"
                >
                  <Paperclip size={20} />
                </button>
                
                <input 
                  type="text" 
                  value={newMessage}
                  onChange={(e) => setNewMessage(e.target.value)}
                  placeholder="Type your message here..."
                  className="flex-1 bg-transparent border-none focus:outline-none text-sm px-2 text-text-main"
                />
                
                <button 
                  type="submit"
                  disabled={!newMessage.trim()}
                  className="bg-primary text-white p-2.5 rounded-xl hover:bg-primary-dark transition-all shadow-md shadow-primary/20 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:bg-primary"
                >
                  <Send size={18} />
                </button>
              </div>
            </form>
          </>
        )}
      </div>
    </div>
  );
};

export default Chat;