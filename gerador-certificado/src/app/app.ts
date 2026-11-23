import { Component, signal } from '@angular/core';
import { Navbar } from './_components/navbar/navbar';
import { primaryButton } from './_components/primary-button/primary-button';
import { SecondaryButton } from './_components/secondary-button/secondary-button';

@Component({
  imports: [Navbar, primaryButton, SecondaryButton],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('gerador-certificado');
  exibeNavbar: boolean = true;
}
