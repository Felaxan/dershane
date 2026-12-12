/* ==========================================================================
   ANKARA LİSAN FEN AKADEMİ — INTERACTIVE UI & CONVERSION ENGINE
   ========================================================================== */

(function () {
  "use strict";

  if ("IntersectionObserver" in window) {
    const sectionObserver = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.add("section-entered");
        sectionObserver.unobserve(entry.target);
      }
    }, { threshold: 0.15 });
    const revealTargets = [
      ".sec-head", ".sec > .wrap > .sec-title", ".prog-card", ".place-box",
      ".kpi-cell", ".analysis-card", ".contact-row", ".contact-form-card",
      ".step-row", ".short-card", "#kampus .programs-grid > *"
    ];
    document.querySelectorAll(revealTargets.join(", ")).forEach(element => sectionObserver.observe(element));
  }
  // 1. Sticky Header Elevation
  const header = document.querySelector(".site-header");
  if (header) {
    window.addEventListener("scroll", () => {
      header.classList.toggle("is-scrolled", window.scrollY > 24);
    }, { passive: true });
  }

  // 2. Live Course & Topic Search (Header)
  const SEARCH_INDEX = [
    { title: "12. Sınıf & Mezun YKS Tam Hazırlık", sub: "TYT · AYT · YDT | 6-10 Kişilik VIP Sınıf", tag: "YKS", url: "yks-lgs-kurslari.html#yks-tam" },
    { title: "Derece Dershanesi & Mezun Bursları", sub: "İlk 7.000'e %100'e varan başarı indirimi", tag: "DERECE", url: "yks-lgs-kurslari.html#derece" },
    { title: "Türkiye Geneli Deneme Kulübü", sub: "Her hafta seçkin yayınlar + konu analiz karnesi", tag: "DENEME", url: "yks-lgs-kurslari.html#deneme-kulubu" },
    { title: "8. Sınıf LGS Tam Hazırlık Kursu", sub: "Fen Lisesi hedefli yeni nesil soru ve koçluk", tag: "LGS", url: "yks-lgs-kurslari.html#lgs-8" },
    { title: "11. Sınıf YKS Ön Hazırlık", sub: "OBP desteği + TYT temel bitirme programı", tag: "11. SINIF", url: "yks-lgs-kurslari.html#ara-sinif" },
    { title: "9 ve 10. Sınıflar Okul & YKS Temel", sub: "Yazılı başarısı ve disiplinli çalışma alışkanlığı", tag: "LİSE", url: "yks-lgs-kurslari.html#ara-sinif" },
    { title: "5, 6 ve 7. Sınıflar LGS Ön Hazırlık", sub: "Ortaokul temel branşlar ve okuduğunu anlama", tag: "ORTAOKUL", url: "yks-lgs-kurslari.html#ortaokul" },
    { title: "TYT · AYT · YDT Yaz Kampı", sub: "2026-2027 erken kayıt avantajlı yoğun yaz kampı", tag: "KAMP", url: "yks-lgs-kurslari.html#yaz-kampi" },
    { title: "İngilizce, Almanca, Rusça, İspanyolca, Arapça", sub: "MEB & CEFR uyumlu seviye tespitli dil eğitimi", tag: "YABANCI DİL", url: "yabanci-dil-almanya.html#dil-kurslari" },
    { title: "Almanya Kariyer & Goethe / TELC", sub: "Doktorluk, Fizyoterapistlik, Hemşirelik & Ausbildung", tag: "ALMANYA", url: "yabanci-dil-almanya.html#almanya-kariyer" },
    { title: "Ankara SAT & YÖS Hazırlık Kursu", sub: "Uluslararası üniversite kabul sınavları hazırlığı", tag: "ULUSLARARASI", url: "yabanci-dil-almanya.html#sat-yos" },
    { title: "2026 YKS Gurur Tablomuz & Başarılarımız", sub: "4 Tıp, 7 Hukuk, 10 Diş Hekimliği, 33 Mühendislik", tag: "BAŞARI", url: "basarilarimiz.html" },
    { title: "Aselsan, TSK & Bakanlık Kurumsal İndirimleri", sub: "Anlaşmalı kurum personeline özel kayıt avantajı", tag: "KURUMSAL", url: "hakkimizda.html#anlasmali-kurumlar" },
    { title: "Ankara Kızılay Kampüs İletişim & Konum", sub: "Meşrutiyet Cad. No:19/1 Kızılay · (0312) 417 56 00", tag: "İLETİŞİM", url: "iletisim.html" }
  ];

  const searchInput = document.getElementById("headerSearchInput");
  const searchResults = document.getElementById("headerSearchResults");

  if (searchInput && searchResults) {
    const renderSearch = (q) => {
      const term = q.trim().toLocaleLowerCase("tr-TR");
      const matches = term
        ? SEARCH_INDEX.filter(item =>
            (item.title + " " + item.sub + " " + item.tag)
              .toLocaleLowerCase("tr-TR")
              .includes(term)
          )
        : SEARCH_INDEX.slice(0, 6);

      if (!matches.length) {
        searchResults.innerHTML = `<div style="padding:14px;font-size:13.5px;color:#525b6c;">Sonuç bulunamadı. <strong>(0312) 417 56 00</strong> hattımızdan hemen bilgi alabilirsiniz.</div>`;
      } else {
        searchResults.innerHTML = matches
          .slice(0, 7)
          .map(
            item => `
            <a class="search-result-item" href="${item.url}">
              <div>
                <strong>${item.title}</strong>
                <small>${item.sub}</small>
              </div>
              <span class="search-result-tag">${item.tag}</span>
            </a>`
          )
          .join("");
      }
      searchResults.classList.add("is-open");
    };

    searchInput.addEventListener("focus", () => renderSearch(searchInput.value));
    searchInput.addEventListener("input", () => renderSearch(searchInput.value));

    document.addEventListener("click", (e) => {
      if (!e.target.closest(".header-search")) {
        searchResults.classList.remove("is-open");
      }
    });
  }

  // 3. Hero Portrait Showcase Carousel + MATBİR Progress Bars
  const portraitTrack = document.getElementById("portraitTrack");
  const heroPrev = document.getElementById("heroPrev");
  const heroNext = document.getElementById("heroNext");
  const barDots = document.querySelectorAll("#heroBarDots .bar-dot");

  if (portraitTrack) {
    const getStepWidth = () => {
      const card = portraitTrack.querySelector(".portrait-card");
      return card ? card.getBoundingClientRect().width + 20 : 360;
    };

    const updateDots = () => {
      if (!barDots.length) return;
      const maxScroll = portraitTrack.scrollWidth - portraitTrack.clientWidth;
      const ratio = maxScroll > 0 ? portraitTrack.scrollLeft / maxScroll : 0;
      const idx = Math.min(barDots.length - 1, Math.round(ratio * (barDots.length - 1)));
      barDots.forEach((d, i) => d.classList.toggle("is-active", i === idx));
    };

    if (heroPrev) {
      heroPrev.addEventListener("click", () => {
        portraitTrack.scrollBy({ left: -getStepWidth() });
      });
    }
    if (heroNext) {
      heroNext.addEventListener("click", () => {
        portraitTrack.scrollBy({ left: getStepWidth() });
      });
    }

    barDots.forEach((dot, idx) => {
      dot.addEventListener("click", () => {
        const maxScroll = portraitTrack.scrollWidth - portraitTrack.clientWidth;
        const target = barDots.length > 1 ? (maxScroll / (barDots.length - 1)) * idx : 0;
        portraitTrack.scrollTo({ left: target });
      });
    });

    portraitTrack.addEventListener("scroll", updateDots, { passive: true });
  }

  // 4. Veli / Öğrenci Dual-Perspective Switcher
  const audienceBtns = document.querySelectorAll("[data-audience-btn]");
  const audiencePanels = document.querySelectorAll("[data-audience-panel]");

  audienceBtns.forEach(btn => {
    btn.addEventListener("click", () => {
      const target = btn.getAttribute("data-audience-btn");
      audienceBtns.forEach(b => b.classList.toggle("is-active", b === btn));
      audiencePanels.forEach(p =>
        p.classList.toggle("is-active", p.getAttribute("data-audience-panel") === target)
      );
    });
  });

  // 5. Education Programs Category Filter
  const filterPills = document.querySelectorAll("[data-prog-filter]");
  const progCards = document.querySelectorAll("[data-prog-cat]");

  filterPills.forEach(pill => {
    pill.addEventListener("click", () => {
      const cat = pill.getAttribute("data-prog-filter");
      filterPills.forEach(p => p.classList.toggle("is-active", p === pill));
      progCards.forEach(card => {
        const cats = card.getAttribute("data-prog-cat") || "";
        const show = cat === "all" || cats.split(" ").includes(cat);
        card.style.display = show ? "flex" : "none";
      });
    });
  });

  // 6. SEO FAQ Accordion
  document.querySelectorAll(".faq-q").forEach(btn => {
    btn.addEventListener("click", () => {
      const item = btn.closest(".faq-item");
      const wasOpen = item.classList.contains("is-open");
      document.querySelectorAll(".faq-item").forEach(el => el.classList.remove("is-open"));
      if (!wasOpen) item.classList.add("is-open");
    });
  });

  // 7. Inquiry Modal & Pre-selected Program Trigger
  const modal = document.getElementById("inquiryModal");
  const modalProgramSelect = document.getElementById("modalProgram");

  document.querySelectorAll("[data-open-modal]").forEach(trigger => {
    trigger.addEventListener("click", (e) => {
      e.preventDefault();
      const preset = trigger.getAttribute("data-program");
      if (modalProgramSelect && preset) {
        for (const opt of modalProgramSelect.options) {
          if (opt.value === preset || opt.text.includes(preset)) {
            modalProgramSelect.value = opt.value;
            break;
          }
        }
      }
      if (modal) modal.classList.add("is-open");
    });
  });

  document.querySelectorAll("[data-close-modal]").forEach(btn => {
    btn.addEventListener("click", () => {
      if (modal) modal.classList.remove("is-open");
    });
  });

  if (modal) {
    modal.addEventListener("click", (e) => {
      if (e.target === modal) modal.classList.remove("is-open");
    });
  }

  // 8. Mobile Drawer
  const drawer = document.getElementById("mobileDrawer");
  document.querySelectorAll("[data-open-drawer]").forEach(btn => {
    btn.addEventListener("click", () => drawer && drawer.classList.add("is-open"));
  });
  document.querySelectorAll("[data-close-drawer]").forEach(btn => {
    btn.addEventListener("click", () => drawer && drawer.classList.remove("is-open"));
  });
  if (drawer) {
    drawer.addEventListener("click", (e) => {
      if (e.target === drawer) drawer.classList.remove("is-open");
    });
  }

  // Prepare a message for the visitor to review and send in WhatsApp.
  document.querySelectorAll("[data-lead-form]").forEach(form => {
    const feedback = form.querySelector(".form-feedback");
    form.addEventListener("input", () => feedback.classList.remove("is-visible"));
    form.addEventListener("submit", event => {
      event.preventDefault();
      const fields = new FormData(form);
      const lines = ["Merhaba, eğitim programlarınız hakkında bilgi almak istiyorum."];
      const labels = { name: "Ad soyad", phone: "Telefon", role: "Başvuran", program: "Program", message: "Mesaj" };
      for (const [key, label] of Object.entries(labels)) {
        const value = fields.get(key)?.trim();
        if (value) lines.push(label + ": " + value);
      }
      const link = document.createElement("a");
      link.href = "https://wa.me/905550592906?text=" + encodeURIComponent(lines.join("\n"));
      link.textContent = "WhatsApp’ta aç ve gönder →";
      link.target = "_blank";
      link.rel = "noopener";
      feedback.replaceChildren("Mesajınız hazır. ", link);
      feedback.classList.add("is-visible");
      link.focus();
    });
  });
})();
