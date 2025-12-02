import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-business-card',
  imports: [FormsModule],
  templateUrl: './business-card.component.html',
  styleUrl: './business-card.component.css',
})
export class BusinessCardComponent {
  isFlipped = signal(false);

  name = signal('John Doe');
  profession = signal('Full Stack Developer');
  quote = signal(
    'Passionate about creating elegant solutions to complex problems'
  );
  coverImage = signal(
    'https://images.unsplash.com/photo-1557683316-973673baf926?w=400&h=200&fit=crop'
  );
  profileImage = signal(
    'https://images.unsplash.com/photo-1633332755192-727a05c4013d?w=120&h=120&fit=crop'
  );

  motto = signal('Code is poetry written in logic');
  skills = signal(
    'JavaScript, TypeScript, Angular, React, Node.js, Python, AWS'
  );
  followers = signal(235);
  following = signal(114);
  projects = signal(35);

  facebookUrl = signal('https://facebook.com');
  googleUrl = signal('https://google.com');
  twitterUrl = signal('https://twitter.com');
  linkedinUrl = signal('https://linkedin.com');

  toggleFlip(): void {
    this.isFlipped.set(!this.isFlipped());
  }

  onCoverImageSelected(event: Event): void {
    const input = event.target as HTMLInputElement;
    if (input.files && input.files[0]) {
      const file = input.files[0];
      const reader = new FileReader();
      reader.onload = (e) => {
        const result = e.target?.result as string;
        this.coverImage.set(result);
      };
      reader.readAsDataURL(file);
    }
  }

  onProfileImageSelected(event: Event): void {
    const input = event.target as HTMLInputElement;
    if (input.files && input.files[0]) {
      const file = input.files[0];
      const reader = new FileReader();
      reader.onload = (e) => {
        const result = e.target?.result as string;
        this.profileImage.set(result);
      };
      reader.readAsDataURL(file);
    }
  }
}
