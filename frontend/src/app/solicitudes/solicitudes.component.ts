import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-solicitudes',
  templateUrl: './solicitudes.component.html'
})
export class SolicitudesComponent implements OnInit {

  solicitudes: any[] = [];
  menores: any[] = [];
  grupos: any[] = [];

  nuevaSolicitud = {
    menor_id: null,
    estado: 'pendiente'
  };

  grupoAsignacion: any = {};

  private apiUrl = 'http://localhost:3000/api';

  constructor(private http: HttpClient) {}

  ngOnInit(): void {
    this.loadSolicitudes();
    this.loadMenores();
    this.loadGrupos();
  }

  loadSolicitudes(): void {
    this.http.get<any[]>(`${this.apiUrl}/solicitudes`)
      .subscribe((data: any[]) => this.solicitudes = data);
  }

  loadMenores(): void {
    this.http.get<any[]>(`${this.apiUrl}/menores`)
      .subscribe((data: any[]) => this.menores = data);
  }

  loadGrupos(): void {
    this.http.get<any[]>(`${this.apiUrl}/grupos`)
      .subscribe((data: any[]) => this.grupos = data);
  }

  crearSolicitud(): void {
    if (!this.nuevaSolicitud.menor_id) return;

    this.http.post(`${this.apiUrl}/solicitudes`, this.nuevaSolicitud)
      .subscribe(() => {
        this.nuevaSolicitud = { menor_id: null, estado: 'pendiente' };
        this.loadSolicitudes();
      });
  }

  cambiarEstado(solicitud: any, nuevoEstado: string): void {
    this.http.put(`${this.apiUrl}/solicitudes/${solicitud.id}`, {
      menor_id: solicitud.menor_id,
      estado: nuevoEstado
    }).subscribe(() => this.loadSolicitudes());
  }

  asignar(solicitud: any): void {
    const grupo_id = this.grupoAsignacion[solicitud.id];
    if (!grupo_id) return;

    this.http.post(`${this.apiUrl}/solicitudes/${solicitud.id}/asignar`, {
      grupo_id
    }).subscribe(() => this.loadSolicitudes());
  }
}
