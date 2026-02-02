import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class RiwayatService {

  // link hosting / API
  linkHosting: string =
    "https://fizha.perangkatlunak.my.id/api/action.php";

  private storageKey = 'riwayat_lamaran';

  constructor() {}

  // Ambil dari localStorage
  getRiwayat(): any[] {
    const data = localStorage.getItem(this.storageKey);
    return data ? JSON.parse(data) : [];
  }

  // Simpan ke localStorage
  tambahLamaran(data: any) {

    const dataLengkap = {
      ...data,
      link: this.linkHosting
    };

    const riwayat = this.getRiwayat();

    riwayat.unshift(dataLengkap);

    localStorage.setItem(
      this.storageKey,
      JSON.stringify(riwayat)
    );
  }

  // Hapus semua (opsional)
  clearRiwayat() {
    localStorage.removeItem(this.storageKey);
  }
}
