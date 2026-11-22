import { Component, OnInit } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-navbar',
  styleUrl: './navbar.css',
  templateUrl: './navbar.html',
})
export class Navbar  implements OnInit {
  ngOnInit(): void {
    // quando referenciar algo da sua classe no ngOnInit sempre usar o this. com o nome da função, variavel ou atributos do component
    //this.mensagem();
  }
}


