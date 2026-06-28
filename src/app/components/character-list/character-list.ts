import { Component, inject, OnInit, signal } from '@angular/core';
import { Router } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatPaginatorModule, PageEvent } from '@angular/material/paginator';
import { MatToolbarModule } from '@angular/material/toolbar';
import { CommonModule } from '@angular/common';
import { RickAndMortyService, Character, ApiResponse } from '../../services/rick-and-morty';

@Component({
  selector: 'app-character-list',
  standalone: true,
  imports: [
    CommonModule,
    MatCardModule,
    MatButtonModule,
    MatProgressSpinnerModule,
    MatPaginatorModule,
    MatToolbarModule
  ],
  templateUrl: './character-list.html',
  styleUrl: './character-list.scss'
})
export class CharacterListComponent implements OnInit {
  private service = inject(RickAndMortyService);
  private router = inject(Router);

  characters = signal<Character[]>([]);
  totalCount = signal(0);
  currentPage = signal(1);
  loading = signal(false);
  pageSize = 20;

  ngOnInit() {
    this.loadCharacters(1);
  }

  loadCharacters(page: number) {
    this.loading.set(true);
    this.service.getCharacters(page).subscribe({
      next: (res: ApiResponse) => {
        this.characters.set(res.results);
        this.totalCount.set(res.info.count);
        this.loading.set(false);
      },
      error: () => this.loading.set(false)
    });
  }

  onPageChange(event: PageEvent) {
    const page = event.pageIndex + 1;
    this.currentPage.set(page);
    this.loadCharacters(page);
  }

  goToDetail(id: number) {
    this.router.navigate(['/characters', id]);
  }

  getStatusColor(status: string): string {
    const colors: Record<string, string> = {
      'Alive': '#4caf50',
      'Dead': '#f44336',
      'unknown': '#9e9e9e'
    };
    return colors[status] || '#9e9e9e';
  }
}