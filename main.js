// Content data extracted from Next code constants
const dreamBrandList = [
  {
    link: "./home/brand-1@2x.jpg",
    title: "AI - Driven Design",
    text: "Our advanced AI system swiftly transforms your ideas into distinctive jewelry designs by seamlessly blending current trends, your unique style, and your audience's preferences. Through an intuitive interface, you can effortlessly input your concepts and collaborate with us to bring your vision to life with remarkable speed. Streamlined, efficient, and precisely tailored to your creative vision!",
  },
  {
    link: "./home/brand-2@2x.jpg",
    title: "Streamlined Supply Chain",
    text: "We offer a comprehensive supply chain solution in collaboration with premier Guangzhou manufacturers, ensuring efficient production and global distribution. Our seamless dropshipping model allows you to focus exclusively on design while we manage all operational aspects. Eliminate inventory concerns and logistical complexities—entrust the entire process to us and witness your creations effortlessly reaching customers worldwide.",
  },
  {
    link: "./home/brand-3@2x.jpeg",
    title: "Monetization",
    text: "We provide full-service management to establish your own personal store. We take responsibility for converting your influence into tangible revenue. Through our comprehensive one-stop service, you can effortlessly monetize your brand without concerns about technical or operational details.",
  },
];

const jewelryList = [
  { link: "./home/image404.jpg", text: "Grace Your Wrists with Allure", title: "Bracelets", url: "https://ai.dreambrand.studio?category_id=23" },
  { link: "./home/image405.jpg", text: "", title: "Rings", url: "https://ai.dreambrand.studio?category_id=22" },
  { link: "./home/image406.jpg", text: "", title: "Necklaces", url: "https://ai.dreambrand.studio?category_id=24" },
  { link: "./home/image407.jpg", text: "", title: "Cap", url: "https://ai.dreambrand.studio?category_id=61" },
  { link: "./home/image408.jpg", text: "", title: "Glasses", url: "https://ai.dreambrand.studio?category_id=74" },
  { link: "./home/image409.jpg", text: "", title: "Bags", url: "https://ai.dreambrand.studio?category_id=86" },
];

// Render DreamBrand (map to original structure/classes)
const dreamBrandRoot = document.getElementById("dreamBrandCards");
dreamBrandList.forEach((item) => {
  const box = document.createElement("div");
  box.className = "imageBox";
  box.innerHTML = `
    <div class="imageItem">
      <img class="imageWrap" src="${item.link}" alt="${item.title}" />
      <div class="mask"><div>${item.title}</div></div>
    </div>
    <div class="txt">
      <h2>${item.title}</h2>
      <p>${item.text}</p>
    </div>
  `;
  dreamBrandRoot.appendChild(box);
});

// Render Jewelry (Updated grid layout)
const jewelryRoot = document.getElementById("jewelryCards");
jewelryList.forEach((item) => {
  // Use specific links if we have them, otherwise default to #
  const linkUrl = item.url || "#";

  const box = document.createElement("a");
  box.href = linkUrl;
  box.className = "imageBox";
  box.style.textDecoration = 'none'; // Ensure no underline for the whole card

  box.innerHTML = `
    <img src="${item.link}" alt="${item.title}" />
    <div class="content-overlay">
      <h3>${item.title} <span class="arrow">»</span></h3>
      ${item.text ? `<p>${item.text}</p>` : ''}
    </div>
  `;
  jewelryRoot.appendChild(box);
});

// Append the "Dive into..." text card separately or as part of the grid logic
const infoCard = document.createElement("div");
infoCard.className = "info-card";
infoCard.innerHTML = `
  <h2>Dive into <br>fresh <br>merch <br>creative, <br>novel <br>experiences <br>await.</h2>
`;
jewelryRoot.appendChild(infoCard);


// Landing Gallery Video Modal Logic
const videoModal = document.getElementById('videoModal');
const popupVideo = document.getElementById('popupVideo');
const closeModalBtn = document.querySelector('.close-modal');
const modalBackdrop = document.querySelector('.modal-backdrop');
const landingCards = document.querySelectorAll('.landing-card');

if (videoModal && popupVideo) {
  function openModal(videoSrc) {
    popupVideo.src = videoSrc;
    videoModal.classList.add('active');
    popupVideo.play();
  }

  function closeModal() {
    popupVideo.pause();
    popupVideo.currentTime = 0;
    videoModal.classList.remove('active');
    popupVideo.src = ""; // Clear source to stop buffering
  }

  landingCards.forEach(card => {
    card.addEventListener('click', () => {
      const src = card.dataset.video;
      if (src) openModal(src);
    });
  });

  if (closeModalBtn) closeModalBtn.addEventListener('click', closeModal);
  if (modalBackdrop) modalBackdrop.addEventListener('click', closeModal);

  // Close on Escape key
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && videoModal.classList.contains('active')) {
      closeModal();
    }
  });
}


// Success Stories data (from constants)
const successStoriesList = [
  { title: "Mom's $30K Side Gig", nickName: "- Amy, Full-time Mom and Jewelry Designer", desc: "\"Dream Brand Studio let me crush my entrepreneurial goals while being there for my family. Their platform made it a breeze to design,produce, and sell my personalized birthstone collection. It's not just a tool; it's a side-hustler's best friend.\"", info: { label: "Amy's Birthstone Success", value: ["- Sold 1,500 pieces in one month", "- Generated $30,000 in revenue"] }, image: { link: "./home/success_stories_03.jpg" } },
  { title: "Eco-Startup's $100K Boost", nickName: "- Sarah, Eco-Friendly Jewelry Brand Founder", desc: "\"Dream Brand Studio took me from jewelry newbie to startup sensation. Their sustainable options and design templates helped me create buzz-worthy pieces in no time. From concept to funding, they had my back. It's not just a tool; it's a launchpad for entrepreneurs.\"", info: { label: "Sarah's Journey", value: ["- Featured on multiple sustainability blogs in 3 months", "- Secured $100,000 in seed funding"] }, image: { link: "./home/success_stories_02.jpg" } },
  { title: "Nature's $50K Windfall", nickName: "- Mia, Independent Jewelry Designer", desc: "\"Dream Brand Studio didn't just bring my ideas to life; they supercharged my entire business. In 7 days flat, they turned my nature-inspired concepts into a full-blown collection that flew off the shelves during the holidays. This isn't just a platform;it's rocket fuel for designers' dreams.\"", info: { label: "Mia's Breakthrough", value: ["- Design completed in just 7 days", "-$50,000 revenue in 2 weeks during holiday season"] }, image: { link: "./home/success_stories_01.jpg" } },
  { title: "24-Hour $75K Frenzy", nickName: "- Chloe, Lifestyle Influencer with 500K followers", desc: "\"Dream Brand Studio is the secret sauce for turning followers into dollars. Their AI designs and market testing nailed my audience's taste, leading to mind-blowing sales. This isn't just a platform;it's an influence amplifier on steroids.\"", info: { label: "Chloe's Influence Triumph", value: ["- Sold 2,000 pieces on Instagram in 24 hours", "- Raked in over $75,000 in sales"] }, image: { link: "./home/success_stories_04.jpg" } },
  { title: "Old Brand's 40% Sales Surge", nickName: "- Robert Johnson, CEO of Johnson Jewels", desc: "\"Dream Brand Studio breathed new life into our century-old brand.Their trend analysis and AI tools helped us create a collection that resonated with younger buyers. We saw a 40% jump in online sales and became a hit with millennials. It's not just a platform; it's a bridge between tradition and innovation.\"", info: { label: "Johnson Jewels' Rejuvenation", value: ["- Launched trendy capsule collection", "- 40% increase in online sales within 2 months"] }, image: { link: "./home/success_stories_05.jpg" } },
];

// Success Stories (Swiper with Cards effect, matching original)
const successSwiperWrapper = document.getElementById('successSwiperWrapper');
successStoriesList.forEach((s, idx) => {
  const slide = document.createElement('div');
  slide.className = 'swiper-slide slider';
  const infos = s.info.value.map((v) => `<div>${v}</div>`).join('');
  slide.innerHTML = `
    <div class="title">${s.title}</div>
    <div class="content">
      <div class="image">
        <img src="${s.image.link}" alt="${s.title}" />
      </div>
      <div style="padding-left:20px; flex:1; display:flex; flex-direction:column; justify-content:space-between;">
        <div>
          <div class="info"><div>${s.info.label}</div>${infos}</div>
          <div class="desc">${s.desc}</div>
        </div>
        <div class="nickName">${s.nickName}</div>
      </div>
    </div>
  `;
  successSwiperWrapper.appendChild(slide);
});

// Initialize Swiper
const successSwiper = new Swiper('#successSwiper', {
  effect: 'cards',
  grabCursor: true,
  autoplay: { delay: 6000 },
  initialSlide: 2,
  navigation: { nextEl: '.swiper-button-prev', prevEl: '.swiper-button-next' },
});

// About Us data
const aboutUsList = [
  { icon: "./home/about_us-1@2x.jpeg", title: "Our Brand's Origin", text: "The Birth of a Jewelry Revolution", desc: "Dreambrand.studio emerged with a bold vision to disrupt the jewelry industry. Founded by forward-thinkers at universal gravitation (Beijing Jiahui Times Technology Co., Ltd.), we set out to bridge the gap between influencers and their dreams of owning a successful jewelry brand. Our journey began with a deep understanding of the power influencers hold and the untapped potential in the jewelry market." },
  { icon: "./home/about_us-2@2x.jpeg", title: "Our Mission Statement", text: "Empowering Influencers, Enriching Lives", desc: "We are dedicated to empowering influencers by providing them with the means to create and market their own unique jewelry lines. Through our integrated services, including AI design, supply chain optimization, and marketing expertise, we enable influencers to share their personal style and vision with the world. Our mission is to help them build a sustainable business that not only brings beauty but also financial independence." },
  { icon: "./home/about_us-3@2x.jpeg", title: "Our Core Values", text: "The Minds Behind the Magic", desc: "At the heart of our operations are the values of innovation, quality, and collaboration. We constantly strive to innovate in every aspect, from our AI-driven design process to our marketing strategies. Quality is non-negotiable, ensuring that each piece of jewelry meets the highest standards. And we believe in the power of collaboration, working closely with influencers and partners to achieve shared success." },
];

const aboutRoot = document.getElementById("aboutUsCards");
aboutUsList.forEach((a) => {
  const item = document.createElement("div");
  item.className = "itemBox";
  item.innerHTML = `
    
    <div class="txt">
      <h2>${a.title}</h2>
      <div class="desc">${a.desc}</div>
    </div>
  `;
  aboutRoot.appendChild(item);
});

// Scroll Down Hint visibility logic
const scrollContainer = document.querySelector('.snap-container');
const scrollHint = document.getElementById('scrollHint');

function updateScrollHint() {
  if (!scrollContainer || !scrollHint) return;
  const canScroll = scrollContainer.scrollHeight > scrollContainer.clientHeight + 2;
  if (!canScroll) {
    scrollHint.classList.remove('show');
    return;
  }
  const atBottom = scrollContainer.scrollTop + scrollContainer.clientHeight >= scrollContainer.scrollHeight - 2;
  scrollHint.classList.toggle('show', !atBottom);
}

updateScrollHint();
window.addEventListener('resize', updateScrollHint);
if (scrollContainer) scrollContainer.addEventListener('scroll', updateScrollHint);

// Scroll to next screen when clicking the hint
if (scrollHint) {
  scrollHint.addEventListener('click', () => {
    if (!scrollContainer) return;
    const screens = Array.from(document.querySelectorAll('.screen'));
    const containerTop = scrollContainer.getBoundingClientRect().top;
    const offsets = screens.map(s => s.getBoundingClientRect().top - containerTop + scrollContainer.scrollTop);
    // 找到当前所在屏索引（最接近且不超过当前滚动位置）
    let currentIdx = 0;
    for (let i = 0; i < offsets.length; i++) {
      if (offsets[i] <= scrollContainer.scrollTop + 2) currentIdx = i;
      else break;
    }
    const nextIdx = Math.min(currentIdx + 1, offsets.length - 1);
    const targetTop = offsets[nextIdx];
    scrollContainer.scrollTo({ top: targetTop, behavior: 'smooth' });
  });
}

// Ring Category: lazy init + every-enter reveal with 5s delay
(function () {
  const ringSection = document.getElementById('ringCategory');
  const ringGrid = document.getElementById('ringGrid');
  const productImg = document.getElementById('ringProductImg');
  const prevBtn = document.getElementById('catPrev');
  const nextBtn = document.getElementById('catNext');
  if (!ringSection || !ringGrid) return;

  const REVEAL_DELAY_MS = 500; // 进入视口后延时
  let placeholdersBuilt = false;
  let revealTimer = null;
  let inView = false;
  const CATEGORIES = ['ring', 'necklace', 'glasses', 'bag'];
  let currentCategory = 'ring';
  const PRODUCT_MAP = {
    ring: './home/product-1.jpg',
    necklace: './home/product-2.jpg',
    glasses: './home/product-4.jpg',
    bag: './home/product-3.jpg',
  };

  async function buildPlaceholders() {
    try {
      ringGrid.setAttribute('aria-busy', 'true');
      const res = await fetch('./home/ring/images.json');
      const names = await res.json();
      const fragment = document.createDocumentFragment();
      names.forEach((name, i) => {
        const tile = document.createElement('div');
        tile.className = 'tile';
        const img = document.createElement('img');
        img.dataset.src = './home/ring/' + name; // 延迟加载
        img.alt = 'ring-' + i;
        img.style.transitionDelay = (120 * (i % 25)) + 'ms';
        tile.appendChild(img);
        fragment.appendChild(tile);
      });
      ringGrid.appendChild(fragment);
      placeholdersBuilt = true;
    } catch (err) {
      console.error('加载图片列表失败:', err);
      ringGrid.innerHTML = '<div style="color:#f88">图片列表加载失败</div>';
    }
  }

  // 通过目录中的 images.json 清单读取图片文件名（不再解析目录 HTML）
  async function loadImageNames(cat) {
    const base = `./home/${cat}/`;
    const manifestUrl = base + 'images.json';
    const IMG_EXT = /\.(png|jpe?g|webp|gif|svg)$/i;

    try {
      const res = await fetch(manifestUrl, { cache: 'no-cache' });
      if (!res.ok) throw new Error('images.json HTTP ' + res.status);
      const data = await res.json();
      let names = [];
      if (Array.isArray(data)) {
        names = data;
      } else if (Array.isArray(data.names)) {
        names = data.names;
      } else if (Array.isArray(data.images)) {
        names = data.images;
      } else if (Array.isArray(data.files)) {
        names = data.files;
      } else {
        throw new Error('images.json 格式不支持');
      }
      names = names.filter(n => IMG_EXT.test(n));
      if (!names.length) throw new Error('images.json 中没有图片文件');
      return { base, names };
    } catch (e) {
      console.error('读取 images.json 失败:', e);
      return null;
    }
  }

  // Build placeholders for a given category
  async function buildPlaceholdersForCategory(cat) {
    try {
      ringGrid.setAttribute('aria-busy', 'true');
      ringGrid.innerHTML = '';
      const result = await loadImageNames(cat);
      if (!result) throw new Error('未能加载图片列表: ' + cat);
      const { base, names } = result;
      const fragment = document.createDocumentFragment();
      names.forEach((name, i) => {
        const tile = document.createElement('div');
        tile.className = 'tile';
        const img = document.createElement('img');
        img.dataset.src = base + name;
        img.alt = `${cat}-${i}`;
        img.style.transitionDelay = (120 * (i % 25)) + 'ms';
        tile.appendChild(img);
        fragment.appendChild(tile);
      });
      ringGrid.appendChild(fragment);
      placeholdersBuilt = true;
    } catch (err) {
      console.error('加载图片列表失败:', err);
      ringGrid.innerHTML = '<div style="color:#f88">图片列表加载失败</div>';
    }
  }

  function ensureImagesLoaded() {
    const images = ringGrid.querySelectorAll('img');
    images.forEach((img) => {
      if (!img.src) {
        img.src = img.dataset.src;
        img.onload = () => {
          const parent = img.parentElement;
          if (parent) parent.classList.add('loaded'); // 隐藏骨架
        };
      }
    });
    ringGrid.setAttribute('aria-busy', 'false');
  }

  function setRevealState(show) {
    const tiles = ringGrid.querySelectorAll('.tile');
    if (!tiles.length) return;
    if (!show) {
      tiles.forEach(t => t.classList.remove('revealed'));
      return;
    }
    // 先清除，再强制回流后添加以重启过渡
    tiles.forEach(t => t.classList.remove('revealed'));
    void ringGrid.offsetHeight; // 强制回流
    tiles.forEach(t => t.classList.add('revealed'));
  }

  // 连续随机“慢慢放大并浮到最上层”的循环动画（一次一张）
  let pulseController = null;
  function startPulseCycle(controller) {
    const run = () => {
      if (!controller || controller.aborted) return;
      const tiles = ringGrid.querySelectorAll('.tile');
      if (!tiles.length) { setTimeout(run, 1000); return; }
      const idx = Math.floor(Math.random() * tiles.length);
      const tile = tiles[idx];
      const img = tile.querySelector('img');
      if (!img || !img.complete) { setTimeout(run, 600); return; }
      // 顶排向下浮动，其它保持向上
      const arr = Array.from(tiles);
      const minTop = Math.min(...arr.map(t => t.offsetTop));
      const cls = (tile.offsetTop <= minTop + 1) ? 'cycle-down' : 'cycle';
      tile.classList.add(cls);
      const onEnd = (e) => {
        if (e.target !== tile) return; // 只响应 tile 的强调动画结束
        tile.classList.remove(cls);
        tile.removeEventListener('animationend', onEnd);
        setTimeout(run, 650); // 间隔后切换下一张（更快）
      };
      tile.addEventListener('animationend', onEnd);
    };
    run();
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      inView = entry.isIntersecting;
      if (entry.isIntersecting) {
        (async () => {
          if (!placeholdersBuilt) await buildPlaceholdersForCategory(currentCategory);
          ensureImagesLoaded();
          if (revealTimer) clearTimeout(revealTimer);
          revealTimer = setTimeout(() => setRevealState(true), REVEAL_DELAY_MS);
          // 进入视口后启动随机脉冲动画
          if (!pulseController) { pulseController = { aborted: false }; startPulseCycle(pulseController); }
        })();
      } else {
        if (revealTimer) { clearTimeout(revealTimer); revealTimer = null; }
        setRevealState(false); // 离开视口时重置，保证下次进入再显现
        if (pulseController) { pulseController.aborted = true; pulseController = null; }
      }
    });
  }, { threshold: 0.6 });

  observer.observe(ringSection);

  // Switch category via arrows
  async function switchCategory(cat) {
    if (cat === currentCategory) return;
    currentCategory = cat;
    if (revealTimer) { clearTimeout(revealTimer); revealTimer = null; }
    setRevealState(false);
    placeholdersBuilt = false;
    await buildPlaceholdersForCategory(cat);
    ensureImagesLoaded();
    if (productImg && PRODUCT_MAP[cat]) {
      productImg.src = PRODUCT_MAP[cat];
    }
    if (inView) {
      revealTimer = setTimeout(() => setRevealState(true), REVEAL_DELAY_MS);
      // 切换分类后重启随机脉冲动画
      if (pulseController) { pulseController.aborted = true; pulseController = null; }
      pulseController = { aborted: false };
      startPulseCycle(pulseController);
    }
  }

  function onPrev() {
    const idx = CATEGORIES.indexOf(currentCategory);
    const nextIdx = (idx - 1 + CATEGORIES.length) % CATEGORIES.length;
    switchCategory(CATEGORIES[nextIdx]);
  }
  function onNext() {
    const idx = CATEGORIES.indexOf(currentCategory);
    const nextIdx = (idx + 1) % CATEGORIES.length;
    switchCategory(CATEGORIES[nextIdx]);
  }
  if (prevBtn) prevBtn.addEventListener('click', onPrev);
  if (nextBtn) nextBtn.addEventListener('click', onNext);
})();

// Ring Category: align left gallery height with right product card
(function () {
  const productImg = document.getElementById('ringProductImg');
  const gallery = document.querySelector('.ring-category .gallery');
  function align() {
    const productCard = document.querySelector('.ring-category .product-card');
    if (!gallery || !productCard) return;
    const h = productCard.clientHeight;
    gallery.style.height = h + 'px';
  }
  if (productImg && productImg.complete) { align(); }
  if (productImg) productImg.addEventListener('load', align);
  window.addEventListener('resize', align);
})();

// Flow section: arrow-based image switching (flow1..flow4) + stage highlight + auto-play
(function () {
  const img = document.getElementById('flowImg');
  const prev = document.getElementById('flowPrev');
  const next = document.getElementById('flowNext');
  const flowLine = document.getElementById('flowLine');
  const stageItems = flowLine ? flowLine.querySelectorAll('.stage-item') : null;
  const flowSection = document.getElementById('flow');
  if (!img) return;
  const slides = ['./home/flow1.gif', './home/flow2.gif', './home/flow3.gif', './home/flow4.gif'];
  let idx = slides.indexOf(img.getAttribute('src'));
  if (idx < 0) idx = 0;

  let autoPlayTimer = null;
  let isInView = false;
  const AUTO_PLAY_DELAY = 5000; // 每张图片显示5秒后自动切换

  function updateStageHighlight(index) {
    if (!stageItems) return;
    stageItems.forEach((el, i) => {
      el.classList.toggle('primary', i === index);
    });
  }

  function setImage(i) {
    idx = (i + slides.length) % slides.length;
    img.src = slides[idx];
    updateStageHighlight(idx);
    resetAutoPlay();
  }

  function onPrev() { setImage(idx - 1); }
  function onNext() { setImage(idx + 1); }

  function startAutoPlay() {
    if (autoPlayTimer) clearTimeout(autoPlayTimer);
    if (!isInView) return;
    autoPlayTimer = setTimeout(() => {
      setImage(idx + 1);
    }, AUTO_PLAY_DELAY);
  }

  function resetAutoPlay() {
    if (autoPlayTimer) clearTimeout(autoPlayTimer);
    if (isInView) startAutoPlay();
  }

  function stopAutoPlay() {
    if (autoPlayTimer) {
      clearTimeout(autoPlayTimer);
      autoPlayTimer = null;
    }
  }

  // 使用IntersectionObserver检测section是否在视口内
  if (flowSection) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        isInView = entry.isIntersecting;
        if (entry.isIntersecting) {
          startAutoPlay();
        } else {
          stopAutoPlay();
        }
      });
    }, { threshold: 0.3 });
    observer.observe(flowSection);
  }

  if (prev) prev.addEventListener('click', onPrev);
  if (next) next.addEventListener('click', onNext);

  // initialize highlight based on initial image
  updateStageHighlight(idx);
})();