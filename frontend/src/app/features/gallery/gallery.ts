import { Component } from '@angular/core';
import { Api } from '../../services/api';
import { CommonModule } from '@angular/common';
import { DomSanitizer, SafeUrl } from '@angular/platform-browser';

@Component({
  selector: 'app-gallery',
  imports: [CommonModule],
  templateUrl: './gallery.html',
  styleUrl: './gallery.scss',
})
export class Gallery {
  galleries: any[] = [];

  constructor(private apiService: Api, private sanitizer: DomSanitizer) {}

  ngOnInit() {
    this.getGalleries();
    window.scrollTo(0, 0);
  }

  getGalleries() {
    this.apiService.getGallery().subscribe({
      next: (response: any) => {
        if (response && response['status'] === 'Y') {
          this.galleries = response.data.map((obj: any) => ({
            ...obj,
            safeImage: this.getSafeUrl(obj.imagesUrl)
          }));
        }
      },
      error: (err) => console.error(err),
    });
  }

  getSafeUrl(url: string): SafeUrl {
    if (!url) return '';
    if (url.startsWith('data:')) {
      return this.sanitizer.bypassSecurityTrustUrl(url);
    }
    return url;
  }
}
