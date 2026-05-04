import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html'
})
export class DashboardComponent implements OnInit {

  sedes: any[] = [];
  grupos: any[] = [];
  ocupaciones: any = {};

  private apiUrl = 'http://localhost:3000/api';

  constructor(private http: HttpClient) {}

  ngOnInit(): void {
    this.loadSedes();
    this.loadGrupos();
  }

  loadSedes(): void {
    this.http.get<any[]>(`${this.apiUrl}/sedes`)
      .subscribe((data: any[]) => this.sedes = data);
  }

  loadGrupos(): void {
    this.http.get<any[]>(`${this.apiUrl}/grupos`)
      .subscribe((data: any[]) => {
        this.grupos = data;
        this.loadOcupaciones();
      });
  }

  loadOcupaciones(): void {
    this.grupos.forEach((g: any) => {
      this.http.get<any>(`${this.apiUrl}/grupos/${g.id}/ocupacion`)
        .subscribe((o: any) => this.ocupaciones[g.id] = o);
    });
  }
}
