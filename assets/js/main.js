/* =========================================================
   فِكْر وتواصُل — السكريبت المشترك
   أيقونات SVG + تنقل + أنيميشن + كوكيز + نماذج + فلترة
   ========================================================= */
(function () {
  "use strict";

  /* ملاحظة: مجموعة الأيقونات SVG توضع مباشرة داخل كل صفحة (sprite inline)
     لضمان ظهورها فوراً حتى قبل تحميل الجافاسكريبت أو في حال تعطيله. */

  /* ---------- أدوات مساعدة ---------- */
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };

  window.fwtToast = function (msg, iconId) {
    var stack = $('.toast-stack');
    if (!stack) { stack = document.createElement('div'); stack.className = 'toast-stack'; document.body.appendChild(stack); }
    var t = document.createElement('div');
    t.className = 'toast';
    t.innerHTML = '<svg class="icon" aria-hidden="true"><use href="#' + (iconId || 'i-check-circle') + '"/></svg><span>' + msg + '</span>';
    stack.appendChild(t);
    setTimeout(function () { t.classList.add('hide'); setTimeout(function () { t.remove(); }, 350); }, 3800);
  };

  /* ---------- الترويسة ---------- */
  var header = $('#siteHeader');
  if (header) {
    var onScroll = function () { header.classList.toggle('scrolled', window.scrollY > 10); };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  /* ---------- قائمة الموبايل ---------- */
  var toggle = $('#navToggle');
  if (toggle) {
    var overlay = document.createElement('div');
    overlay.className = 'nav-overlay';
    document.body.appendChild(overlay);

    var closeNav = function () {
      document.body.classList.remove('nav-open');
      toggle.setAttribute('aria-expanded', 'false');
      toggle.innerHTML = '<svg class="icon icon-lg" aria-hidden="true"><use href="#i-menu"/></svg>';
    };
    toggle.innerHTML = '<svg class="icon icon-lg" aria-hidden="true"><use href="#i-menu"/></svg>';
    toggle.addEventListener('click', function () {
      var open = document.body.classList.toggle('nav-open');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      toggle.innerHTML = '<svg class="icon icon-lg" aria-hidden="true"><use href="#' + (open ? 'i-x' : 'i-menu') + '"/></svg>';
    });
    overlay.addEventListener('click', closeNav);
    $$('#mainNav a').forEach(function (a) { a.addEventListener('click', closeNav); });
  }

  /* ---------- إبراز الرابط النشط ---------- */
  var page = document.body.getAttribute('data-page');
  if (page) {
    $$('#mainNav a').forEach(function (a) {
      var href = (a.getAttribute('href') || '').replace('.html', '');
      if (href === page) a.classList.add('active');
    });
  }

  /* ---------- ظهور العناصر عند التمرير ---------- */
  var reveals = $$('.reveal');
  if (reveals.length && 'IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    reveals.forEach(function (el) { io.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add('in'); });
  }

  /* ---------- عدّاد الأرقام ---------- */
  var counters = $$('[data-count]');
  if (counters.length && 'IntersectionObserver' in window) {
    var cio = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (!e.isIntersecting) return;
        cio.unobserve(e.target);
        var el = e.target, target = parseInt(el.getAttribute('data-count'), 10) || 0,
            suffix = el.getAttribute('data-suffix') || '', start = null, dur = 1600;
        var step = function (ts) {
          if (!start) start = ts;
          var p = Math.min((ts - start) / dur, 1);
          var eased = 1 - Math.pow(1 - p, 3);
          el.textContent = Math.round(target * eased).toLocaleString('en-US');
          if (p < 1) requestAnimationFrame(step);
          else el.innerHTML = target.toLocaleString('en-US') + (suffix ? '<span class="suffix">' + suffix + '</span>' : '');
        };
        requestAnimationFrame(step);
      });
    }, { threshold: 0.4 });
    counters.forEach(function (el) { cio.observe(el); });
  }

  /* ---------- فلترة المنشورات ---------- */
  var chips = $$('.filter-bar .chip');
  var cards = $$('[data-cat]');
  if (chips.length && cards.length) {
    chips.forEach(function (chip) {
      chip.addEventListener('click', function () {
        chips.forEach(function (c) { c.classList.remove('active'); });
        chip.classList.add('active');
        var f = chip.getAttribute('data-filter');
        var shown = 0;
        cards.forEach(function (card) {
          var match = f === 'all' || card.getAttribute('data-cat') === f;
          card.style.display = match ? '' : 'none';
          if (match) shown++;
        });
        var empty = $('#postsEmpty');
        if (empty) empty.style.display = shown ? 'none' : 'block';
      });
    });
  }

  /* ---------- الفيديوهات التجريبية ---------- */
  $$('.video-card').forEach(function (card) {
    if (card.tagName === 'A') return; /* بطاقة حقيقية تفتح صفحة الفيديوهات */
    card.addEventListener('click', function () {
      window.fwtToast('هذا الفيديو ينشر قريباً — تابعنا على قناة اليوتيوب ليصلك كل جديد', 'i-youtube');
    });
  });

  /* ---------- إشعار منشورات إضافية ---------- */
  $$('[data-soon]').forEach(function (el) {
    el.addEventListener('click', function (ev) {
      ev.preventDefault();
      window.fwtToast('هذا المقال سينشر قريباً — تابعنا لتصلك الجديدة', 'i-sparkles');
    });
  });

  /* ---------- إرسال النماذج (متوافق مع Netlify Forms) ---------- */
  var isLocal = /^(localhost|127\.0\.0\.1|\[::1\])$/.test(location.hostname);
  var handleForm = function (form, successSel, demoMsg) {
    if (!form) return;
    form.addEventListener('submit', function (ev) {
      ev.preventDefault();
      var btn = form.querySelector('button[type="submit"]');
      var success = successSel ? $(successSel) : null;
      var data = new URLSearchParams(new FormData(form)).toString();
      if (btn) { btn.disabled = true; btn.style.opacity = '.65'; }

      var finishOk = function (netlify) {
        if (btn) { btn.disabled = false; btn.style.opacity = ''; }
        form.reset();
        if (success) { success.classList.add('show'); setTimeout(function () { success.classList.remove('show'); }, 6000); }
        window.fwtToast(netlify ? 'تم الإرسال بنجاح، شكراً لك!' : demoMsg);
      };

      if (isLocal) { setTimeout(function () { finishOk(false); }, 700); return; }

      fetch('/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: data
      })
        .then(function (res) { if (!res.ok) throw new Error('bad status'); finishOk(true); })
        .catch(function () { finishOk(false); });
    });
  };
  handleForm($('#contactForm'), '#contactSuccess', 'تم استلام رسالتك (وضع المعاينة) — عند النشر على Netlify ستصل فعلياً');
  handleForm($('#newsletterForm'), null, 'تم تسجيل بريدك (وضع المعاينة) — عند النشر على Netlify ستُحفظ الاشتراكات');

  /* ---------- مشاركة المقال ---------- */
  $$('.share-btn').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var net = btn.getAttribute('data-net');
      var url = encodeURIComponent(location.href);
      var title = encodeURIComponent(document.title);
      var map = {
        x: 'https://twitter.com/intent/tweet?url=' + url + '&text=' + title,
        facebook: 'https://www.facebook.com/sharer/sharer.php?u=' + url,
        telegram: 'https://t.me/share/url?url=' + url + '&text=' + title,
        whatsapp: 'https://wa.me/?text=' + title + '%20' + url
      };
      if (net === 'copy') {
        if (navigator.clipboard) navigator.clipboard.writeText(location.href).then(function () { window.fwtToast('تم نسخ رابط المقال'); });
        else window.fwtToast('انسخ الرابط من شريط العنوان');
        return;
      }
      if (map[net]) window.open(map[net], '_blank', 'noopener,width=600,height=450');
    });
  });

  /* ---------- إشعار الكوكيز ---------- */
  var banner = $('#cookieBanner');
  if (banner) {
    if (!localStorage.getItem('fwt-cookie-choice')) {
      setTimeout(function () { banner.hidden = false; }, 1200);
    }
    var setChoice = function (v) {
      localStorage.setItem('fwt-cookie-choice', v);
      banner.hidden = true;
      if (v === 'accepted') window.fwtToast('تم حفظ تفضيلاتك، شكراً لك');
    };
    var acc = $('#cookieAccept'), dec = $('#cookieDecline');
    if (acc) acc.addEventListener('click', function () { setChoice('accepted'); });
    if (dec) dec.addEventListener('click', function () { setChoice('declined'); });
  }

  /* ---------- سنة التذييل ---------- */
  var y = $('#year');
  if (y) y.textContent = new Date().getFullYear();
})();
