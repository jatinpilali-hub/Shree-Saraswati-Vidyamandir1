import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Api } from '../../services/api';

@Component({
  selector: 'app-events-dashboard',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './events-dashboard.html',
  styleUrls: ['./events-dashboard.scss']
})
export class EventsDashboard {

  events: any = [];

  selectedEvent: any = {
    title: '',
    shortDescription: '',
    description: '',
    date: '',
  
    location: ''
  };

  isEdit: boolean = false;
  isView: boolean = false;

  constructor(private apiService: Api) {}

  ngOnInit() {
    this.loadEvents();
  }

  // =========================
  // LOAD EVENTS
  // =========================
  loadEvents() {
    this.apiService.getEvents().subscribe({
      next: (res: any) => {
        if (res.status === 'Y') {
          this.events = res.data;
        }
      },
      error: (err) => console.error(err)
    });
  }

  // =========================
  // OPEN ADD
  // =========================
  openAdd() {
    this.isEdit = false;
    this.isView = false;

    this.selectedEvent = {
      title: '',
      shortDescription: '',
      description: '',
      date: '',
    
      location: ''
    };
  }

  // =========================
  // OPEN EDIT
  // =========================
  openEdit(event: any) {
    this.isEdit = true;
    this.isView = false;
    this.selectedEvent = { ...event };
  }

  // =========================
  // OPEN VIEW
  // =========================
  openView(event: any) {
    this.isEdit = false;
    this.isView = true;
    this.selectedEvent = { ...event };
  }

  // =========================
  // SAVE EVENT
  // =========================
  saveEvent() {
    // Validation
    const { title, shortDescription, date, location } = this.selectedEvent;
    if (!title || !shortDescription || !date || !location) {
      alert('Please fill all required fields: Title, Short Description, Date, Location');
      return;
    }

    if (this.isEdit) {
      this.apiService.updateEvent(this.selectedEvent._id, this.selectedEvent)
        .subscribe({
          next: (res: any) => {
            alert(res.message);
            this.loadEvents();
          },
          error: (err) => console.error(err)
        });
    } else {
      this.apiService.addEvent(this.selectedEvent)
        .subscribe({
          next: (res: any) => {
            alert(res.message);
            this.loadEvents();
          },
          error: (err) => console.error(err)
        });
    }
  }

  // =========================
  // DELETE EVENT
  // =========================
  deleteEvent(event: any) {
    if (!confirm('Are you sure you want to delete this event?')) return;

    this.apiService.deleteEvent(event._id).subscribe({
      next: (res: any) => {
        if (res.status === 'Y') {
          alert(res.message);
          this.loadEvents();
        }
      },
      error: (err) => console.error(err)
    });
  }

}
