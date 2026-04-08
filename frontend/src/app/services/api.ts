import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class Api {
  constructor(private http: HttpClient) {}

  // 🔐 Helper to get auth headers
  private getAuthHeaders() {
    const token = localStorage.getItem('token');
    return {
      headers: new HttpHeaders({
        Authorization: `Bearer ${token}`
      })
    };
  }

  // =========================
  // NOTICES
  // =========================
  getNotices() {
    return this.http.get(`${environment.apiUrl}/notice`, this.getAuthHeaders());
  }

  addNotice(data: any) {
    return this.http.post(`${environment.apiUrl}/notice`, data, this.getAuthHeaders());
  }

  updateNotice(id: string, data: any) {
    return this.http.put(`${environment.apiUrl}/notice/${id}`, data, this.getAuthHeaders());
  }

  deleteNotice(id: string) {
    return this.http.delete(`${environment.apiUrl}/notice/${id}`, this.getAuthHeaders());
  }

  // =========================
  // EVENTS
  // =========================
  getEvents() {
    return this.http.get(`${environment.apiUrl}/event`, this.getAuthHeaders());
  }

  addEvent(data: any) {
    return this.http.post(`${environment.apiUrl}/event`, data, this.getAuthHeaders());
  }

  updateEvent(id: string, data: any) {
    return this.http.put(`${environment.apiUrl}/event/${id}`, data, this.getAuthHeaders());
  }

  deleteEvent(id: string) {
    return this.http.delete(`${environment.apiUrl}/event/${id}`, this.getAuthHeaders());
  }
// =========================
// GALLERY
// =========================
getGallery() {
  return this.http.get(`${environment.apiUrl}/gallery`, this.getAuthHeaders());
}

addGallery(data: any) {
  return this.http.post(`${environment.apiUrl}/gallery`, data, this.getAuthHeaders());
}

// ✅ ADD THIS
updateGallery(id: string, data: any) {
  return this.http.put(`${environment.apiUrl}/gallery/${id}`, data, this.getAuthHeaders());
}

// ✅ ADD THIS
deleteGallery(id: string) {
  return this.http.delete(`${environment.apiUrl}/gallery/${id}`, this.getAuthHeaders());
}

  // =========================
  // CONTACTS 🔐
  // =========================
  getContacts() {
    return this.http.get(`${environment.apiUrl}/contact`, this.getAuthHeaders());
  }

  deleteContact(id: string) {
    return this.http.delete(`${environment.apiUrl}/contact/${id}`, this.getAuthHeaders());
  }

  submitForm(formData: any) {
    return this.http.post(`${environment.apiUrl}/contact`, formData, this.getAuthHeaders());
  }

  // =========================
  // TEACHERS
  // =========================
  getTeachers() {
    return this.http.get(`${environment.apiUrl}/teacher`, this.getAuthHeaders());
  }

  addTeacher(data: any) {
    return this.http.post(`${environment.apiUrl}/teacher`, data, this.getAuthHeaders());
  }

  updateTeacher(id: string, data: any) {
    return this.http.put(`${environment.apiUrl}/teacher/${id}`, data, this.getAuthHeaders());
  }

  deleteTeacher(id: string) {
    return this.http.delete(`${environment.apiUrl}/teacher/${id}`, this.getAuthHeaders());
  }
}