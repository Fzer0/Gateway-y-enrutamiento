import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

// URL absoluta del API Gateway (evita problemas de proxy en Vite/Angular 21)
const BASE_URL = 'http://localhost:3000/api';

@Injectable({ providedIn: 'root' })
export class DataService {
  constructor(private http: HttpClient) {}

  getUsuarios(): Observable<{ servicio: string; total: number; data: any[] }> {
    return this.http.get<any>(`${BASE_URL}/usuarios`);
  }

  getProductos(): Observable<{ servicio: string; total: number; data: any[] }> {
    return this.http.get<any>(`${BASE_URL}/productos`);
  }

  getOrdenes(): Observable<{ servicio: string; total: number; data: any[] }> {
    return this.http.get<any>(`${BASE_URL}/ordenes`);
  }
}
