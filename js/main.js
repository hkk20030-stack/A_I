/* ===== AUTH GUARD ===== */
(function() {
  if (!sessionStorage.getItem('loggedIn')) {
    window.location.href = 'login.html';
  }
  const email = sessionStorage.getItem('userEmail') || 'admin@ai-news.com';
  const name = email.split('@')[0];
  const el = document.getElementById('userName');
  if (el) el.textContent = name;
})();

/* ===== NAVBAR SCROLL ===== */
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 50);
  document.getElementById('scrollTop').classList.toggle('visible', window.scrollY > 400);
  updateActiveNav();
});

function updateActiveNav() {
  const sections = ['home','articles','gallery','categories','about'];
  let current = 'home';
  sections.forEach(id => {
    const el = document.getElementById(id);
    if (el && window.scrollY >= el.offsetTop - 120) current = id;
  });
  document.querySelectorAll('.nav-link').forEach(link => {
    link.classList.toggle('active', link.dataset.section === current);
  });
}

/* ===== HAMBURGER ===== */
document.getElementById('hamburger').addEventListener('click', () => {
  document.getElementById('navLinks').classList.toggle('open');
});

/* ===== SEARCH ===== */
document.getElementById('searchToggle').addEventListener('click', () => {
  const bar = document.getElementById('searchBar');
  bar.classList.toggle('open');
  if (bar.classList.contains('open')) document.getElementById('searchInput').focus();
});

document.getElementById('searchClose').addEventListener('click', () => {
  document.getElementById('searchBar').classList.remove('open');
  document.getElementById('searchInput').value = '';
  showAllArticles();
});

document.getElementById('searchInput').addEventListener('input', function() {
  const q = this.value.trim().toLowerCase();
  if (!q) { showAllArticles(); return; }
  document.querySelectorAll('.article-card, .featured-card, .side-card').forEach(card => {
    card.classList.toggle('hidden', !card.textContent.toLowerCase().includes(q));
  });
});

function showAllArticles() {
  document.querySelectorAll('.article-card, .featured-card, .side-card').forEach(c => c.classList.remove('hidden'));
}

/* ===== FILTER TABS ===== */
document.getElementById('filterTabs').addEventListener('click', e => {
  const tab = e.target.closest('.filter-tab');
  if (!tab) return;
  document.querySelectorAll('.filter-tab').forEach(t => t.classList.remove('active'));
  tab.classList.add('active');
  const filter = tab.dataset.filter;
  document.querySelectorAll('.article-card').forEach(card => {
    card.classList.toggle('hidden', filter !== 'all' && card.dataset.category !== filter);
  });
});

/* ===== COUNTER ANIMATION ===== */
function animateCounter(el) {
  const target = parseInt(el.dataset.target);
  const step = target / (1500 / 16);
  let current = 0;
  const timer = setInterval(() => {
    current += step;
    if (current >= target) { current = target; clearInterval(timer); }
    el.textContent = Math.floor(current);
  }, 16);
}

const statsObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.querySelectorAll('.stat-num').forEach(animateCounter);
      statsObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.5 });

const heroStats = document.querySelector('.hero-stats');
if (heroStats) statsObserver.observe(heroStats);

/* ===== ARTICLE DATA ===== */
const articles = [
  {
    title: 'كيف يُعيد الذكاء الاصطناعي تشكيل صناعة التكنولوجيا في 2026',
    date: '15 فبراير 2026', author: 'تحرير الصحيفة', category: 'التقنية',
    image: 'images/ai-tech.jpg',
    content: `<p>يشهد عالم التكنولوجيا في عام 2026 تحولات جذرية غير مسبوقة، حيث أصبح الذكاء الاصطناعي المحرك الرئيسي لكل ابتكار تقني. من نماذج اللغة الكبيرة التي تُفهم السياق البشري بدقة مذهلة، إلى أنظمة الرؤية الحاسوبية التي تتجاوز قدرات العين البشرية في بعض المجالات.</p>
    <p>تتسابق الشركات التقنية الكبرى كـ Google وMicrosoft وAmazon وMeta على تطوير نماذج الذكاء الاصطناعي الأكثر قدرة، مما أفضى إلى ما يُعرف بـ"سباق الذكاء الاصطناعي". هذا التنافس المحموم أسفر عن قفزات نوعية في الأداء والكفاءة لم يتوقعها حتى أكثر المتفائلين.</p>
    <p>أبرز التطورات في 2026 تشمل: نماذج متعددة الوسائط تُدمج النص والصوت والصورة والفيديو في فهم موحد، وأنظمة وكلاء الذكاء الاصطناعي القادرة على تنفيذ مهام معقدة باستقلالية تامة، فضلاً عن تقنيات التعلم الآلي الفيدرالي التي تُتيح تدريب النماذج دون المساس بخصوصية البيانات.</p>
    <p>التأثير على سوق العمل بات ملموساً، إذ تشير الدراسات إلى أن 30% من المهام الوظيفية في قطاع التقنية أصبحت مؤتمتة جزئياً، في حين نشأت مهن جديدة كـ"مهندس التوجيه" و"محقق الذكاء الاصطناعي" و"أخصائي أخلاقيات الخوارزميات".</p>`
  },
  {
    title: 'الذكاء الاصطناعي يُحدث ثورة في تشخيص الأمراض',
    date: '12 فبراير 2026', author: 'د. سارة الطبيب', category: 'الصحة',
    image: 'images/ai-health.jpg',
    content: `<p>في خطوة تُعدّ من أبرز إنجازات الذكاء الاصطناعي الطبي، أثبتت نماذج الذكاء الاصطناعي الحديثة قدرتها على تشخيص أنواع عديدة من السرطان بدقة تتجاوز 94%، متفوقةً على متوسط دقة الأطباء المتخصصين في بعض الحالات.</p>
    <p>يعتمد هذا النظام على تحليل آلاف الصور الطبية من الأشعة السينية والرنين المغناطيسي والتصوير المقطعي، مستخدماً خوارزميات التعلم العميق لاكتشاف الأنماط الدقيقة التي قد تفوت العين البشرية.</p>
    <p>المستشفيات الكبرى حول العالم بدأت بتبني هذه التقنية كأداة مساعدة للأطباء، مما يُقلص وقت التشخيص من أيام إلى ساعات، ويُتيح الكشف المبكر عن الأمراض في مراحلها الأولى.</p>
    <p>لكن الخبراء يُؤكدون أن الذكاء الاصطناعي لن يحل محل الطبيب، بل سيكون شريكاً يُعزز قدراته ويُحرره من المهام الروتينية ليتفرغ للجانب الإنساني من الرعاية الصحية.</p>`
  },
  {
    title: 'السيارات ذاتية القيادة: هل نحن على أعتاب ثورة النقل؟',
    date: '10 فبراير 2026', author: 'عمر الحربي', category: 'السيارات',
    image: 'images/ai-car.jpg',
    content: `<p>بعد سنوات من التطوير والاختبار، تقترب السيارات ذاتية القيادة من التحول إلى واقع تجاري ملموس. شركات كـ Waymo وTesla وCruise تُشغّل أساطيل من المركبات الذاتية في عدة مدن أمريكية وصينية.</p>
    <p>التقنيات المُستخدمة تشمل: أجهزة LiDAR بدقة ملليمترية، وكاميرات 360 درجة، وأجهزة استشعار رادار متطورة، كلها تُغذي نماذج ذكاء اصطناعي قادرة على اتخاذ آلاف القرارات في الثانية الواحدة.</p>
    <p>التحديات التنظيمية والقانونية لا تزال تُشكّل عائقاً أمام الانتشار الواسع، إذ تتساءل الحكومات: من المسؤول عن حوادث المركبات الذاتية؟</p>
    <p>المتفائلون يرون أن السيارات الذاتية ستُنقذ مليون حياة سنوياً كانت تُزهقها حوادث السير الناجمة عن الخطأ البشري.</p>`
  },
  {
    title: 'روبوتات الجيل الخامس: قفزة نوعية في الذكاء الاصطناعي المجسّد',
    date: '8 فبراير 2026', author: 'أحمد الرشيدي', category: 'التقنية',
    image: 'images/ai-robot.jpg',
    content: `<p>الروبوتات الحديثة لم تعد مجرد آلات تُنفذ أوامر مُبرمجة مسبقاً؛ روبوتات الجيل الخامس تُدمج بين الذكاء الاصطناعي العام وقدرات حركية متطورة تُحاكي الإنسان في المرونة والتكيف مع البيئات غير المنظمة.</p>
    <p>شركة Boston Dynamics طورت روبوتها Atlas ليُؤدي مهام معقدة في بيئات صناعية حقيقية، بينما تعمل Figure AI وOptimus من Tesla على روبوتات إنسانية الشكل قادرة على العمل في المصانع والمنازل.</p>
    <p>ما يُميز هذا الجيل هو قدرته على التعلم من التجربة؛ فبدلاً من برمجة كل حركة، يتعلم الروبوت من خلال المحاكاة ثم يُطبق ما تعلمه في العالم الحقيقي.</p>
    <p>التطبيقات العملية تشمل: الرعاية الصحية للمسنين، والعمل في البيئات الخطرة كالمفاعلات النووية ومناطق الكوارث.</p>`
  },
  {
    title: 'الشبكات العصبية الاصطناعية: محاكاة العقل البشري رقمياً',
    date: '5 فبراير 2026', author: 'سارة المنصور', category: 'المستقبل',
    image: 'images/ai-brain.jpg',
    content: `<p>الشبكات العصبية الاصطناعية مستوحاة من بنية الدماغ البشري، لكنها تختلف عنه اختلافاً جوهرياً في طريقة عملها. الدماغ البشري يحتوي على 86 مليار خلية عصبية مترابطة بتريليونات الوصلات.</p>
    <p>التعلم العميق، وهو الركيزة الأساسية للذكاء الاصطناعي الحديث، يعتمد على شبكات عصبية متعددة الطبقات تتعلم تمثيلات هرمية للبيانات.</p>
    <p>الفجوة بين الدماغ البشري والشبكات الاصطناعية لا تزال هائلة؛ فالدماغ يتعلم من أمثلة قليلة جداً، يستهلك طاقة أقل بكثير، ويُدمج المعرفة عبر المجالات بسلاسة.</p>
    <p>أحدث الأبحاث تستكشف نماذج "التعلم القليل الأمثلة" و"التعلم بالتعزيز" كمحاولات للتقريب بين الذكاء الاصطناعي والذكاء البشري.</p>`
  },
  {
    title: 'التعلم الآلي: من النظرية إلى التطبيقات العملية في حياتنا',
    date: '3 فبراير 2026', author: 'محمد العتيبي', category: 'التقنية',
    image: 'images/ai-neural.jpg',
    content: `<p>التعلم الآلي لم يعد حكراً على المختبرات الأكاديمية؛ فهو اليوم يُشكّل جزءاً لا يُرى من حياتنا اليومية. حين تفتح تطبيق الموسيقى ويُقترح عليك أغنية تُحبها، أو حين يُصفّي بريدك الإلكتروني الرسائل المزعجة — كل هذا تعلم آلي.</p>
    <p>ثلاثة أنواع رئيسية للتعلم الآلي: التعلم الخاضع للإشراف، والتعلم غير الخاضع للإشراف، والتعلم بالتعزيز.</p>
    <p>في قطاع المال، تُستخدم خوارزميات التعلم الآلي لاكتشاف الاحتيال في الوقت الفعلي. في التجارة الإلكترونية، تُحلل أنظمة التوصية سلوك المستخدم لتقترح المنتجات المناسبة.</p>
    <p>التحدي الأكبر اليوم ليس بناء نماذج أكثر دقة، بل بناء نماذج يمكن تفسير قراراتها وضمان عدالتها وخلوّها من التحيزات الضارة.</p>`
  },
  {
    title: 'الطب الشخصي بالذكاء الاصطناعي: علاج مُصمَّم لكل مريض',
    date: '1 فبراير 2026', author: 'نورا الزهراني', category: 'الصحة',
    image: 'images/ai-health.jpg',
    content: `<p>الطب الشخصي يُمثل تحولاً جذرياً من نموذج "حجم واحد يناسب الجميع" إلى نهج يأخذ في الاعتبار الجينوم الفريد لكل مريض، وتاريخه الطبي، ونمط حياته.</p>
    <p>الذكاء الاصطناعي يُمكّن هذا النهج من خلال تحليل كميات هائلة من البيانات الجينومية والسريرية لتحديد العلاج الأمثل لكل حالة. ما كان يستغرق سنوات من البحث بات يُنجز في ساعات.</p>
    <p>في علاج السرطان، تُحلل خوارزميات الذكاء الاصطناعي الطفرات الجينية للورم لتحديد العلاجات المستهدفة الأكثر فعالية لكل مريض.</p>
    <p>شركات ناشئة كـ Tempus وFlatiron Health تقود هذا المجال، بينما تستثمر شركات الأدوية الكبرى مليارات الدولارات في دمج الذكاء الاصطناعي في عملية اكتشاف الأدوية.</p>`
  },
  {
    title: 'مستقبل النقل: مدن ذكية وسيارات تتحدث مع بعضها',
    date: '28 يناير 2026', author: 'عمر الحربي', category: 'السيارات',
    image: 'images/ai-autonomous.jpg',
    content: `<p>المدينة الذكية المستقبلية ليست مجرد سيارات ذاتية القيادة؛ إنها منظومة متكاملة تتواصل فيها المركبات مع بعضها ومع البنية التحتية في الوقت الفعلي.</p>
    <p>تقنية V2X (Vehicle-to-Everything) تُتيح للسيارات التواصل مع إشارات المرور والمشاة والمركبات الأخرى، مما يُنشئ شبكة ذكية تتخذ قرارات جماعية لتحسين السلامة والكفاءة.</p>
    <p>سنغافورة وأبوظبي ودبي تتصدر قائمة المدن التي تُطبق هذه المفاهيم على أرض الواقع، مع بنية تحتية رقمية متطورة.</p>
    <p>التحديات تشمل: الأمن السيبراني لحماية شبكات المركبات من الاختراق، والتوحيد القياسي لضمان تواصل مركبات الشركات المختلفة.</p>`
  },
  {
    title: 'الذكاء الاصطناعي العام: هل اقتربنا من تحقيق الحلم؟',
    date: '25 يناير 2026', author: 'فيصل القحطاني', category: 'المستقبل',
    image: 'images/ai-tech.jpg',
    content: `<p>الذكاء الاصطناعي العام (AGI) هو الحلم الكبير لعلماء الذكاء الاصطناعي: نظام قادر على أداء أي مهمة فكرية يستطيع الإنسان أداءها، بل وتجاوزه في جميع المجالات.</p>
    <p>الآراء منقسمة حول توقيت تحقق هذا الهدف؛ بعض الخبراء كـ Ray Kurzweil يتوقعون بلوغه بحلول 2029، بينما يرى آخرون أنه قد يستغرق عقوداً أو قروناً.</p>
    <p>العقبات الرئيسية تشمل: التعلم من أمثلة قليلة، والتفكير السببي، والفهم العميق للسياق، والوعي الذاتي — وهي قدرات لا تزال بعيدة المنال للأنظمة الحالية.</p>
    <p>المخاوف الأخلاقية تتصاعد أيضاً: ماذا يعني بناء ذكاء يفوق الإنسان؟ كيف نضمن أن يظل في خدمة البشرية؟ هذه أسئلة تشغل بال الفلاسفة والعلماء والمشرّعين على حد سواء.</p>`
  }
];

/* ===== OPEN ARTICLE MODAL ===== */
function openArticle(index) {
  const a = articles[index];
  if (!a) return;
  document.getElementById('modalContent').innerHTML = `
    <span class="card-badge ${getCatClass(a.category)}" style="position:static;display:inline-block;margin-bottom:1rem">${a.category}</span>
    <h2>${a.title}</h2>
    <div class="modal-meta">
      <span>✍️ ${a.author}</span>
      <span>📅 ${a.date}</span>
    </div>
    <img src="${a.image}" alt="${a.title}" />
    ${a.content}
  `;
  document.getElementById('articleModal').classList.add('open');
  document.body.style.overflow = 'hidden';
}

function getCatClass(cat) {
  const map = { 'التقنية':'tech', 'الصحة':'health', 'السيارات':'auto', 'المستقبل':'future' };
  return map[cat] || 'tech';
}

function closeArticle() {
  document.getElementById('articleModal').classList.remove('open');
  document.body.style.overflow = '';
}

function closeModal(e) {
  if (e.target === document.getElementById('articleModal')) closeArticle();
}

/* ===== LIGHTBOX ===== */
const galleryImages = [
  { src: 'images/ai-hero.webp', caption: 'الذكاء الاصطناعي والإنسانية' },
  { src: 'images/ai-robot.jpg', caption: 'روبوتات المستقبل' },
  { src: 'images/ai-brain.jpg', caption: 'الدماغ الرقمي' },
  { src: 'images/ai-neural.jpg', caption: 'الشبكات العصبية' },
  { src: 'images/ai-car.jpg', caption: 'السيارات الذكية' },
  { src: 'images/ai-health.jpg', caption: 'الذكاء الاصطناعي الطبي' },
  { src: 'images/ai-tech.jpg', caption: 'تقنية المستقبل' },
  { src: 'images/ai-autonomous.jpg', caption: 'المركبات المستقلة' }
];

let lbIndex = 0;

function openLightbox(index) {
  lbIndex = index;
  updateLightbox();
  document.getElementById('lightbox').classList.add('open');
  document.body.style.overflow = 'hidden';
}

function updateLightbox() {
  const img = galleryImages[lbIndex];
  document.getElementById('lbImg').src = img.src;
  document.getElementById('lbImg').alt = img.caption;
  document.getElementById('lbCaption').textContent = img.caption;
}

function lbNav(dir) {
  lbIndex = (lbIndex + dir + galleryImages.length) % galleryImages.length;
  updateLightbox();
}

function closeLightbox(e) {
  if (!e || e.target === document.getElementById('lightbox') || e.currentTarget.classList.contains('lb-close')) {
    document.getElementById('lightbox').classList.remove('open');
    document.body.style.overflow = '';
  }
}

/* Keyboard navigation */
document.addEventListener('keydown', e => {
  if (document.getElementById('lightbox').classList.contains('open')) {
    if (e.key === 'ArrowRight') lbNav(-1);
    if (e.key === 'ArrowLeft') lbNav(1);
    if (e.key === 'Escape') closeLightbox({});
  }
  if (document.getElementById('articleModal').classList.contains('open') && e.key === 'Escape') {
    closeArticle();
  }
});

/* ===== SCROLL TO TOP ===== */
function scrollToTop() {
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

/* ===== LOGOUT ===== */
document.getElementById('logoutBtn').addEventListener('click', e => {
  e.preventDefault();
  sessionStorage.removeItem('loggedIn');
  sessionStorage.removeItem('userEmail');
  window.location.href = 'login.html';
});

/* ===== NEWSLETTER ===== */
function subscribeNewsletter(e) {
  e.preventDefault();
  const input = e.target.querySelector('input');
  const btn = e.target.querySelector('button');
  if (!input.value || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input.value)) {
    input.style.borderColor = '#ff5252';
    setTimeout(() => input.style.borderColor = '', 2000);
    return;
  }
  btn.textContent = 'تم الاشتراك!';
  btn.style.background = 'linear-gradient(135deg, #00e676, #00b248)';
  input.value = '';
  setTimeout(() => {
    btn.textContent = 'اشترك الآن';
    btn.style.background = '';
  }, 3000);
}

/* ===== SMOOTH SCROLL FOR NAV LINKS ===== */
document.querySelectorAll('.nav-link, .btn-primary, .btn-secondary').forEach(link => {
  link.addEventListener('click', e => {
    const href = link.getAttribute('href');
    if (href && href.startsWith('#')) {
      e.preventDefault();
      const target = document.getElementById(href.slice(1));
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        document.getElementById('navLinks').classList.remove('open');
      }
    }
  });
});

/* ===== CARD ENTRANCE ANIMATION ===== */
const cardObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
    }
  });
}, { threshold: 0.1 });

document.querySelectorAll('.article-card, .category-card, .gallery-item').forEach(card => {
  card.style.opacity = '0';
  card.style.transform = 'translateY(30px)';
  card.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
  cardObserver.observe(card);
});
