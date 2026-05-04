import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-menores',
  templateUrl: './menores.component.html'
})
export class MenoresComponent implements OnInit {

  menores: any[] = [];
  nuevoMenor = {
    nombre: '',
    fecha_nacimiento: ''
  };

  private apiUrl = 'http://localhost:3000/api';

  constructor(private http: HttpClient) {}

  ngOnInit(): void {
    this.loadMenores();
  }

  loadMenores(): void {
    this.http.get<any[]>(`${this.apiUrl}/menores`)
      .subscribe((data: any[]) => this.menores = data);
  }

  crearMenor(): void {
    if (!this.nuevoMenor.nombre) return;

    this.http.post(`${this.apiUrl}/menores`, this.nuevoMenor)
      .subscribe(() => {
        this.nuevoMenor = { nombre: '', fecha_nacimiento: '' };
        this.loadMenores();
      });
  }
}
