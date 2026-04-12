import { Component, OnInit } from '@angular/core';
import { Api } from '../../services/api';
import { CommonModule } from '@angular/common';
import { DomSanitizer, SafeUrl } from '@angular/platform-browser';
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
  selectedGallery!: FormGroup;
  editId: string | null = null;
  imagePreview: SafeUrl | null = null;

  constructor(
    private apiService: Api,
    private sanitizer: DomSanitizer,
    private fb: FormBuilder
  ) {}

  ngOnInit() {
    this.selectedGallery = this.fb.group({
      title:  ['', Validators.required],
      date:   ['', Validators.required],
      images: ['', Validators.required],
    });
    this.onLoad();
  }

  // ======================
  // IMAGE FILE → BASE64
  // ======================
  onImageSelected(event: any) {
    const file: File = event.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = () => {
      const base64 = reader.result as string;
      // sanitize immediately so preview works
      this.imagePreview = this.sanitizer.bypassSecurityTrustUrl(base64);
      this.selectedGallery.patchValue({ images: base64 });
    };
    reader.readAsDataURL(file);
  }

  // ======================
  // LOAD
  // ======================
  onLoad() {
    this.apiService.getGallery().subscribe({
      next: (response: any) => {
        if (response && response.status === 'Y') {
          this.galleries = response.data.map((obj: any) => {
            const rawUrl = obj.imagesUrl || '';
            // sanitize each image URL/Base64 at load time
            const safeUrl = rawUrl.startsWith('data:')
              ? this.sanitizer.bypassSecurityTrustUrl(rawUrl)
              : rawUrl;
            return { ...obj, safeImage: safeUrl };
          });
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
      title:     this.selectedGallery.value.title,
      date:      this.selectedGallery.value.date,
      imagesUrl: this.selectedGallery.value.images
    };

    if (this.editId) {
      this.apiService.updateGallery(this.editId, formData).subscribe({
        next: (res: any) => {
          if (res.status === 'Y') {
            alert('Gallery Updated Successfully');
            this.resetForm();
            this.onLoad();
          }
        }
      });
    } else {
      this.apiService.addGallery(formData).subscribe({
        next: (res: any) => {
          if (res.status === 'Y') {
            alert('Gallery Added Successfully');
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
    this.imagePreview = gallery.safeImage || null;
    this.selectedGallery.patchValue({
      title:  gallery.title,
      date:   gallery.date,
      images: gallery.imagesUrl
    });
  }

  // ======================
  // DELETE
  // ======================
  deleteGallery(gallery: any) {
    if (!confirm('Delete this gallery?')) return;
    this.apiService.deleteGallery(gallery._id).subscribe({
      next: (res: any) => {
        if (res.status === 'Y') {
          alert('Deleted Successfully');
          this.onLoad();
        }
      }
    });
  }

  resetForm() {
    this.selectedGallery.reset();
    this.editId = null;
    this.imagePreview = null;
  }
}
