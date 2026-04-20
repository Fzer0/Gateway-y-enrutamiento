import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DataService } from '../../services/data.service';

@Component({
  selector: 'app-ordenes',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './ordenes.component.html',
})
export class OrdenesComponent implements OnInit {
  ordenes: any[] = [];
  loading = true;
  error = '';

  constructor(private dataService: DataService) {}

  ngOnInit(): void {
    this.dataService.getOrdenes().subscribe({
      next: (res) => {
        this.ordenes = res.data;
        this.loading = false;
      },
      error: () => {
        this.error = 'No se pudo conectar con el servicio de órdenes.';
        this.loading = false;
      },
    });
  }
}
