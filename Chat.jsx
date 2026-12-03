import React, { useState, useEffect, useRef } from 'react';
import { useSearchParams } from 'react-router-dom';
import { apiFetch } from '../utils/apiClient';
import './Chat.css';

const Chat = () => {
  const [searchParams] = useSearchParams();
  const [requestId, setRequestId] = useState('');
  const [senderId, setSenderId] = useState('');
  const [receiverId, setReceiverId] = useState('');
  const [message, setMessage] = useState('');
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(false);
  const [joined, setJoined] = useState(false);
  const [donorContact, setDonorContact] = useState('');
  const [contactError, setContactError] = useState('');
  const endRef = useRef(null);

  const fetchMessages = async () => {
    if (!requestId) return;
    try {
      const res = await fetch(`/api/chat/get?requestId=${requestId}`);
      const data = await res.json();
      setMessages(data);
    } catch { /* silent */ }
  };

  useEffect(() => {
    const searchRequestId = searchParams.get('requestId');
    const searchSenderId = searchParams.get('senderId');
    const searchReceiverId = searchParams.get('receiverId');

    if (searchRequestId) setRequestId(searchRequestId);
    if (searchSenderId) setSenderId(searchSenderId);
    if (searchReceiverId) setReceiverId(searchReceiverId);

    if (searchRequestId && searchSenderId && searchReceiverId) {
      setJoined(true);
    }
  }, [searchParams]);

  useEffect(() => {
    if (!joined) return;
    fetchMessages();
    const interval = setInterval(fetchMessages, 3000); // Poll every 3s
    return () => clearInterval(interval);
  }, [joined, requestId]);

  useEffect(() => {
    if (!joined || !requestId) return;
    const fetchContact = async () => {
      try {
        const res = await fetch(`/api/requests/contact?requestId=${requestId}`);
        const text = await res.text();
        if (text === 'Not allowed') {
          setDonorContact('');
          setContactError('Contact will be available once the request is accepted.');
        } else {
          setDonorContact(text);
          setContactError('');
        }
      } catch {
        setDonorContact('');
        setContactError('Unable to fetch donor contact.');
      }
    };
    fetchContact();
  }, [joined, requestId]);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleJoin = (e) => {
    e.preventDefault();
    if (!requestId || !senderId || !receiverId) return;
    setJoined(true);
  };

  const sendMessage = async (e) => {
    e.preventDefault();
    if (!message.trim()) return;
    setLoading(true);
    try {
      await apiFetch('/api/chat/send', {
        method: 'POST',
        body: JSON.stringify({
          requestId: parseInt(requestId),
          senderId: parseInt(senderId),
          receiverId: parseInt(receiverId),
          message: message.trim(),
        }),
      });
      setMessage('');
      await fetchMessages();
    } catch {
      alert('Failed to send message.');
    } finally {
      setLoading(false);
    }
  };

  const formatTime = (timeStr) => {
    if (!timeStr) return '';
    return new Date(timeStr).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  return (
    <div className="chat-page">
      {!joined ? (
        <div className="chat-join-wrapper">
          <div className="chat-join-card">
            <div className="chat-header-icon">💬</div>
            <h2>Join Chat Room</h2>
            <p>Enter your request ID and user IDs to join the donor-patient chat.</p>
            <form onSubmit={handleJoin} className="join-form">
              <div className="join-form-group">
                <label>Request ID</label>
                <input type="number" placeholder="e.g. 1" value={requestId}
                  onChange={e => setRequestId(e.target.value)} required />
              </div>
              <div className="join-form-group">
                <label>Your User ID (Sender)</label>
                <input type="number" placeholder="e.g. 1" value={senderId}
                  onChange={e => setSenderId(e.target.value)} required />
              </div>
              <div className="join-form-group">
                <label>Other User ID (Receiver)</label>
                <input type="number" placeholder="e.g. 2" value={receiverId}
                  onChange={e => setReceiverId(e.target.value)} required />
              </div>
              <button type="submit" className="join-btn">Enter Chat →</button>
            </form>
          </div>
        </div>
      ) : (
        <div className="chat-room">
          <div className="chat-room-header">
            <button className="back-btn" onClick={() => { setJoined(false); setMessages([]); }}>← Back</button>
            <div className="chat-room-info">
              <h3>💬 Chat — Request #{requestId}</h3>
              <p>You: User #{senderId} ↔ User #{receiverId}</p>
            </div>
            <div className="online-dot"></div>
          </div>

          {donorContact && (
            <div className="chat-contact-banner">Donor contact: {donorContact}</div>
          )}
          {!donorContact && contactError && (
            <div className="chat-error-banner">{contactError}</div>
          )}

          <div className="messages-list">
            {messages.length === 0 && (
              <div className="no-messages">No messages yet. Start the conversation!</div>
            )}
            {messages.map(msg => {
              const isMe = msg.senderId === parseInt(senderId);
              return (
                <div key={msg.id} className={`message-bubble ${isMe ? 'mine' : 'theirs'}`}>
                  <div className="bubble-text">{msg.message}</div>
                  <div className="bubble-time">{formatTime(msg.time)}</div>
                </div>
              );
            })}
            <div ref={endRef} />
          </div>

          <form onSubmit={sendMessage} className="message-input-row">
            <input
              type="text"
              className="message-input"
              placeholder="Type a message..."
              value={message}
              onChange={e => setMessage(e.target.value)}
              disabled={loading}
              autoFocus
            />
            <button type="submit" className="send-btn" disabled={loading || !message.trim()}>
              {loading ? '⏳' : '➤'}
            </button>
          </form>
        </div>
      )}
    </div>
  );
};

export default Chat;
