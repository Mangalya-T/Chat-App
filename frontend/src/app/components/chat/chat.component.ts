import { Component, OnInit } from '@angular/core';
import { ChatService } from '../../services/chat.service';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-chat',
  templateUrl: './chat.component.html',
  styleUrls: ['./chat.component.css']
})
export class ChatComponent implements OnInit {
  sender = localStorage.getItem('username')!;
  receiver = '';
  message = '';
  messages: any[] = [];
  users: string[] = [];

  constructor(private chatService: ChatService, private http: HttpClient) {}

  ngOnInit() {
    if (!this.sender) location.href = '/login';

    this.chatService.join(this.sender);
    this.chatService.receiveMessage((msg) => {
      if (msg.sender === this.receiver || msg.receiver === this.sender) {
        this.messages.push(msg);
      }
    });

    this.http.get<any[]>('http://localhost:3000/api/auth/users').subscribe(data => {
      this.users = data.map(u => u.username).filter(u => u !== this.sender);
    });
  }

  selectReceiver(user: string) {
    this.receiver = user;
    this.loadChat();
  }

  loadChat() {
    this.chatService.getMessages(this.sender, this.receiver).subscribe((msgs: any) => {
      this.messages = msgs;
    });
  }

  send() {
    if (!this.message.trim()) return;
    this.chatService.sendMessage(this.sender, this.receiver, this.message);
    this.messages.push({ sender: this.sender, message: this.message });
    this.message = '';
  }

  logout() {
    localStorage.removeItem('username');
    location.href = '/login';
  }
}
