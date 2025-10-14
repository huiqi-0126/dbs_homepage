// Content data extracted from Next code constants
const dreamBrandList = [
  {
    link: "./home/brand-1@2x.png",
    title: "AI - Driven Design",
    text: "Our advanced AI system swiftly transforms your ideas into distinctive jewelry designs by seamlessly blending current trends, your unique style, and your audience's preferences. Through an intuitive interface, you can effortlessly input your concepts and collaborate with us to bring your vision to life with remarkable speed. Streamlined, efficient, and precisely tailored to your creative vision!",
  },
  {
    link: "./home/brand-2@2x.png",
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
  { link: "./home/jewelry-1@2x.png", text: "Grace Your Wrists with Allure", title: "Bracelets" },
  { link: "./home/jewelry-2@2x.png", text: "Embellish Your Fingers with Style", title: "Rings" },
  { link: "./home/jewelry-3@2x.png", text: "Frame Your Face with Beauty", title: "Earrings" },
  { link: "./home/jewelry-4@2x.png", text: "Adorn Your Neckline with Elegance", title: "Necklaces -" },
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

// Render Jewelry (map to original structure/classes)
const jewelryRoot = document.getElementById("jewelryCards");
jewelryList.forEach((item) => {
  const box = document.createElement("div");
  box.className = "imageBox";
  box.innerHTML = `
    <div class="imageItem">
      <img class="imageWrap" src="${item.link}" alt="${item.title}" />
    </div>
    <div class="txt">
      <h2>${item.title}</h2>
      <p>${item.text}</p>
      <div class="btn">Discover</div>
    </div>
  `;
  jewelryRoot.appendChild(box);
});

// Top Banner video interactions: sound toggle and text fade when ready
const bannerVideo = document.getElementById('bannerVideo');
const bannerText = document.getElementById('bannerText');
const soundBtn = document.getElementById('soundBtn');
const soundIcon = document.getElementById('soundIcon');

if (bannerVideo) {
  const readyCheck = setInterval(() => {
    if (bannerVideo.readyState === 4) {
      clearInterval(readyCheck);
      setTimeout(() => {
        if (bannerText) bannerText.style.opacity = '0';
      }, 6000);
    }
  }, 1000);
}

if (soundBtn && bannerVideo && soundIcon) {
  soundBtn.addEventListener('click', () => {
    bannerVideo.muted = !bannerVideo.muted;
    soundIcon.src = bannerVideo.muted ? './home/sound-disabled.svg' : './home/sound-opened.svg';
  });
}

// Success Stories data (from constants)
const successStoriesList = [
  { title: "Mom's $30K Side Gig", nickName: "- Amy, Full-time Mom and Jewelry Designer", desc: "\"Dream Brand Studio let me crush my entrepreneurial goals while being there for my family. Their platform made it a breeze to design,produce, and sell my personalized birthstone collection. It's not just a tool; it's a side-hustler's best friend.\"", info: { label: "Amy's Birthstone Success", value: ["- Sold 1,500 pieces in one month", "- Generated $30,000 in revenue"] }, image: { link: "./home/success_stories_03.png" } },
  { title: "Eco-Startup's $100K Boost", nickName: "- Sarah, Eco-Friendly Jewelry Brand Founder", desc: "\"Dream Brand Studio took me from jewelry newbie to startup sensation. Their sustainable options and design templates helped me create buzz-worthy pieces in no time. From concept to funding, they had my back. It's not just a tool; it's a launchpad for entrepreneurs.\"", info: { label: "Sarah's Journey", value: ["- Featured on multiple sustainability blogs in 3 months", "- Secured $100,000 in seed funding"] }, image: { link: "./home/success_stories_02.png" } },
  { title: "Nature's $50K Windfall", nickName: "- Mia, Independent Jewelry Designer", desc: "\"Dream Brand Studio didn't just bring my ideas to life; they supercharged my entire business. In 7 days flat, they turned my nature-inspired concepts into a full-blown collection that flew off the shelves during the holidays. This isn't just a platform;it's rocket fuel for designers' dreams.\"", info: { label: "Mia's Breakthrough", value: ["- Design completed in just 7 days", "-$50,000 revenue in 2 weeks during holiday season"] }, image: { link: "./home/success_stories_01.png" } },
  { title: "24-Hour $75K Frenzy", nickName: "- Chloe, Lifestyle Influencer with 500K followers", desc: "\"Dream Brand Studio is the secret sauce for turning followers into dollars. Their AI designs and market testing nailed my audience's taste, leading to mind-blowing sales. This isn't just a platform;it's an influence amplifier on steroids.\"", info: { label: "Chloe's Influence Triumph", value: ["- Sold 2,000 pieces on Instagram in 24 hours", "- Raked in over $75,000 in sales"] }, image: { link: "./home/success_stories_04.png" } },
  { title: "Old Brand's 40% Sales Surge", nickName: "- Robert Johnson, CEO of Johnson Jewels", desc: "\"Dream Brand Studio breathed new life into our century-old brand.Their trend analysis and AI tools helped us create a collection that resonated with younger buyers. We saw a 40% jump in online sales and became a hit with millennials. It's not just a platform; it's a bridge between tradition and innovation.\"", info: { label: "Johnson Jewels' Rejuvenation", value: ["- Launched trendy capsule collection", "- 40% increase in online sales within 2 months"] }, image: { link: "./home/success_stories_05.png" } },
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
        <img src="${s.image.link}" alt="${s.title}" width="300" height="300" />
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