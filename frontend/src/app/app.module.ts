import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { FormsModule } from '@angular/forms';
import { HttpClientModule } from '@angular/common/http';
import { RouterModule } from '@angular/router';

import { AppComponent } from './app.component';
import { AppRoutingModule } from './app-routing.module';
import { DashboardComponent } from './dashboard/dashboard.component';
import { MenoresComponent } from './menores/menores.component';
import { SolicitudesComponent } from './solicitudes/solicitudes.component';
import { AsistenciaComponent } from './asistencia/asistencia.component';

@NgModule({
  declarations: [
    AppComponent,
    DashboardComponent,
    MenoresComponent,
    SolicitudesComponent,
    AsistenciaComponent
  ],
  imports: [
    BrowserModule,
    FormsModule,
    HttpClientModule,
    RouterModule,
    AppRoutingModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
