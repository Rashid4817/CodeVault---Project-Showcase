// Projects Data - Add your projects here
const projects = [
  {
    id: 1,
    title: "BrightSmile Dental",
    description:
      "Professional dental clinic website with modern UI, showcasing dental services and care",
    url: "https://brightsmile-dentl.netlify.app/",
    image:
      "https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?w=800&q=80",
    tags: [
      "HTML",
      "CSS",
      "JavaScript",
      "Responsive Design",
      "Front-End Development",
      "Portfolio Project",
      "Animation",
      "Next js",
      "Tailwind CSS",
      "React",
    ],

    color: "from-blue-500 to-cyan-600",
  },
  {
    id: 2,
    title: "Brew Haven Coffee Shop",
    description:
      "Artisan coffee shop website featuring premium coffee blends and cozy ambiance",
    url: "https://brew-haven-artisan-coffee-shop.netlify.app/",
    image:
      "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=800&q=80",
    tags: [
      "HTML5",
      "CSS3",
      "JavaScript",
      "Responsive Design",
      "UI/UX",
      "Web Accessibility",
      "SEO",
      "GitHub Pages",
      "Performance Optimization",
      "Cross-Browser Compatibility",
    ],

    color: "from-amber-600 to-orange-600",
  },
  {
    id: 3,
    title: "Glamour Haven Salon",
    description:
      "Luxury beauty salon website with elegant design and comprehensive beauty services",
    url: "https://glamour-haven-luxury-beauty-salon-s.netlify.app/",
    image:
      "https://images.unsplash.com/photo-1560066984-138dadb4c035?w=800&q=80",
    tags: [
      "React",
      "Next.js",
      "Tailwind CSS",
      "Vite",
      "TypeScript",
      "Redux",
      "Bootstrap",
      "Framer Motion",
      "Styled Components",
      "Material UI",
    ],

    color: "from-pink-500 to-rose-600",
  },
  {
    id: 4,
    title: "PowerFit Gym",
    description:
      "Dynamic fitness center website promoting health, strength training and wellness programs",
    url: "https://powerfit-gym-mi.netlify.app/",
    image:
      "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=800&q=80",
    tags: [
      "Coffee Shop",
      "E-commerce",
      "Landing Page",
      "Product Showcase",
      "Business Website",
      "Customer Experience",
      "Local Business",
      "Menu Design",
      "Online Ordering",
      "Marketing Website",
    ],

    color: "from-red-600 to-orange-600",
  },
  {
    id: 5,
    title: "Sprout Co.",
    description:
      "Modern plant shop website featuring a variety of indoor plants and gardening supplies",
    url: "https://sprout-co.netlify.app/",
    image:
      "https://images.unsplash.com/photo-1466781783364-36c955e42a7f?w=800&q=80",
    tags: [
      "Portfolio Project",
      "Personal Website",
      "Interactive Design",
      "Modern UI",
      "Single Page Application",
      "Web Animations",
      "Clean Code",
      "Frontend Showcase",
      "Project Deployment",
      "Git Workflow",
    ],
    color: "from-green-500 to-emerald-600",
  },
];

// Gallery Images Data - Multiple images for each of the 5 projects
const galleryImages = [
  // BrightSmile Dental - 4 images
  {
    id: 1,
    title: "BrightSmile Dental Clinic",
    src: "https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?w=800&q=80",
    alt: "Dental clinic website preview",
    category: "dental"
  },
  {
    id: 2,
    title: "Dental Care Services",
    src: "https://images.unsplash.com/photo-1606811971618-4486d14f3f99?w=800&q=80",
    alt: "Dental services preview",
    category: "dental"
  },
  {
    id: 3,
    title: "Modern Dental Practice",
    src: "https://images.unsplash.com/photo-1629909613654-28e377c37b09?w=800&q=80",
    alt: "Modern dental practice",
    category: "dental"
  },
  {
    id: 4,
    title: "Professional Dentistry",
    src: "https://images.unsplash.com/photo-1598256989800-fe5f95da9787?w=800&q=80",
    alt: "Professional dentistry services",
    category: "dental"
  },

  // Brew Haven Coffee - 5 images
  {
    id: 5,
    title: "Brew Haven Coffee Shop",
    src: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=800&q=80",
    alt: "Coffee shop website preview",
    category: "coffee"
  },
  {
    id: 6,
    title: "Artisan Coffee Brewing",
    src: "https://images.unsplash.com/photo-1447933601403-0c6688de566e?w=800&q=80",
    alt: "Coffee brewing preview",
    category: "coffee"
  },
  {
    id: 7,
    title: "Specialty Coffee Drinks",
    src: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=800&q=80",
    alt: "Specialty coffee drinks",
    category: "coffee"
  },
  {
    id: 8,
    title: "Coffee Shop Ambiance",
    src: "https://images.unsplash.com/photo-1453614512568-c4024d13c247?w=800&q=80",
    alt: "Coffee shop interior",
    category: "coffee"
  },
  {
    id: 9,
    title: "Fresh Coffee Beans",
    src: "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?w=800&q=80",
    alt: "Fresh roasted coffee beans",
    category: "coffee"
  },

  // Glamour Haven Salon - 5 images
  {
    id: 10,
    title: "Glamour Haven Beauty Salon",
    src: "https://images.unsplash.com/photo-1560066984-138dadb4c035?w=800&q=80",
    alt: "Beauty salon website preview",
    category: "salon"
  },
  {
    id: 11,
    title: "Professional Hair Styling",
    src: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=800&q=80",
    alt: "Hair styling services",
    category: "salon"
  },
  {
    id: 12,
    title: "Luxury Spa Services",
    src: "https://images.unsplash.com/photo-1519415387722-a1c3bbef716c?w=800&q=80",
    alt: "Luxury spa treatments",
    category: "salon"
  },
  {
    id: 13,
    title: "Beauty Treatment Room",
    src: "https://images.unsplash.com/photo-1516975080664-ed2fc6a32937?w=800&q=80",
    alt: "Beauty treatment room",
    category: "salon"
  },
  {
    id: 14,
    title: "Makeup & Beauty Services",
    src: "https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?w=800&q=80",
    alt: "Makeup and beauty services",
    category: "salon"
  },

  // PowerFit Gym - 5 images
  {
    id: 15,
    title: "PowerFit Gym Facility",
    src: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=800&q=80",
    alt: "Fitness gym website preview",
    category: "gym"
  },
  {
    id: 16,
    title: "Strength Training Area",
    src: "https://images.unsplash.com/photo-1571902943202-507ec2618e8f?w=800&q=80",
    alt: "Strength training equipment",
    category: "gym"
  },
  {
    id: 17,
    title: "Modern Gym Equipment",
    src: "https://images.unsplash.com/photo-1540497077202-7c8a3999166f?w=800&q=80",
    alt: "Modern gym equipment",
    category: "gym"
  },
  {
    id: 18,
    title: "Personal Training Sessions",
    src: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=800&q=80",
    alt: "Personal training",
    category: "gym"
  },
  {
    id: 19,
    title: "Fitness Workout Zone",
    src: "https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?w=800&q=80",
    alt: "Fitness workout zone",
    category: "gym"
  },

  // Sprout Co. Plant Shop - 6 images
  {
    id: 20,
    title: "Sprout Co. Plant Shop",
    src: "https://images.unsplash.com/photo-1466781783364-36c955e42a7f?w=800&q=80",
    alt: "Plant shop website preview",
    category: "plants"
  },
  {
    id: 21,
    title: "Indoor Plant Collection",
    src: "https://images.unsplash.com/photo-1459156212016-c812468e2115?w=800&q=80",
    alt: "Indoor plants preview",
    category: "plants"
  },
  {
    id: 22,
    title: "Tropical Plant Varieties",
    src: "https://images.unsplash.com/photo-1508502726440-477c94bc369e?w=800&q=80",
    alt: "Tropical plants",
    category: "plants"
  },
  {
    id: 23,
    title: "Plant Care & Gardening",
    src: "https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?w=800&q=80",
    alt: "Plant care and gardening",
    category: "plants"
  },
  {
    id: 24,
    title: "Succulent Collection",
    src: "https://images.unsplash.com/photo-1509937528035-ad76254b0356?w=800&q=80",
    alt: "Succulent plants collection",
    category: "plants"
  },
  {
    id: 25,
    title: "Green Plant Decor",
    src: "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=800&q=80",
    alt: "Green plant home decor",
    category: "plants"
  }
];

// --- NEW FEATURED PROJECT DATA (FIXED) ---
const featuredProjectImages = [
  {
    id: 101,
    title: "Featured Project Showcase - View 1",
    // FIX: Changed from "1.jpg" to "/1.jpg" to resolve path issues in local development.
    src: "/1.jpg", 
    alt: "Featured project image 1",
    category: "featured"
  },
  {
    id: 102,
    title: "Featured Project Showcase - View 2",
    // FIX: Changed from "2.jpg" to "/2.jpg"
    src: "/2.jpg", 
    alt: "Featured project image 2",
    category: "featured"
  },
  {
    id: 103,
    title: "Featured Project Showcase - View 3",
    // FIX: Changed from "3.jpg" to "/3.jpg"
    src: "/3.jpg", 
    alt: "Featured project image 3",
    category: "featured"
  },
  {
    id: 104,
    title: "Featured Project Showcase - View 4",
    // FIX: Changed from "4.jpg" to "/4.jpg"
    src: "/4.jpg", 
    alt: "Featured project image 4",
    category: "featured"
  },
];
// ---------------------------------

// Group images by project category
const galleryByProject = {
  // Add the new featured project first
  featured: featuredProjectImages,
  dental: galleryImages.filter(img => img.category === 'dental').slice(0, 4),
  coffee: galleryImages.filter(img => img.category === 'coffee').slice(0, 5),
  salon: galleryImages.filter(img => img.category === 'salon').slice(0, 5),
  gym: galleryImages.filter(img => img.category === 'gym').slice(0, 4)
};

// Slider states for each project
const sliderStates = {
  featured: 0, // Add state for new featured slider
  dental: 0,
  coffee: 0,
  salon: 0,
  gym: 0
};

// Render Projects
function renderProjects() {
  const container = document.getElementById("projects-container");

  projects.forEach((project, index) => {
    const projectCard = document.createElement("a");
    projectCard.href = project.url;
    projectCard.target = "_blank";
    projectCard.rel = "noopener noreferrer";
    projectCard.className =
      "project-card bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl cursor-pointer fade-in block";
    projectCard.style.animationDelay = `${index * 0.1}s`;

    projectCard.innerHTML = `
              <div class="relative h-56 overflow-hidden">
                  <img
                      src="${project.image}"
                      alt="${project.title}"
                      class="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
                      loading="lazy"
                  />
                  <div class="absolute inset-0 bg-gradient-to-br ${
          project.color
        } opacity-30"></div>
                  <div class="absolute top-4 right-4 bg-white/90 backdrop-blur-sm rounded-full p-2 shadow-lg">
                      <svg class="w-5 h-5 text-gray-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"></path>
                      </svg>
                  </div>
              </div>
              <div class="p-6">
                  <h4 class="text-xl font-bold text-gray-900 mb-2">${
          project.title
        }</h4>
                  <p class="text-gray-600 text-sm mb-4 line-clamp-2">${
          project.description
        }</p>
                  <div class="flex flex-wrap project-tags-container mb-4">
                      ${project.tags
          // UI FIX: Limit the number of tags rendered for visual space
          .slice(0, 8) 
          .map(
              (tag) => `
                          <span class="px-3 py-1 bg-gradient-to-r ${project.color} text-white text-xs rounded-full font-medium whitespace-nowrap">${tag}</span>
                      `
          )
          .join("")}
                  </div>
                  <div class="flex items-center text-purple-600 font-semibold text-sm group">
                      <span>Visit Project</span>
                      <svg class="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14 5l7 7m0 0l-7 7m7-7H3"></path>
                      </svg>
                  </div>
              </div>
          `;

    container.appendChild(projectCard);
  });
}

// Render Gallery with individual sliders for each project
function renderGallery() {
  const container = document.getElementById("gallery-container");
  container.innerHTML = '';

  // Project titles
  const projectTitles = {
    featured: 'Graphic design', // Title for the new slider
    dental: 'BrightSmile Dental Clinic',
    coffee: 'Brew Haven Coffee Shop',
    salon: 'Glamour Haven Beauty Salon',
    gym: 'PowerFit Gym Center'
  };

  // Create a slider for each project
  Object.keys(galleryByProject).forEach((projectKey, index) => {
    const images = galleryByProject[projectKey];
    if (images.length === 0) return;

    // Slider container
    const sliderSection = document.createElement("div");
    sliderSection.className = "mb-16 fade-in";
    // Increase delay slightly for the first item (featured)
    const delay = projectKey === 'featured' ? '0s' : `${index * 0.2}s`;
    sliderSection.style.animationDelay = delay;

    // Project title
    const titleDiv = document.createElement("div");
    titleDiv.className = "mb-6";
    // Adjust gradient for the new featured section title
    const titleGradient = projectKey === 'featured' ? 'from-red-500 to-amber-500' : 'from-purple-600 to-blue-500';
    titleDiv.innerHTML = `
      <h4 class="text-2xl font-bold text-gray-900 mb-2">${projectTitles[projectKey]}</h4>
      <div class="w-20 h-1 bg-gradient-to-r ${titleGradient} rounded-full"></div>
    `;
    sliderSection.appendChild(titleDiv);

    // Slider wrapper
    const sliderWrapper = document.createElement("div");
    sliderWrapper.className = "relative bg-white rounded-2xl shadow-xl overflow-hidden";

    // Image container with loading state
    const imageContainer = document.createElement("div");
    imageContainer.className = "relative w-full h-96 sm:h-[500px] lg:h-[600px]";
    imageContainer.id = `slider-${projectKey}`;

    // Loading spinner
    const loadingSpinner = document.createElement("div");
    loadingSpinner.className = "absolute inset-0 flex items-center justify-center bg-gray-100";
    loadingSpinner.innerHTML = `
      <div class="animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-purple-600"></div>
    `;
    imageContainer.appendChild(loadingSpinner);

    // Main image
    const mainImage = document.createElement("img");
    mainImage.src = images[0].src;
    mainImage.alt = images[0].alt;
    // UI FIX: Added 'transition-opacity' for smoother fades on rapid changes
    mainImage.className = "w-full h-full object-cover opacity-0 transition-opacity duration-500"; 
    mainImage.onload = function() {
      loadingSpinner.classList.add('hidden');
      mainImage.classList.remove('opacity-0');
      // UI FIX: Ensure class is added after load to enable transition
      mainImage.classList.add('transition-opacity');
    };
    imageContainer.appendChild(mainImage);

    // Image info overlay
    const imageInfo = document.createElement("div");
    imageInfo.className = "absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-6";
    imageInfo.innerHTML = `
      <h5 class="text-white font-bold text-xl mb-2">${images[0].title}</h5>
      <div class="flex items-center justify-between">
        <span class="inline-block px-4 py-2 bg-white/20 backdrop-blur-sm rounded-lg text-white text-sm font-medium capitalize">${images[0].category}</span>
        <span class="text-white text-sm" id="counter-${projectKey}">1 / ${images.length}</span>
      </div>
    `;
    imageContainer.appendChild(imageInfo);

    sliderWrapper.appendChild(imageContainer);

    // Navigation buttons
    const prevBtn = document.createElement("button");
    prevBtn.className = "absolute left-4 top-1/2 -translate-y-1/2 z-20 bg-white/90 backdrop-blur-sm rounded-full p-3 shadow-xl hover:bg-purple-600 hover:text-white transition-all duration-300 hover:scale-110";
    prevBtn.innerHTML = `
      <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="3" d="M15 19l-7-7 7-7"></path>
      </svg>
    `;
    prevBtn.onclick = () => changeSlide(projectKey, -1);

    const nextBtn = document.createElement("button");
    nextBtn.className = "absolute right-4 top-1/2 -translate-y-1/2 z-20 bg-white/90 backdrop-blur-sm rounded-full p-3 shadow-xl hover:bg-purple-600 hover:text-white transition-all duration-300 hover:scale-110";
    nextBtn.innerHTML = `
      <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="3" d="M9 5l7 7-7 7"></path>
      </svg>
    `;
    nextBtn.onclick = () => changeSlide(projectKey, 1);

    sliderWrapper.appendChild(prevBtn);
    sliderWrapper.appendChild(nextBtn);

    // Dots indicator
    const dotsContainer = document.createElement("div");
    dotsContainer.className = "absolute bottom-4 left-1/2 -translate-x-1/2 z-20 flex gap-2";
    dotsContainer.id = `dots-${projectKey}`;

    images.forEach((_, idx) => {
      const dot = document.createElement("button");
      dot.className = `transition-all duration-300 rounded-full ${idx === 0 ? 'bg-white w-8 h-2' : 'bg-white/50 w-2 h-2'}`;
      dot.onclick = () => goToSlide(projectKey, idx);
      dotsContainer.appendChild(dot);
    });

    sliderWrapper.appendChild(dotsContainer);

    sliderSection.appendChild(sliderWrapper);
    container.appendChild(sliderSection);
  });
}

function changeSlide(projectKey, direction) {
  const images = galleryByProject[projectKey];
  const currentIndex = sliderStates[projectKey];

  // Calculate new index
  let newIndex = currentIndex + direction;
  if (newIndex < 0) newIndex = images.length - 1;
  if (newIndex >= images.length) newIndex = 0;

  sliderStates[projectKey] = newIndex;
  updateSliderImage(projectKey);
}

function goToSlide(projectKey, index) {
  sliderStates[projectKey] = index;
  updateSliderImage(projectKey);
}

function updateSliderImage(projectKey) {
  const images = galleryByProject[projectKey];
  const currentIndex = sliderStates[projectKey];
  const currentImage = images[currentIndex];

  // Get elements
  const container = document.getElementById(`slider-${projectKey}`);
  const img = container.querySelector('img');
  const infoDiv = container.querySelector('.absolute.bottom-0');
  const counter = document.getElementById(`counter-${projectKey}`);
  const dotsContainer = document.getElementById(`dots-${projectKey}`);

  // Show loading spinner
  const loadingSpinner = container.querySelector('.animate-spin')?.parentElement;
  if (loadingSpinner) {
    loadingSpinner.classList.remove('hidden');
  }

  // Fade out current image
  img.classList.add('opacity-0');

  // Change image after fade
  setTimeout(() => {
    img.src = currentImage.src;
    img.alt = currentImage.alt;
    img.onload = function() {
      if (loadingSpinner) {
        loadingSpinner.classList.add('hidden');
      }
      img.classList.remove('opacity-0');
    };

    // Update info
    infoDiv.innerHTML = `
      <h5 class="text-white font-bold text-xl mb-2">${currentImage.title}</h5>
      <div class="flex items-center justify-between">
        <span class="inline-block px-4 py-2 bg-white/20 backdrop-blur-sm rounded-lg text-white text-sm font-medium capitalize">${currentImage.category}</span>
        <span class="text-white text-sm" id="counter-${projectKey}">${currentIndex + 1} / ${images.length}</span>
      </div>
    `;

    // Update dots
    const dots = dotsContainer.querySelectorAll('button');
    dots.forEach((dot, idx) => {
      if (idx === currentIndex) {
        dot.className = 'bg-white w-8 h-2 rounded-full transition-all duration-300';
      } else {
        dot.className = 'bg-white/50 w-2 h-2 rounded-full transition-all duration-300';
      }
    });
  }, 300);
}

// Initialize on DOM load
document.addEventListener("DOMContentLoaded", () => {
  renderProjects();
  renderGallery();
});