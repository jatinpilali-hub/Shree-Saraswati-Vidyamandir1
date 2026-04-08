import { Component, OnInit } from '@angular/core';
import { Api } from '../../services/api';
import { CommonModule } from '@angular/common';
import { DomSanitizer } from '@angular/platform-browser';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  selector: 'app-gallery-dashboard',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './gallery-dashboard.html',
  styleUrl: './gallery-dashboard.scss',
})
export class GalleryDashboard implements OnInit {

  galleries: any[] = [];
  selectedGallery!: FormGroup;   // ✅ Declare only
  editId: string | null = null;

  constructor(
    private apiService: Api,
    private sanitizer: DomSanitizer,
    private fb: FormBuilder
  ) {}

  // ✅ Initialize here
  ngOnInit() {

    this.selectedGallery = this.fb.group({
      title: ['', Validators.required],
      date: ['', Validators.required],
      images: ['', Validators.required],
    });

    this.onLoad();
  }

  // ======================
  // LOAD
  // ======================
  onLoad() {
    this.apiService.getGallery().subscribe({
      next: (response: any) => {
        if (response && response.status === 'Y') {
          response.data.forEach((obj: any) => {
            obj.images = obj.imagesUrl.split(',');
          });
          this.galleries = response.data;
        }
      },
      error: (err) => console.error(err),
    });
  }

  // ======================
  // ADD / UPDATE
  // ======================
  onSubmit() {

    if (this.selectedGallery.invalid) return;

    const formData = {
      title: this.selectedGallery.value.title,
      date: this.selectedGallery.value.date,
      imagesUrl: this.selectedGallery.value.images
    };

    if (this.editId) {
      this.apiService.updateGallery(this.editId, formData).subscribe({
        next: (res: any) => {
          if (res.status === 'Y') {
            alert("Gallery Updated Successfully");
            this.resetForm();
            this.onLoad();
          }
        }
      });
    } else {
      this.apiService.addGallery(formData).subscribe({
        next: (res: any) => {
          if (res.status === 'Y') {
            alert("Gallery Added Successfully");
            this.resetForm();
            this.onLoad();
          }
        }
      });
    }
  }

  // ======================
  // EDIT
  // ======================
  editGallery(gallery: any) {
    this.editId = gallery._id;

    this.selectedGallery.patchValue({
      title: gallery.title,
      date: gallery.date,
      images: gallery.imagesUrl
    });
  }

  // ======================
  // DELETE
  // ======================
  deleteGallery(gallery: any) {
    if (!confirm("Delete this gallery?")) return;

    this.apiService.deleteGallery(gallery._id).subscribe({
      next: (res: any) => {
        if (res.status === 'Y') {
          alert("Deleted Successfully");
          this.onLoad();
        }
      }
    });
  }

  resetForm() {
    this.selectedGallery.reset();
    this.editId = null;
  }

  sanitizerUrl(url: string) {
    return this.sanitizer.bypassSecurityTrustResourceUrl(url);
  }
}