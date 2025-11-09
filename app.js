// Blog posts data with complete Prajwal's content
const blogPosts = {
  1: {
    title: "Understanding CFD Erosion Modeling in Pipe Bends",
    category: "Research",
    date: "October 15, 2025",
    readTime: "8 min read",
    content: `
      <h1>Understanding CFD Erosion Modeling in Pipe Bends</h1>
      <div class="blog-meta">
        <span class="blog-category">Research</span>
        <span class="blog-date">October 15, 2025</span>
        <span class="read-time">5 min read</span>
      </div>
      <div class="blog-content">
        <p>Computational Fluid Dynamics (CFD) erosion modeling is a sophisticated technique for predicting material loss in fluid transport systems. When particles flow through pipe bends, they can impact walls causing erosion. This research uses ANSYS Fluent to simulate multiphase flows, tracking particle trajectories and calculating erosion rates based on impact energy and surface properties.</p>
        
        <p>In my current research at the Turbine Testing Lab, I'm focusing on sand-induced erosion in pipe bends - a critical concern in hydropower systems where sediment-laden water causes significant wear on turbine components and piping infrastructure. Understanding these mechanisms helps industries optimize piping design, predict maintenance schedules, and reduce costly system failures.</p>
        
        <h3>Key Components of CFD Erosion Modeling</h3>
        <p>The erosion prediction in CFD typically involves several key steps:</p>
        <p><strong>1. Flow Field Simulation:</strong> First, we solve the continuous phase (fluid) flow using Reynolds-Averaged Navier-Stokes (RANS) equations or Large Eddy Simulation (LES) depending on the complexity and accuracy requirements.</p>
        <p><strong>2. Particle Tracking:</strong> The Discrete Phase Model (DPM) is employed to track individual particles or particle parcels through the flow field, calculating their trajectories based on drag forces, gravity, and turbulent dispersion.</p>
        <p><strong>3. Erosion Rate Calculation:</strong> Various erosion models, such as the Finnie model or Grant-Tabakoff model, are used to calculate the erosion rate based on particle impact parameters.</p>
        
        <h3>Challenges and Considerations</h3>
        <p>One of the main challenges in erosion modeling is selecting appropriate model constants that match real-world conditions. The erosion rate is highly sensitive to particle impact angle, with maximum erosion often occurring at angles between 20-30 degrees for ductile materials.</p>
        
        <p>Additionally, the coupling between the continuous and discrete phases must be carefully handled, especially in dense particle flows where particle-particle interactions become significant.</p>
        
        <h3>Practical Applications</h3>
        <p>The insights gained from CFD erosion modeling have practical applications in:</p>
        <p>• Optimizing pipe bend geometry to minimize erosion hot spots</p>
        <p>• Selecting appropriate materials for high-erosion areas</p>
        <p>• Predicting maintenance intervals based on erosion rates</p>
        <p>• Designing particle deflectors or protective coatings</p>
        
        <p>As I continue my research in this field, I'm particularly interested in exploring advanced turbulence modeling techniques and their impact on erosion prediction accuracy. The field of CFD erosion modeling continues to evolve, offering exciting opportunities for innovation in industrial applications.</p>
      </div>
      <div class="share-buttons">
        <button class="share-btn">Share on LinkedIn</button>
        <button class="share-btn">Share on Twitter</button>
        <button class="share-btn">Copy Link</button>
      </div>
    `
  },
  4: {
    title: "ANSYS Fluent Tips for Multiphase Flow Simulation",
    category: "Tutorial",
    date: "July 10, 2025",
    readTime: "15 min read",
    content: `
      <h1>ANSYS Fluent Tips for Multiphase Flow Simulation</h1>
      <div class="blog-meta">
        <span class="blog-category category-tutorial">Tutorial</span>
        <span class="blog-date">July 10, 2025</span>
        <span class="read-time">15 min read</span>
      </div>
      <div class="blog-content">
        <p>ANSYS Fluent excels at modeling complex multiphase flows with fluid-particle interactions. This tutorial covers essential steps for setting up successful simulations based on my experience with erosion modeling research.</p>
        
        <h3>Step 1: Selecting the Appropriate Multiphase Model</h3>
        <p>First, select the appropriate multiphase model. Use Eulerian-Lagrangian (DPM - Discrete Phase Model) for particle tracking in dilute flows where particles don't significantly affect the continuous phase. For dense suspensions where particles influence fluid flow, consider Eulerian-Eulerian approaches.</p>
        
        <h3>Step 2: Define Particle Properties</h3>
        <p>Define particle properties carefully including density, diameter distribution, and restitution coefficients. For sand erosion studies, I typically use particle densities around 2650 kg/m³ and diameters ranging from 50-500 microns depending on the application.</p>
        
        <h3>Step 3: Set Inlet Boundary Conditions</h3>
        <p>Set inlet boundary conditions specifying velocity profiles and particle injection rates. Use surface injections to simulate realistic particle entry conditions. Monitor particle mass flow rates to ensure they match experimental or design conditions.</p>
        
        <h3>Step 4: Configure Solver Parameters</h3>
        <p>Configure solver parameters appropriately. Use pressure-based solver for low-speed flows, time-stepping schemes appropriate for your timescale, and residual convergence targets. For erosion studies, I recommend coupled pressure-velocity solver for better convergence.</p>
        
        <h3>Step 5: Initialize the Domain</h3>
        <p>Initialize the domain properly to avoid divergence. Start with hybrid initialization and allow the continuous phase to stabilize before injecting particles. This two-step approach significantly improves convergence rates.</p>
        
        <h3>Step 6: Monitor Relevant Quantities</h3>
        <p>Monitor relevant quantities throughout iterations including particle velocity, erosion rate, pressure drop, and residuals. Set up appropriate report definitions to track erosion on specific surfaces.</p>
        
        <h3>Common Pitfalls to Avoid</h3>
        <p>Through my research, I've identified several common mistakes: insufficient mesh refinement near walls where erosion occurs, incorrect particle restitution coefficients that affect impact behavior, under-relaxation factors too aggressive for coupled problems, and not allowing sufficient flow development time before analyzing results.</p>
        
        <p>Successful convergence requires patience and systematic parameter adjustment. Start with coarse meshes for initial testing, then refine based on results. Always validate against experimental data or analytical solutions when possible.</p>
      </div>
      <div class="share-buttons">
        <button class="share-btn">Share on LinkedIn</button>
        <button class="share-btn">Share on Twitter</button>
        <button class="share-btn">Copy Link</button>
      </div>
    `
  },
  5: {
    title: "Leading CRHT Conference: Bridging International Hydropower Research",
    category: "Experience",
    date: "June 20, 2025",
    readTime: "6 min read",
    content: `
      <h1>Leading the CRHT Conference: Bridging International Hydropower Research</h1>
      <div class="blog-meta">
        <span class="blog-category category-experience">Experience</span>
        <span class="blog-date">June 20, 2025</span>
        <span class="read-time">6 min read</span>
      </div>
      <div class="blog-content">
        <p>The CRHT-XIII conference represented unprecedented international collaboration in hydropower research. Hosting researchers from Nepal, India, Norway, Germany, South Korea, and Latvia created a genuinely global forum for sharing innovations in hydropower technologies.</p>
        
        <h3>The Challenge of International Coordination</h3>
        <p>As conference coordinator, I managed website development, logistic arrangements, technical problem-solving, and event activities. Coordinating participants from 6 countries with different time zones, travel requirements, and technical needs taught me valuable lessons in project management and cross-cultural communication.</p>
        
        <p>The diverse presentations ranged from small-scale community hydropower systems to large-scale development projects, from erosion research to turbine optimization. One striking observation: hydropower challenges transcend geographical boundaries—erosion, sedimentation, environmental impacts, and policy issues appear universally.</p>
        
        <h3>Key Takeaways from Global Collaboration</h3>
        <p>Yet local contexts create unique solutions. Norwegian dry-climate designs differ from monsoon-influenced systems in Nepal and India. South Korean advanced automation provides lessons for developing economies. German precision engineering meets Nepali innovation in community-scale hydropower.</p>
        
        <p>The technical sessions covered cutting-edge research: advanced CFD modeling of turbine cavitation, sediment management strategies, fish-friendly turbine designs, and integration of hydropower with other renewable sources. These discussions directly informed my own research on erosion modeling.</p>
        
        <h3>Personal Growth and Networking</h3>
        <p>Beyond the technical content, the conference provided incredible networking opportunities. I connected with leading researchers in erosion modeling, learned about graduate programs in renewable energy, and established collaborations for future research projects.</p>
        
        <p>Managing the conference website was particularly rewarding. Creating a platform that served researchers from multiple countries, handled abstract submissions, and provided real-time updates required both technical skills and user-centered design thinking.</p>
        
        <h3>Looking Forward</h3>
        <p>This conference crystallized my belief that international collaboration accelerates sustainable development. Future energy solutions require cross-pollination of ideas, technologies, and best practices across borders. As I continue my research career, I'm committed to fostering these international connections.</p>
        
        <p>The experience also reinforced my passion for hydropower research. Nepal's vast hydropower potential, combined with technical challenges like erosion and sedimentation, offers endless opportunities for meaningful research that directly impacts communities and contributes to sustainable energy development.</p>
      </div>
      <div class="share-buttons">
        <button class="share-btn">Share on LinkedIn</button>
        <button class="share-btn">Share on Twitter</button>
        <button class="share-btn">Copy Link</button>
      </div>
    `
  },
  2: {
    title: "Journey of GridVille: Bringing Electricity to Remote Nepal",
    category: "Project Insight",
    date: "September 20, 2025",
    readTime: "10 min read",
    content: `
      <h1>Journey of GridVille: Bringing Electricity to Remote Nepal</h1>
      <div class="blog-meta">
        <span class="blog-category category-tutorial">Project Insight</span>
        <span class="blog-date">September 20, 2025</span>
        <span class="read-time">10 min read</span>
      </div>
      <div class="blog-content">
        <p>The GridVille Program represents an unprecedented collaboration between NTNU (Norway) and Kathmandu University to develop sustainable micro-grid solutions for Nepal's remote communities. Our tri-hybrid system integrates three renewable sources: solar photovoltaic arrays capture daytime radiation, wind turbines harness mountain winds, and micro-hydropower systems utilize river flows.</p>
        
        <p>This diversified approach ensures year-round electricity availability despite seasonal variations. The system was installed in 2022 and has since brought electricity to over 3000 people for the first time, enabling lights for evening study, phone charging, and small business development. Maintenance and restoration efforts in 2023 demonstrated the system's resilience and long-term viability.</p>
        
        <h3>The Challenge We Faced</h3>
        <p>When we first visited the remote villages in Makwanpur District, we encountered communities that had never experienced grid electricity. Students studied by kerosene lamps, healthcare centers couldn't refrigerate vaccines, and economic opportunities were severely limited. The national grid extension would cost millions and take decades to reach these areas.</p>
        
        <h3>The Technical Solution</h3>
        <p>We designed a tri-hybrid system that intelligently switches between three renewable sources based on availability. Solar panels generate power during sunny days, wind turbines operate during monsoon winds, and the micro-hydropower system provides baseload power from perennial streams.</p>
        
        <p>Here are my key meshing tips:</p>
        <p><strong>• Inflation Layers:</strong> For wall-bounded flows, proper inflation layers are essential to capture the boundary layer accurately. I typically aim for y+ values between 30-300 for standard wall functions or y+ < 1 for enhanced wall treatment.</p>
        <p><strong>• Mesh Refinement:</strong> Focus your mesh refinement where you need it most. For my erosion studies, I use fine meshes near pipe bends and coarser meshes in straight sections to optimize computational resources.</p>
        <p><strong>• Quality Checks:</strong> Always check mesh quality metrics like skewness (< 0.85 preferred) and orthogonal quality (> 0.15 preferred).</p>
        
        <h3>Solver Setup for Multiphase Flows</h3>
        <p>Setting up multiphase simulations in Fluent requires careful consideration of the physics involved. For my erosion modeling work, I primarily use the Discrete Phase Model (DPM) with the following approach:</p>
        
        <p><strong>1. Continuous Phase Setup:</strong> Start by ensuring your continuous phase (typically air or water) is properly converged before injecting particles. I use the SIMPLE algorithm for pressure-velocity coupling and second-order discretization schemes for improved accuracy.</p>
        
        <p><strong>2. Turbulence Modeling:</strong> The k-epsilon realizable model works well for most industrial flows. However, for flows with strong swirl or separation, consider the k-omega SST model.</p>
        
        <p><strong>3. Particle Injection:</strong> Define your particle properties carefully - size distribution, density, and injection locations all significantly impact results. I often use surface injections to simulate realistic particle entry conditions.</p>
        
        <h3>Common Pitfalls to Avoid</h3>
        <p>Through trial and error, I've encountered several common mistakes:</p>
        <p>• Not allowing sufficient time for flow development before analyzing results</p>
        <p>• Using default under-relaxation factors that can cause divergence in challenging cases</p>
        <p>• Neglecting to verify that mass conservation is satisfied</p>
        <p>• Ignoring the impact of particle-particle interactions in dense flows</p>
        
        <h3>Best Practices I Follow</h3>
        <p><strong>1. Incremental Complexity:</strong> Start with simplified cases and gradually add complexity. This helps identify issues and understand the physics better.</p>
        <p><strong>2. Monitor Residuals and Reports:</strong> Set up monitoring points and surface reports to track quantities of interest throughout the simulation.</p>
        <p><strong>3. Validation:</strong> Whenever possible, validate your results against experimental data or analytical solutions before trusting complex simulation results.</p>
        <p><strong>4. Documentation:</strong> Keep detailed notes of your setup, assumptions, and results. This is invaluable when reviewing work or troubleshooting issues.</p>
        
        <h3>Resources for Learning</h3>
        <p>Beyond the ANSYS documentation, I've found the following resources extremely helpful:</p>
        <p>• ANSYS Learning Hub tutorials</p>
        <p>• CFD Online forums for community support</p>
        <p>• Research papers on specific modeling techniques</p>
        <p>• ANSYS customer portal training materials</p>
        
        <h3>Looking Forward</h3>
        <p>My journey with ANSYS Fluent continues to evolve. Currently, I'm exploring advanced topics like User-Defined Functions (UDFs) for custom erosion models and automated parameter studies using ANSYS Workbench. The more I learn, the more I realize how powerful this tool can be in solving real-world engineering problems.</p>
        
        <p>If you're just starting with ANSYS Fluent, be patient with yourself. The learning curve is steep, but the capabilities you'll develop are well worth the effort. Feel free to reach out if you have questions about specific topics!</p>
      </div>
      <div class="share-buttons">
        <button class="share-btn">Share on LinkedIn</button>
        <button class="share-btn">Share on Twitter</button>
        <button class="share-btn">Copy Link</button>
      </div>
    `
  },
  3: {
    title: "Renewable Energy Policy and Nepal's Sustainable Future",
    category: "Opinion",
    date: "August 15, 2025",
    readTime: "12 min read",
    content: `
      <h1>Renewable Energy Policy and Nepal's Sustainable Future</h1>
      <div class="blog-meta">
        <span class="blog-category category-opinion">Opinion</span>
        <span class="blog-date">August 15, 2025</span>
        <span class="read-time">12 min read</span>
      </div>
      <div class="blog-content">
        <p>Nepal possesses enormous renewable energy potential—hydropower capacity of 45,000 MW (of which only 4,500 MW is developed), excellent solar resources, and consistent wind patterns. Yet policy barriers, financing challenges, and institutional gaps hinder rapid development. My research at the Turbine Testing Lab focuses on analyzing Nepal's energy scenario and developing policy recommendations for sustainable development.</p>
        
        <h3>The Current Energy Landscape</h3>
        <p>Nepal has made significant strides in hydropower development, with several large-scale projects coming online in recent years. However, the energy distribution remains uneven. While urban centers enjoy relatively stable electricity supply, many rural and remote areas still lack reliable access to the national grid.</p>
        
        <p>This disparity isn't just about infrastructure - it reflects deeper challenges in energy policy, investment priorities, and technical capacity. During my research internship, I had the opportunity to visit several rural communities and understand their energy needs firsthand.</p>
        
        <h3>The Promise of Microgrids</h3>
        <p>One of the most promising solutions for rural energy access is the development of isolated microgrid systems. These self-contained energy systems can operate independently of the national grid, providing reliable electricity to remote communities that would otherwise be cost-prohibitive to connect.</p>
        
        <p>The beauty of microgrids lies in their flexibility. They can integrate multiple energy sources:</p>
        <p>• Solar photovoltaic systems for daytime power generation</p>
        <p>• Micro-hydropower utilizing local water resources</p>
        <p>• Battery storage for load balancing and nighttime supply</p>
        <p>• Backup diesel generators for peak demand periods</p>
        
        <h3>Technical and Social Challenges</h3>
        <p>However, implementing sustainable energy systems in rural Nepal isn't just a technical challenge - it's equally a social and economic one. Through the GridVille Program, we identified several key obstacles:</p>
        
        <p><strong>1. Initial Investment:</strong> The upfront cost of establishing microgrid systems can be substantial, requiring innovative financing mechanisms and government support.</p>
        
        <p><strong>2. Technical Capacity:</strong> Rural areas often lack trained personnel for system maintenance and troubleshooting, leading to prolonged downtime when issues arise.</p>
        
        <p><strong>3. Community Engagement:</strong> Successful energy projects require active community participation in planning, implementation, and management. This isn't always easy to achieve.</p>
        
        <p><strong>4. Policy Framework:</strong> Regulatory frameworks need to better accommodate decentralized energy systems and provide appropriate incentives for private sector participation.</p>
        
        
        <h3>Opportunities for Innovation</h3>
        <p>Despite these challenges, I'm optimistic about Nepal's energy future. Several factors create unique opportunities:</p>
        
        <p><strong>Geographic Advantages:</strong> Nepal's topography, while challenging for grid extension, provides abundant sites for micro-hydropower development. Many villages have year-round flowing streams that could be harnessed for reliable electricity generation.</p>
        
        <p><strong>Solar Potential:</strong> With over 300 sunny days per year in many regions, solar energy presents a complementary resource to hydropower, particularly in high-altitude areas.</p>
        
        <p><strong>Technology Advancement:</strong> Falling costs of solar panels and battery storage make renewable microgrids increasingly economically viable.</p>
        
        <p><strong>Policy Momentum:</strong> There's growing recognition at the government level of the need for innovative approaches to rural electrification.</p>
        
        <h3>Lessons from the Field</h3>
        <p>One of the most valuable lessons from my research was understanding that energy access is about more than just providing electricity - it's about enabling economic development, improving education and healthcare, and enhancing quality of life.</p>
        
        <p>In one village we studied, the installation of a solar-powered microgrid led to:</p>
        <p>• Extended school hours with evening classes</p>
        <p>• Development of small businesses requiring electricity</p>
        <p>• Better healthcare delivery with refrigeration for vaccines</p>
        <p>• Improved communication through mobile phone charging</p>
        
        <h3>The Path Forward</h3>
        <p>For Nepal to achieve universal energy access while maintaining environmental sustainability, we need:</p>
        
        <p><strong>1. Integrated Planning:</strong> Energy planning must consider local resources, community needs, and environmental constraints.</p>
        
        <p><strong>2. Capacity Building:</strong> Investment in training programs for local technicians and system operators is crucial for long-term sustainability.</p>
        
        <p><strong>3. Innovative Financing:</strong> New models for funding rural energy projects, including community ownership and public-private partnerships.</p>
        
        <p><strong>4. Technology Transfer:</strong> Adaptation of global best practices to local contexts, with emphasis on appropriate technology selection.</p>
        
        <p><strong>5. Research and Development:</strong> Continued research into optimizing hybrid renewable systems for Nepal's specific conditions.</p>
        
        <h3>A Personal Commitment</h3>
        <p>My experience with the GridVille Program has shaped my career aspirations. As I prepare for graduate studies, I'm committed to deepening my understanding of sustainable energy systems and contributing to solutions for rural electrification, not just in Nepal but in similar contexts globally.</p>
        
        <p>The challenge of providing clean, reliable, and affordable energy to all is one of the defining issues of our time. I'm excited to be part of the generation working to solve it.</p>
      </div>
      <div class="share-buttons">
        <button class="share-btn">Share on LinkedIn</button>
        <button class="share-btn">Share on Twitter</button>
        <button class="share-btn">Copy Link</button>
      </div>
    `
  }
};

// Theme management
function initTheme() {
  const themeToggle = document.getElementById('themeToggle');
  const htmlElement = document.documentElement;
  
  // Check system preference
  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  const currentTheme = prefersDark ? 'dark' : 'light';
  htmlElement.setAttribute('data-color-scheme', currentTheme);
  
  themeToggle.addEventListener('click', () => {
    const currentTheme = htmlElement.getAttribute('data-color-scheme');
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    htmlElement.setAttribute('data-color-scheme', newTheme);
  });
}

// Navigation
function initNavigation() {
  const navToggle = document.getElementById('navToggle');
  const navMenu = document.getElementById('navMenu');
  const navLinks = document.querySelectorAll('.nav-link');
  const navbar = document.getElementById('navbar');
  
  // Mobile menu toggle
  navToggle.addEventListener('click', () => {
    navToggle.classList.toggle('active');
    navMenu.classList.toggle('active');
  });
  
  // Close mobile menu when clicking a link
  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      navToggle.classList.remove('active');
      navMenu.classList.remove('active');
    });
  });
  
  // Active section highlighting
  const sections = document.querySelectorAll('.section, .hero');
  
  function highlightNavigation() {
    let current = '';
    
    sections.forEach(section => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.clientHeight;
      if (window.pageYOffset >= sectionTop - 100) {
        current = section.getAttribute('id');
      }
    });
    
    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${current}`) {
        link.classList.add('active');
      }
    });
  }
  
  // Navbar background on scroll
  function handleScroll() {
    highlightNavigation();
  }
  
  window.addEventListener('scroll', handleScroll);
}

// Timeline animation
function initTimelineAnimation() {
  const timelineItems = document.querySelectorAll('.timeline-item');
  
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  }, {
    threshold: 0.2
  });
  
  timelineItems.forEach(item => {
    observer.observe(item);
  });
}

// Project filtering
function initProjectFilters() {
  const filterBtns = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card');
  
  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      // Remove active class from all buttons
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      
      const filter = btn.getAttribute('data-filter');
      
      projectCards.forEach(card => {
        if (filter === 'all' || card.getAttribute('data-category') === filter) {
          card.classList.remove('hidden');
        } else {
          card.classList.add('hidden');
        }
      });
    });
  });
}

// Blog modal
function initBlogModal() {
  const blogModal = document.getElementById('blogModal');
  const closeModal = document.getElementById('closeModal');
  const blogPostContent = document.getElementById('blogPostContent');
  const readMoreBtns = document.querySelectorAll('.blog-read-more');
  const blogCards = document.querySelectorAll('.blog-card');
  
  function openModal(postId) {
    const post = blogPosts[postId];
    if (post) {
      blogPostContent.innerHTML = post.content;
      blogModal.classList.add('active');
      document.body.style.overflow = 'hidden';
      
      // Add event listeners to share buttons
      const shareBtns = blogPostContent.querySelectorAll('.share-btn');
      shareBtns.forEach(btn => {
        btn.addEventListener('click', () => {
          alert('Share functionality is simulated. In a real application, this would share the post.');
        });
      });
    }
  }
  
  function closeModalHandler() {
    blogModal.classList.remove('active');
    document.body.style.overflow = '';
  }
  
  // Open modal on "Read More" button click
  readMoreBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const postId = btn.getAttribute('data-post-id');
      openModal(postId);
    });
  });
  
  // Open modal on blog card click
  blogCards.forEach(card => {
    card.addEventListener('click', () => {
      const postId = card.getAttribute('data-post-id');
      openModal(postId);
    });
  });
  
  // Close modal
  closeModal.addEventListener('click', closeModalHandler);
  
  // Close modal when clicking outside
  blogModal.addEventListener('click', (e) => {
    if (e.target === blogModal) {
      closeModalHandler();
    }
  });
  
  // Close modal with Escape key
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && blogModal.classList.contains('active')) {
      closeModalHandler();
    }
  });
}

// Contact form
function initContactForm() {
  const contactForm = document.getElementById('contactForm');
  
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const formData = new FormData(contactForm);
    const data = Object.fromEntries(formData);
    
    // Simulate form submission
    alert(`Thank you for your message, ${data.name}! This is a simulated submission. In a real application, your message would be sent to the server.\n\nYour message:\n${data.message}`);
    
    contactForm.reset();
  });
}

// CV Download
function initCVDownload() {
  const downloadBtn = document.getElementById('downloadCV');
  
  downloadBtn.addEventListener('click', () => {
    alert('CV download is simulated. In a real application, this would download a PDF file of your CV.');
  });
}

// Smooth scroll animation for skill bars
function initSkillBars() {
  const skillBars = document.querySelectorAll('.skill-progress');
  
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const width = entry.target.style.width;
        entry.target.style.width = '0';
        setTimeout(() => {
          entry.target.style.width = width;
        }, 100);
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.5
  });
  
  skillBars.forEach(bar => {
    observer.observe(bar);
  });
}

// Hero Particles
function initHeroParticles() {
  const particlesContainer = document.getElementById('heroParticles');
  const particleCount = 50;
  
  for (let i = 0; i < particleCount; i++) {
    const particle = document.createElement('div');
    particle.className = 'particle';
    particle.style.left = Math.random() * 100 + '%';
    particle.style.animationDelay = Math.random() * 15 + 's';
    particle.style.animationDuration = (Math.random() * 10 + 10) + 's';
    particlesContainer.appendChild(particle);
  }
}

// Scroll animations for elements
function initScrollAnimations() {
  const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
  };
  
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
      }
    });
  }, observerOptions);
  
  // Observe all cards and sections
  const animatedElements = document.querySelectorAll('.project-card, .blog-card, .cv-item, .stat-card');
  animatedElements.forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
  });
}

// Navbar scroll effect
function enhanceNavbar() {
  const navbar = document.getElementById('navbar');
  
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  });
}

// Initialize all functions
document.addEventListener('DOMContentLoaded', () => {
  initTheme();
  initNavigation();
  initTimelineAnimation();
  initProjectFilters();
  initBlogModal();
  initContactForm();
  initCVDownload();
  initSkillBars();
  initHeroParticles();
  initScrollAnimations();
  enhanceNavbar();
});