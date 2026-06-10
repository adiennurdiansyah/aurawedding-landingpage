/**
 * AuraWedding Landing Page Interactive Engine
 */

document.addEventListener("DOMContentLoaded", function () {
  // 1. Inisialisasi Efek Animasi AOS
  AOS.init({
    duration: 1000,
    once: true,
    mirror: false,
  });

  // 2. Transisi Sticky Navigation Bar saat di-Scroll
  const navbar = document.getElementById("mainNavbar");
  window.addEventListener("scroll", function () {
    if (window.scrollY > 50) {
      navbar.classList.add("scrolled");
    } else {
      navbar.classList.remove("scrolled");
    }
  });

  // 3. Counter Animation (Penghitung Angka Otomatis)
  const counters = document.querySelectorAll(".counter");
  const speed = 150;

  const runCounter = () => {
    counters.forEach((counter) => {
      const updateCount = () => {
        const target = +counter.getAttribute("data-target");
        const count = +counter.innerText;
        const inc = target / speed;

        if (count < target) {
          counter.innerText = Math.ceil(count + inc);
          setTimeout(updateCount, 15);
        } else {
          counter.innerText = target;
        }
      };
      updateCount();
    });
  };

  // Trigger counter saat section terlihat di layar (Simple Intersection Observer)
  const aboutSection = document.getElementById("about");
  const observer = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          runCounter();
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.3 },
  );

  if (aboutSection) observer.observe(aboutSection);

  // 4. Inisialisasi Swiper Slider Testimoni
  new Swiper(".testimonialSwiper", {
    slidesPerView: 1,
    spaceBetween: 30,
    loop: true,
    pagination: {
      el: ".swiper-pagination",
      clickable: true,
    },
    breakpoints: {
      768: {
        slidesPerView: 2,
      },
    },
    autoplay: {
      delay: 5000,
      disableOnInteraction: false,
    },
  });

  // 5. Filter Portofolio Galeri Kreatif
  const filterButtons = document.querySelectorAll(".btn-filter");
  const galleryItems = document.querySelectorAll(".gallery-item");

  filterButtons.forEach((button) => {
    button.addEventListener("click", function () {
      filterButtons.forEach((btn) => btn.classList.remove("active"));
      this.classList.add("active");

      const filterValue = this.getAttribute("data-filter");

      galleryItems.forEach((item) => {
        if (filterValue === "all" || item.classList.contains(filterValue)) {
          item.style.display = "block";
          setTimeout(() => (item.style.opacity = "1"), 50);
        } else {
          item.style.opacity = "0";
          setTimeout(() => (item.style.display = "none"), 300);
        }
      });
    });
  });

  // 6. Lead Form Capture -> Integrasi Otomatis WhatsApp Gateway API
  const leadForm = document.getElementById("leadForm");
  if (leadForm) {
    leadForm.addEventListener("submit", function (e) {
      e.preventDefault();

      // Ekstrak Nilai Input
      const name = document.getElementById("formName").value;
      const whatsapp = document.getElementById("formWA").value;
      const date = document.getElementById("formDate").value;
      const packageSelected = document.getElementById("formPackage").value;
      const msg = document.getElementById("formMessage").value;

      // Enkode Pesan Teks Terstruktur
      const whatsappBaseUrl = "https://wa.me/6281234567890";
      const textContent =
        `Halo AuraWedding, saya ingin menjadwalkan konsultasi pernikahan:\n\n` +
        `• Nama Lengkap: *${name}*\n` +
        `• No. WhatsApp: *${whatsapp}*\n` +
        `• Rencana Tanggal: *${date}*\n` +
        `• Pilihan Paket: *${packageSelected}*\n` +
        `• Catatan Khusus: _${msg}_`;

      const finalUrl = `${whatsappBaseUrl}?text=${encodeURIComponent(textContent)}`;

      // Redirect ke Endpoint WhatsApp secara Aman
      window.open(finalUrl, "_blank");
    });
  }
});
