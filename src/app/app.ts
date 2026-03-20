import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})
export class App {

  nombre = "Mariory Valeriano de la Cruz";
  carrera = "Ingeniería de Sistemas";
  semestre = "5to semestre";
  edad = 18;
  correo = "mariory@email.com";
  telefono = "902375143";
  ciudad = "Perú";

  github = "https://github.com/usuario";
  linkedin = "https://linkedin.com/in/usuario";

  sobreMi = "Soy estudiante de Ingeniería de Sistemas apasionada por el desarrollo web. Me gusta aprender nuevas tecnologías y mi objetivo es convertirme en una desarrolladora profesional.";

  habilidades = ["HTML", "CSS", "TypeScript", "Angular"];

  proyecto = {
    nombre: "Sistema Web Académico",
    descripcion: "Sistema desarrollado para gestionar estudiantes, cursos y notas de manera eficiente.",
    tecnologias: "Angular, Node.js, MySQL"
  };

  mostrarInfo = false;
  modoOscuro = false;

  toggleInfo() {
    this.mostrarInfo = !this.mostrarInfo;
  }

  cambiarModo() {
    this.modoOscuro = !this.modoOscuro;
  }
}