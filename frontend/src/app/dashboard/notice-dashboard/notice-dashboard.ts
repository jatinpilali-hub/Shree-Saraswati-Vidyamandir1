import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Api } from '../../services/api';

@Component({
  selector: 'app-notice-dashboard',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './notice-dashboard.html',
  styleUrls: ['./notice-dashboard.scss']
})
export class NoticeDashboard {

  notices: any = [];

  selectedNotice: any = {
    title: '',
    category: '',
    description: '',
    date: ''
  };

  isEdit: boolean = false;
  isView: boolean = false;

  constructor(private apiService: Api) {}

  ngOnInit() {
    this.loadNotices();
  }

  loadNotices() {
    this.apiService.getNotices().subscribe({
      next: (res: any) => {
        if (res.status === 'Y') {
          this.notices = res.data;
        }
      },
      error: (err) => console.error(err)
    });
  }

  openAdd() {
    this.isEdit = false;
    this.isView = false;
    this.selectedNotice = {
      title: '',
      category: '',
      description: '',
      date: ''
    };
  }

  openEdit(notice: any) {
    this.isEdit = true;
    this.isView = false;
    this.selectedNotice = { ...notice };
  }

  openView(notice: any) {
    this.isEdit = false;
    this.isView = true;
    this.selectedNotice = { ...notice };
  }

  saveNotice() {
    const { title, category } = this.selectedNotice;
    if (!title || !category) {
      alert('Please fill Title and Category');
      return;
    }

    if (this.isEdit) {
      this.apiService.updateNotice(this.selectedNotice._id, this.selectedNotice)
        .subscribe({
          next: (res: any) => { alert(res.message); this.loadNotices(); },
          error: (err) => console.error(err)
        });
    } else {
      this.apiService.addNotice(this.selectedNotice)
        .subscribe({
          next: (res: any) => { alert(res.message); this.loadNotices(); },
          error: (err) => console.error(err)
        });
    }
  }

  deleteNotice(notice: any) {
    if (!confirm('Are you sure you want to delete this notice?')) return;

    this.apiService.deleteNotice(notice._id).subscribe({
      next: (res: any) => {
        if (res.status === 'Y') {
          alert(res.message);
          this.loadNotices();
        }
      },
      error: (err) => console.error(err)
    });
  }

}
