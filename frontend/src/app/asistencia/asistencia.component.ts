import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-asistencia',
  templateUrl: './asistencia.component.html'
})
export class AsistenciaComponent implements OnInit {

  grupos: any[] = [];
  menores: any[] = [];
  asistencias: any[] = [];

  nuevaAsistencia = {
    grupo_id: null,
    menor_id: null,
    fecha: '',
    presente: true
  };

  grupoConsulta: number | null = null;

  private apiUrl = 'http://localhost:3000/api';

  constructor(private http: HttpClient) {}

  ngOnInit(): void {
    this.loadGrupos();
    this.loadMenores();
  }

  loadGrupos(): void {
    this.http.get<any[]>(`${this.apiUrl}/grupos`)
      .subscribe((data: any[]) => this.grupos = data);
  }

  loadMenores(): void {
    this.http.get<any[]>(`${this.apiUrl}/menores`)
      .subscribe((data: any[]) => this.menores = data);
  }

  registrarAsistencia(): void {
    if (!this.nuevaAsistencia.grupo_id || !this.nuevaAsistencia.menor_id) return;

    this.http.post(`${this.apiUrl}/asistencias`, this.nuevaAsistencia)
      .subscribe(() => {
        this.nuevaAsistencia = {
          grupo_id: null,
          menor_id: null,
          fecha: '',
          presente: true
        };
      });
  }

  consultarAsistencias(): void {
    if (!this.grupoConsulta) return;

    this.http.get<any[]>(`${this.apiUrl}/asistencias?grupoId=${this.grupoConsulta}`)
      .subscribe((data: any[]) => this.asistencias = data);
  }
}
