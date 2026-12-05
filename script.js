(() => {
  "use strict";

  const SUPPORT_EMAIL = "arinstarsoftware@gmail.com";

  const PRODUCTS = {
    "audio-converter": {
      id: "audio-converter",
      name: "아린 음성파일 변환기 (Arin Audio Converter)",
      subtitle: "원본을 지키며 기기 안에서 변환·분할·노이즈 제거를 처리하는 오디오 도구",
      category: "음성 · 오디오",
      packageId: "com.arinvoice.audioconverter",
      os: "Android 8.0+ (API 26+)",
      pricing: "수동 무료 · 자동 변환 7일 체험 후 Pro",
      languages: "한국어 · 영어 · 일본어 · 중국어(간체) · 스페인어 · 프랑스어 · 독일어",
      iconSrc: "assets/arin-audio-converter-icon.png",
      iconAlt: "아린 음성파일 변환기 앱 아이콘",
      privacyUrl: "privacy/arin-audio-converter.html",
      description:
        "휴대폰에 저장된 회의 녹음이나 다른 앱에서 공유한 오디오 파일을 외부 서버 전송 없이 기기 내부에서 MP3(LAME), M4A(AAC), WAV로 변환합니다. 원본 파일은 수정하지 않으며 사용자가 지정한 폴더에 결과를 저장합니다.",
      features: [
        "수동 선택 및 대기열 일괄 변환(진행률·취소·실패 재시도) 무료 제공",
        "5분·10분 길이 분할, 10·25·50 MB 용량 제한 분할 및 무음 기준 분할 지원",
        "온디바이스 배경 노이즈 제거(RNNoise + SpeexDSP) 선택 옵션 제공",
        "폴더 자동 변환(7일 무료 체험) 및 1회성 Pro 결제로 광고 제거·무제한 계속 이용"
      ]
    },
    "video-compressor": {
      id: "video-compressor",
      name: "아린 동영상 압축기 (Arin Video Compressor)",
      subtitle: "원본 해상도·FPS를 유지하고 결과를 검증하는 기기 내 동영상 압축기",
      category: "동영상 · 미디어",
      packageId: "com.arin.videocompressor",
      os: "Android 12+ (API 31+)",
      pricing: "무료(1회 3개·광고) · 1회성 Pro",
      languages: "한국어 · 영어 · 일본어 · 중국어(간체) · 스페인어 · 프랑스어 · 독일어",
      iconSrc: "assets/arin-video-compressor-icon.png",
      iconAlt: "아린 동영상 압축기 앱 아이콘",
      privacyUrl: "privacy/arin-video-compressor.html",
      description:
        "휴대폰의 하드웨어 인코더를 사용해 기기 안에서 동영상을 다시 압축합니다. 기본 옵션은 원본 해상도와 초당 프레임 수(FPS)를 유지하며, 압축본의 해상도·FPS·프레임 수·길이·오디오를 원본과 비교해 검증을 통과한 결과만 저장합니다.",
      features: [
        "대용량(원본 해상도 유지) · 공유용(중간/저용량) · 메신저 용량 맞춤 · AV1 소프트웨어 최대 압축",
        "HLG·HDR10 영상의 HDR 유지 지원(기기가 지원하는 경우)",
        "스마트 분석으로 용량 절감 여지가 큰 영상 추천 및 짧은 구간 미리보기 비교",
        "1회성 Pro 구매로 무제한 일괄 압축 · 자동 압축 · 원본 자동 대체(Android 승인 창) · 광고 제거"
      ]
    },
    "dos-player": {
      id: "dos-player",
      name: "아린 도스 플레이어 (Arin DOS Player)",
      subtitle: "내가 가진 DOS 게임을 휴대폰에서 실행하는 터치 조작 DOS 플레이어",
      category: "게임",
      packageId: "com.arin.dosplayer",
      os: "Android 8.0+ (API 26+)",
      pricing: "유료 ₩3,900 · 광고·앱 내 결제 없음",
      languages: "한국어",
      iconSrc: "assets/arin-dos-player-icon.png",
      iconAlt: "아린 도스 플레이어 앱 아이콘",
      privacyUrl: "privacy/arin-dos-player.html",
      description:
        "사용자가 가지고 있는 DOS 게임 파일(ZIP 또는 폴더)을 가져와 기기 안에서 실행합니다. 게임은 들어 있지 않으며, 앱에는 인터넷 권한이 없어 게임과 세이브가 기기 밖으로 나가지 않습니다. DOSBox Pure(GPL)를 바탕으로 하며 전체 소스를 공개합니다.",
      features: [
        "ZIP·폴더 가져오기, 실행 파일 추천과 DOSBox 시작 메뉴 선택",
        "터치 방향키·가상 키보드·터치 마우스·가상 게임패드, 게임별 버튼 배치",
        "빠른 저장 슬롯·자동 저장·이어하기, 세이브 ZIP 백업과 복원",
        "블루투스·USB 게임패드 버튼 지정, 게임 가속"
      ]
    }
  };

  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  function showToast(message) {
    const container = document.getElementById("toast-container");
    if (!container) return;

    const toast = document.createElement("div");
    toast.className = "toast";

    const dot = document.createElement("span");
    dot.className = "toast-dot";
    dot.setAttribute("aria-hidden", "true");

    const text = document.createElement("span");
    text.textContent = message;

    toast.append(dot, text);
    container.appendChild(toast);

    window.setTimeout(() => {
      toast.classList.add("is-leaving");
      window.setTimeout(() => {
        toast.remove();
      }, 220);
    }, 3600);
  }

  /* 1. Starfield Canvas */
  function initStarfield() {
    const canvas = document.getElementById("starfield");
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let stars = [];
    let rafId = null;

    function createStars() {
      const area = width * height;
      const count = Math.min(110, Math.max(40, Math.floor(area / 14000)));
      stars = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        radius: Math.random() * 1.35 + 0.35,
        alpha: Math.random() * 0.55 + 0.2,
        phase: Math.random() * Math.PI * 2,
        twinkleSpeed: Math.random() * 0.015 + 0.004,
        driftY: -(Math.random() * 0.14 + 0.03),
        tint: Math.random() > 0.72 ? "56, 189, 248" : "226, 232, 240"
      }));
    }

    function resize() {
      const parent = canvas.parentElement;
      if (!parent) return;
      const rect = parent.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width;
      height = rect.height;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      createStars();
    }

    function renderFrame(animate) {
      ctx.clearRect(0, 0, width, height);
      for (const star of stars) {
        if (animate) {
          star.phase += star.twinkleSpeed;
          star.y += star.driftY;
          if (star.y < -4) {
            star.y = height + 4;
            star.x = Math.random() * width;
          }
        }
        const opacity = animate
          ? Math.max(0.12, Math.min(0.85, star.alpha + Math.sin(star.phase) * 0.2))
          : star.alpha;

        ctx.beginPath();
        ctx.arc(star.x, star.y, star.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${star.tint}, ${opacity.toFixed(3)})`;
        ctx.fill();
      }
    }

    function loop() {
      renderFrame(true);
      rafId = window.requestAnimationFrame(loop);
    }

    function startOrStop() {
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
        rafId = null;
      }
      if (prefersReducedMotion.matches) {
        renderFrame(false);
      } else {
        loop();
      }
    }

    resize();
    startOrStop();

    let resizeTimer = null;
    window.addEventListener("resize", () => {
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(() => {
        resize();
        if (prefersReducedMotion.matches) {
          renderFrame(false);
        }
      }, 150);
    });

    if (typeof prefersReducedMotion.addEventListener === "function") {
      prefersReducedMotion.addEventListener("change", startOrStop);
    }
  }

  /* 2. Sticky Header & Mobile Drawer */
  function initHeaderAndMenu() {
    const header = document.getElementById("site-header");
    const menuBtn = document.getElementById("mobile-menu-toggle");
    const drawer = document.getElementById("mobile-drawer");

    function updateScrollState() {
      if (!header) return;
      header.classList.toggle("is-scrolled", window.scrollY > 12);
    }

    updateScrollState();
    window.addEventListener("scroll", updateScrollState, { passive: true });

    if (!menuBtn || !drawer) return;

    function setMenuOpen(isOpen) {
      menuBtn.setAttribute("aria-expanded", String(isOpen));
      menuBtn.setAttribute("aria-label", isOpen ? "모바일 메뉴 닫기" : "모바일 메뉴 열기");
      drawer.hidden = !isOpen;
    }

    menuBtn.addEventListener("click", () => {
      const isCurrentlyOpen = menuBtn.getAttribute("aria-expanded") === "true";
      setMenuOpen(!isCurrentlyOpen);
    });

    drawer.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => setMenuOpen(false));
    });

    window.addEventListener("resize", () => {
      if (window.innerWidth > 768 && !drawer.hidden) {
        setMenuOpen(false);
      }
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && !drawer.hidden) {
        setMenuOpen(false);
        menuBtn.focus();
      }
    });
  }

  /* 3. Product Category Filter */
  function initProductFilter() {
    const filterButtons = document.querySelectorAll(".filter-btn[data-filter]");
    const productCards = document.querySelectorAll(".product-card[data-category]");
    if (!filterButtons.length || !productCards.length) return;

    filterButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        const selected = btn.getAttribute("data-filter");

        filterButtons.forEach((item) => {
          const isActive = item === btn;
          item.classList.toggle("is-active", isActive);
          item.setAttribute("aria-pressed", String(isActive));
        });

        productCards.forEach((card) => {
          const category = card.getAttribute("data-category");
          const shouldShow = selected === "all" || category === selected;
          card.hidden = !shouldShow;
        });
      });
    });
  }

  /* 4. Product Detail Modal */
  function initModal() {
    const modal = document.getElementById("product-modal");
    const dialog = modal ? modal.querySelector(".modal-dialog") : null;
    const closeBtn = document.getElementById("modal-close");
    const cancelBtn = document.getElementById("modal-cancel");

    const modalIcon = document.getElementById("modal-icon");
    const modalCategory = document.getElementById("modal-category");
    const modalTitle = document.getElementById("modal-title");
    const modalSubtitle = document.getElementById("modal-subtitle");
    const modalPackage = document.getElementById("modal-package");
    const modalOs = document.getElementById("modal-os");
    const modalPricing = document.getElementById("modal-pricing");
    const modalDescription = document.getElementById("modal-description");
    const modalFeatures = document.getElementById("modal-features");
    const modalLanguages = document.getElementById("modal-languages");
    const modalPrivacyLink = document.getElementById("modal-privacy-link");

    let lastFocusedTrigger = null;

    function openModal(productId, triggerEl) {
      const product = PRODUCTS[productId];
      if (!modal || !product) return;

      lastFocusedTrigger = triggerEl || document.activeElement;

      if (modalIcon) {
        const img = document.createElement("img");
        img.src = product.iconSrc;
        img.alt = product.iconAlt;
        img.width = 58;
        img.height = 58;
        modalIcon.replaceChildren(img);
      }

      if (modalCategory) modalCategory.textContent = product.category;
      if (modalTitle) modalTitle.textContent = product.name;
      if (modalSubtitle) modalSubtitle.textContent = product.subtitle;
      if (modalPackage) modalPackage.textContent = product.packageId;
      if (modalOs) modalOs.textContent = product.os;
      if (modalPricing) modalPricing.textContent = product.pricing;
      if (modalDescription) modalDescription.textContent = product.description;
      if (modalLanguages) modalLanguages.textContent = product.languages;
      if (modalPrivacyLink) modalPrivacyLink.setAttribute("href", product.privacyUrl);

      if (modalFeatures) {
        modalFeatures.replaceChildren();
        product.features.forEach((feat) => {
          const li = document.createElement("li");
          li.textContent = feat;
          modalFeatures.appendChild(li);
        });
      }

      modal.hidden = false;
      document.body.style.overflow = "hidden";
      if (dialog) dialog.focus();
    }

    function closeModal() {
      if (!modal || modal.hidden) return;
      modal.hidden = true;
      document.body.style.overflow = "";
      if (lastFocusedTrigger && typeof lastFocusedTrigger.focus === "function") {
        lastFocusedTrigger.focus();
      }
      lastFocusedTrigger = null;
    }

    document.querySelectorAll("[data-modal-trigger]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const productId = btn.getAttribute("data-modal-trigger");
        openModal(productId, btn);
      });
    });

    if (closeBtn) closeBtn.addEventListener("click", closeModal);
    if (cancelBtn) cancelBtn.addEventListener("click", closeModal);

    if (modal) {
      modal.addEventListener("click", (event) => {
        if (event.target === modal) {
          closeModal();
        }
      });
    }

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && modal && !modal.hidden) {
        closeModal();
      }
    });
  }

  /* 5. FAQ Accordion */
  function initFaqAccordion() {
    const triggers = document.querySelectorAll(".faq-trigger");
    if (!triggers.length) return;

    triggers.forEach((trigger) => {
      trigger.addEventListener("click", () => {
        const isExpanded = trigger.getAttribute("aria-expanded") === "true";
        const panelId = trigger.getAttribute("aria-controls");
        const panel = panelId ? document.getElementById(panelId) : null;
        const item = trigger.closest(".faq-item");

        trigger.setAttribute("aria-expanded", String(!isExpanded));
        if (panel) panel.hidden = isExpanded;
        if (item) item.classList.toggle("is-open", !isExpanded);
      });
    });
  }

  /* 6. Email Copy & Contact Form (mailto) */
  function initContactActions() {
    const copyBtn = document.getElementById("copy-email-btn");
    if (copyBtn) {
      copyBtn.addEventListener("click", async () => {
        try {
          if (navigator.clipboard && typeof navigator.clipboard.writeText === "function") {
            await navigator.clipboard.writeText(SUPPORT_EMAIL);
          } else {
            const temp = document.createElement("textarea");
            temp.value = SUPPORT_EMAIL;
            temp.setAttribute("readonly", "");
            temp.style.position = "fixed";
            temp.style.opacity = "0";
            document.body.appendChild(temp);
            temp.select();
            document.execCommand("copy");
            temp.remove();
          }
          showToast(`지원 이메일(${SUPPORT_EMAIL})을 클립보드에 복사했습니다.`);
        } catch (_err) {
          showToast(`이메일 주소: ${SUPPORT_EMAIL}`);
        }
      });
    }

    const form = document.getElementById("contact-form");
    if (!form) return;

    const nameInput = document.getElementById("contact-name");
    const emailInput = document.getElementById("contact-email");
    const typeSelect = document.getElementById("contact-type");
    const messageInput = document.getElementById("contact-message");
    const errorBox = document.getElementById("form-error");

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    function setError(message) {
      if (!errorBox) return;
      if (message) {
        errorBox.textContent = message;
        errorBox.hidden = false;
      } else {
        errorBox.textContent = "";
        errorBox.hidden = true;
      }
    }

    form.addEventListener("submit", (event) => {
      event.preventDefault();

      const nameVal = nameInput ? nameInput.value.trim() : "";
      const emailVal = emailInput ? emailInput.value.trim() : "";
      const typeVal = typeSelect ? typeSelect.value : "일반 문의";
      const messageVal = messageInput ? messageInput.value.trim() : "";

      if (nameVal.length < 2) {
        setError("이름 또는 소속을 2자 이상 입력해 주세요.");
        if (nameInput) nameInput.focus();
        return;
      }

      if (!emailPattern.test(emailVal)) {
        setError("올바른 이메일 주소를 입력해 주세요.");
        if (emailInput) emailInput.focus();
        return;
      }

      if (messageVal.length < 10) {
        setError("문의 내용을 10자 이상 입력해 주세요.");
        if (messageInput) messageInput.focus();
        return;
      }

      setError("");

      const subject = `[아린스타 소프트웨어] ${typeVal} - ${nameVal}`;
      const bodyLines = [
        `이름/소속: ${nameVal}`,
        `회신 이메일: ${emailVal}`,
        `문의 유형: ${typeVal}`,
        "",
        "문의 내용:",
        messageVal
      ];
      const mailtoUrl =
        `mailto:${SUPPORT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(bodyLines.join("\n"))}`;

      window.location.href = mailtoUrl;
      showToast(`메일 앱을 열었습니다. 열리지 않으면 '이메일 복사'로 ${SUPPORT_EMAIL}에 직접 보내주세요.`);
    });
  }

  /* 7. Scroll Reveal */
  function initScrollReveal() {
    const targets = document.querySelectorAll(".reveal");
    if (!targets.length) return;

    if (prefersReducedMotion.matches || typeof IntersectionObserver !== "function") {
      targets.forEach((el) => el.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.12,
        rootMargin: "0px 0px -30px 0px"
      }
    );

    targets.forEach((el) => observer.observe(el));
  }

  document.addEventListener("DOMContentLoaded", () => {
    initStarfield();
    initHeaderAndMenu();
    initProductFilter();
    initModal();
    initFaqAccordion();
    initContactActions();
    initScrollReveal();
  });
})();
