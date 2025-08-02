import { Injectable } from '@angular/core';
import { io } from 'socket.io-client';
import { HttpClient } from '@angular/common/http';

@Injectable({ providedIn: 'root' })
export class ChatService {
  socket = io('http://localhost:3000');

  constructor(private http: HttpClient) {}

  join(username: string) {
    this.socket.emit('join', { username });
  }

sendMessage(sender: string, receiver: string, message: string) {
  this.socket.emit('privateMessage', { sender, receiver, message });
  this.http.post('http://localhost:3000/api/chat/send', {
    sender, receiver, message
  }).subscribe(); // This saves message to MongoDB
}


  getMessages(user1: string, user2: string) {
    return this.http.get(`http://localhost:3000/api/chat/get/${user1}/${user2}`);
  }

  receiveMessage(callback: (data: any) => void) {
    this.socket.on('receiveMessage', callback);
  }
}
