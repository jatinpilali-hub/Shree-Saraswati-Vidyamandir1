import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Api } from '../../services/api';

@Component({
  selector: 'app-teachers-dashboard',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './teachers-dashboard.html',
  styleUrls: ['./teachers-dashboard.scss']
})
export class TeachersDashboard implements OnInit {

  teachers: any[] = [];

  selectedTeacher: any = {
    name: '',
    subject: '',
    designation: '',
    image: '',
    bio: ''
  };

  isEdit = false;
  isView = false;

  constructor(private apiService: Api) {}

  ngOnInit() {
    this.loadTeachers();
  }

  // =========================
  // LOAD TEACHERS (NO IMAGE MODIFICATION)
  // =========================
  loadTeachers() {
    this.apiService.getTeachers().subscribe({
      next: (res: any) => {
        if (res.status === 'Y') {
          this.teachers = res.data;   // 🔥 Do NOT modify image
        }
      },
      error: (err) => console.error(err)
    });
  }

  // =========================
  // OPEN MODAL
  // =========================
  openAdd() {
    this.isEdit = false;
    this.isView = false;
    this.selectedTeacher = {
      name: '',
      subject: '',
      designation: '',
      image: '',
      bio: ''
    };
  }

  openEdit(teacher: any) {
    this.isEdit = true;
    this.isView = false;
    this.selectedTeacher = { ...teacher };
  }

  openView(teacher: any) {
    this.isEdit = false;
    this.isView = true;
    this.selectedTeacher = { ...teacher };
  }

  // =========================
  // IMAGE UPLOAD → BASE64
  // =========================
  onImageSelected(event: any) {
    const file: File = event.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = () => {
      this.selectedTeacher.image = reader.result as string;
    };
    reader.readAsDataURL(file);
  }

  // =========================
  // SAVE
  // =========================
  saveTeacher() {

    if (!this.selectedTeacher.name || !this.selectedTeacher.subject) {
      alert('Please fill required fields');
      return;
    }

    if (this.isEdit) {
      this.apiService.updateTeacher(this.selectedTeacher._id, this.selectedTeacher)
        .subscribe({
          next: (res: any) => {
            alert(res.message);
            this.loadTeachers();
          },
          error: (err) => console.error(err)
        });
    } else {
      this.apiService.addTeacher(this.selectedTeacher)
        .subscribe({
          next: (res: any) => {
            alert(res.message);
            this.loadTeachers();
          },
          error: (err) => console.error(err)
        });
    }
  }

  // =========================
  // DELETE
  // =========================
  deleteTeacher(id: string) {
    if (!confirm('Delete this teacher?')) return;

    this.apiService.deleteTeacher(id).subscribe({
      next: (res: any) => {
        alert(res.message);
        this.loadTeachers();
      },
      error: (err) => console.error(err)
    });
  }
}