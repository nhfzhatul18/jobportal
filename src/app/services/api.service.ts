import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class ApiService {

  // ===== GANTI MODE =====
  useLocal = false;

  // ===== URL LOCAL =====
  LOCAL_URL = "https://fizha.perangkatlunak.my.id/api/action.php";

  // ===== URL HOSTING =====
  HOSTING_URL =
    "https://fizha.perangkatlunak.my.id/api/action.php";

  get baseUrl() {
    return this.useLocal ? this.LOCAL_URL : this.HOSTING_URL;
  }

  kirimLamaran(formData: FormData) {
    return fetch(this.baseUrl, {
      method: 'POST',
      body: formData
    }).then(res => res.json());
  }
}
