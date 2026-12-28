import { Component, signal } from '@angular/core';
import { Navbar } from './_components/navbar/navbar';
import { primaryButton } from './_components/primary-button/primary-button';
import { SecondaryButton } from './_components/secondary-button/secondary-button';
import { ItemCertificado } from './_components/item-certificado/item-certificado';

@Component({
  imports: [Navbar, primaryButton, SecondaryButton, ItemCertificado],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('gerador-certificado');
  exibeNavbar: boolean = true;
}
