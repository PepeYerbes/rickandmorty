import { Component, inject, OnInit, signal } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatChipsModule } from '@angular/material/chips';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatDividerModule } from '@angular/material/divider';
import { RickAndMortyService, Character } from '../../services/rick-and-morty';

@Component({
  selector: 'app-character-detail',
  standalone: true,
  imports: [
    CommonModule,
    MatCardModule,
    MatButtonModule,
    MatChipsModule,
    MatProgressSpinnerModule,
    MatToolbarModule,
    MatDividerModule
  ],
  templateUrl: './character-detail.html',
  styleUrl: './character-detail.scss'
})
export class CharacterDetail implements OnInit {
  private service = inject(RickAndMortyService);
  private route = inject(ActivatedRoute);
  private router = inject(Router);

  character = signal<Character | null>(null);
  loading = signal(false);
  episodeCount = signal(0);

  ngOnInit() {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.loadCharacter(id);
  }

  loadCharacter(id: number) {
    this.loading.set(true);
    this.service.getCharacterById(id).subscribe({
      next: (char: Character) => {
        this.character.set(char);
        this.episodeCount.set(char.episode.length);
        this.loading.set(false);
      },
      error: (err: unknown) => this.loading.set(false)
    });
  }

  goBack() {
    this.router.navigate(['/characters']);
  }

  getStatusColor(status: string): string {
    const colors: Record<string, string> = {
      'Alive': '#4caf50',
      'Dead': '#f44336',
      'unknown': '#9e9e9e'
    };
    return colors[status] || '#9e9e9e';
  }

  getEpisodeNumber(url: string): string {
    return url.split('/').pop() || '';
  }
}