import { Component, ElementRef, ViewChild, AfterViewChecked } from '@angular/core';
import { RouterLink } from '@angular/router';
import { NgClass, NgIf, NgFor } from '@angular/common'; // Fixes ngClass, ngIf, & ngFor errors
import { FormsModule } from '@angular/forms'; // Fixes ngModel input binding error

// 1. FIXED: Added the missing Message interface definition
interface Message {
  sender: 'user' | 'system';
  text: string;
}

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [
    RouterLink,
    NgClass,
    NgIf,
    NgFor,
    FormsModule
  ],
  templateUrl: './contact.html',
  styleUrl: './contact.css'
})
// 2. FIXED: Added 'implements AfterViewChecked' so your scrolling lifecycle hook works properly
export class Contact implements AfterViewChecked {
  @ViewChild('scrollContainer') private scrollContainer!: ElementRef;

  // AI Chatbot State Variables
  isOpen = false;
  userInput = '';

  messages: Message[] = [
    { sender: 'system', text: '✨ Welcome to ROG Shop\nExperience innovation, power, and performance in every setup.\nFrom gaming laptops to accessories, we bring you the tools to play, create, and achieve more. 🎮⚡'
    }
  ];

  ngAfterViewChecked() {
    this.scrollToBottom();
  }

  toggleAIChat(): void {
    this.isOpen = !this.isOpen;
  }

  sendAIMessage(): void {
    const text = this.userInput.trim();
    if (!text) return;

    // Push User Message
    this.messages.push({ sender: 'user', text: text });
    this.userInput = '';

    // Mock AI Response processing logic
    setTimeout(() => {
      let reply = "Got it! Let me find the perfect hardware choice for you. Feel free to contact our local support desk as well.";
      const lowerText = text.toLowerCase();

      if (lowerText.includes('asus') || lowerText.includes('rog')) {
        reply = `Our <strong>ASUS ROG Strix</strong> setups feature top-tier graphics cards and custom discounts up to 20%! Check out our items above.`;
      } else if (lowerText.includes('price') || lowerText.includes('discount')) {
        reply = `Prices for gaming laptops start from $319.00 up to $10,000.00 for premium hardware custom-delivered right here in Cambodia!`;
      }

      this.messages.push({ sender: 'system', text: reply });
    }, 800);
  }

  private scrollToBottom(): void {
    try {
      if (this.scrollContainer) {
        this.scrollContainer.nativeElement.scrollTop = this.scrollContainer.nativeElement.scrollHeight;
      }
    } catch (err) { }
  }
}
