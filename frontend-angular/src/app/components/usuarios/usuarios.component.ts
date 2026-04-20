import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DataService } from '../../services/data.service';

@Component({
  selector: 'app-usuarios',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './usuarios.component.html',
})
export class UsuariosComponent implements OnInit {
  usuarios: any[] = [];
  loading = true;
  error = '';

  constructor(private dataService: DataService) {}

  ngOnInit(): void {
    this.dataService.getUsuarios().subscribe({
      next: (res) => {
        this.usuarios = res.data;
        this.loading = false;
      },
      error: () => {
        this.error = 'No se pudo conectar con el servicio de usuarios.';
        this.loading = false;
      },
    });
  }
}
