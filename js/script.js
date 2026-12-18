document.addEventListener('DOMContentLoaded', () => {
  // 1. Toggle Menu Navigasi Mobile
  const menuBtn = document.getElementById('menuToggle');
  const navLinks = document.getElementById('navLinks');

  if (menuBtn && navLinks) {
    menuBtn.addEventListener('click', () => {
      navLinks.classList.toggle('show');
    });
  }

  // 2. Filter Galeri Dokumentasi
  const filterBtns = document.querySelectorAll('.filter-btn');
  const galleryItems = document.querySelectorAll('.gallery-item');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const category = btn.getAttribute('data-filter');
      galleryItems.forEach(item => {
        if (category === 'all' || item.getAttribute('data-category') === category) {
          item.style.display = 'block';
        } else {
          item.style.display = 'none';
        }
      });
    });
  });

  // 3. Form Pendaftaran Anggota ke WhatsApp Admin
  const joinForm = document.getElementById('joinForm');
  if (joinForm) {
    joinForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const nama = document.getElementById('nama').value;
      const usia = document.getElementById('usia').value;
      const alamat = document.getElementById('alamat').value;
      const divisi = document.getElementById('divisi').value;
      const alasan = document.getElementById('alasan').value;

      // Ganti nomor WhatsApp admin di bawah ini (awali dengan 62)
      const nomorAdmin = '6281234567890';
      const pesan = `Halo Admin Forum Pemuda Pangkalan Sepuluh,%0A%0ASaya ingin mendaftar sebagai anggota baru:%0A- *Nama:* ${nama}%0A- *Usia:* ${usia} tahun%0A- *Alamat/RT-RW:* ${alamat}%0A- *Minat Divisi:* ${divisi}%0A- *Motivasi:* ${alasan}`;

      window.open(`https://wa.me/${nomorAdmin}?text=${pesan}`, '_blank');
    });
  }
});