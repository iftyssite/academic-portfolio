document.addEventListener('DOMContentLoaded', () => {
    
    // --- Data Population Logic ---
    const data = window.portfolioData;
    if (data) {
        populateGlobalData(data);

        const pageType = document.body.getAttribute('data-page');
        if (pageType === 'home') {
            populateHome(data);
        } else if (pageType === 'projects') {
            populateProjectsOverview(data);
        } else if (pageType === 'project-detail') {
            populateProjectDetail(data);
        }
    }

    function populateGlobalData(data) {
        // Update all elements with class 'dynamic-name'
        document.querySelectorAll('.dynamic-name').forEach(el => {
            if (el.tagName === 'A') {
                el.textContent = data.profileName;
            } else {
                el.textContent = data.profileName;
            }
        });
        
        const titleEl = document.getElementById('page-title');
        if(titleEl && titleEl.textContent.includes('Portfolio')) {
             titleEl.textContent = titleEl.textContent.replace('Firstname Lastname', data.profileName).replace('Portfolio', `${data.profileName} | Portfolio`);
        } else if (titleEl && document.body.getAttribute('data-page') === 'home') {
             titleEl.textContent = `Academic Portfolio | ${data.profileName}`;
        }

        // Update all CV links
        document.querySelectorAll('.dynamic-cv').forEach(el => {
            el.setAttribute('href', `cv/${data.cvFileName}`);
        });

        // Update footer email
        const footerEmail = document.getElementById('footer-email');
        if (footerEmail) {
            footerEmail.textContent = data.contactEmail;
            footerEmail.setAttribute('href', `mailto:${data.contactEmail}`);
        }

        // Update social links if on home page
        const socialContainer = document.getElementById('social-container');
        if (socialContainer) {
            if (data.linkedinUrl && data.linkedinUrl !== "#") {
                socialContainer.innerHTML += `<a href="${data.linkedinUrl}" target="_blank" rel="noopener noreferrer">LinkedIn</a>`;
            }
            if (data.githubUrl && data.githubUrl !== "#") {
                socialContainer.innerHTML += `<a href="${data.githubUrl}" target="_blank" rel="noopener noreferrer">GitHub</a>`;
            }
            if (data.googleScholarUrl && data.googleScholarUrl !== "#") {
                socialContainer.innerHTML += `<a href="${data.googleScholarUrl}" target="_blank" rel="noopener noreferrer">Google Scholar</a>`;
            }
        }
    }

    function populateHome(data) {
        // Hero Section
        document.getElementById('hero-headline').textContent = data.heroHeadline;
        document.getElementById('hero-subtitle').textContent = data.heroSubtitle;
        document.getElementById('hero-description').textContent = data.heroDescription;
        const heroImg = document.getElementById('hero-img');
        heroImg.src = data.heroImage;
        heroImg.alt = data.heroImageAlt;

        // Timeline
        const timelineContainer = document.getElementById('timeline-container');
        if (timelineContainer && data.timeline) {
            const periods = ['past', 'present', 'future'];
            periods.forEach(period => {
                if(data.timeline[period]) {
                    const item = document.createElement('div');
                    item.className = `timeline-item ${period}`;
                    item.innerHTML = `
                        <div class="timeline-content">
                            <span class="timeline-date">${period.charAt(0).toUpperCase() + period.slice(1)}</span>
                            <h3>${data.timeline[period].title}</h3>
                            <p>${data.timeline[period].content}</p>
                        </div>
                    `;
                    timelineContainer.appendChild(item);
                }
            });
            initTimelineObserver();
        }

        // Gallery
        const galleryContainer = document.getElementById('gallery-container');
        if (galleryContainer && data.gallery) {
            data.gallery.forEach(item => {
                const el = document.createElement('div');
                el.className = 'gallery-item';
                el.innerHTML = `
                    <div class="img-wrapper">
                        <img src="${item.image}" alt="${item.alt}">
                    </div>
                    <p class="caption">${item.caption}</p>
                `;
                galleryContainer.appendChild(el);
            });
        }
    }

    function populateProjectsOverview(data) {
        const container = document.getElementById('clusters-container');
        if (container && data.projectClusters) {
            data.projectClusters.forEach(cluster => {
                const clusterEl = document.createElement('div');
                clusterEl.className = 'project-cluster';
                
                let projectsHtml = '';
                cluster.projects.forEach(proj => {
                    projectsHtml += `
                        <div class="project-card">
                            <div class="project-img">
                                <img src="${proj.image}" alt="${proj.alt}">
                            </div>
                            <div class="project-info">
                                <h3>${proj.title}</h3>
                                <p>${proj.summary}</p>
                                <a href="project-template.html?id=${proj.id}" class="btn btn-secondary">View Details</a>
                            </div>
                        </div>
                    `;
                });

                clusterEl.innerHTML = `
                    <h2 class="cluster-title">${cluster.themeTitle}</h2>
                    <div class="projects-grid">
                        ${projectsHtml}
                    </div>
                `;
                container.appendChild(clusterEl);
            });
        }
    }

    function populateProjectDetail(data) {
        const urlParams = new URLSearchParams(window.location.search);
        const projectId = urlParams.get('id');
        
        if (projectId && data.projectDetails && data.projectDetails[projectId]) {
            const proj = data.projectDetails[projectId];
            
            document.getElementById('page-title').textContent = `${proj.title} | ${data.profileName}`;
            document.getElementById('proj-title').textContent = proj.title;
            document.getElementById('proj-subtitle').textContent = proj.subtitle;
            
            document.getElementById('proj-role').textContent = proj.role;
            document.getElementById('proj-timeline').textContent = proj.timeline;
            document.getElementById('proj-type').textContent = proj.type;
            
            document.getElementById('proj-purpose').innerHTML = proj.purpose;
            document.getElementById('proj-methodology').innerHTML = proj.methodology;
            
            const visualImg = document.getElementById('proj-img');
            visualImg.src = proj.visualImage;
            visualImg.alt = proj.visualAlt;
            document.getElementById('proj-caption').textContent = proj.visualCaption;
            
            document.getElementById('proj-outcomes').innerHTML = proj.outcomes;
            
            const githubBtn = document.getElementById('proj-github');
            if(proj.githubLink && proj.githubLink !== "#") {
                githubBtn.href = proj.githubLink;
                githubBtn.style.display = 'inline-block';
            } else {
                githubBtn.style.display = 'none';
            }

            const osfBtn = document.getElementById('proj-osf');
            if(proj.osfLink && proj.osfLink !== "#") {
                osfBtn.href = proj.osfLink;
                osfBtn.style.display = 'inline-block';
            } else {
                osfBtn.style.display = 'none';
            }
        } else {
            document.getElementById('proj-title').textContent = "Project Not Found";
            document.getElementById('proj-subtitle').textContent = "Please return to the projects page.";
        }
    }


    // --- UI Interactions ---

    // Mobile Navigation Toggle
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');

    if (hamburger && navLinks) {
        hamburger.addEventListener('click', () => {
            navLinks.classList.toggle('active');
            hamburger.classList.toggle('active'); 
        });
    }

    // Smooth Scrolling for Anchor Links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const targetId = this.getAttribute('href');
            if(targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                e.preventDefault();
                targetElement.scrollIntoView({
                    behavior: 'smooth'
                });
                
                // Close mobile menu if open
                if(navLinks && navLinks.classList.contains('active')) {
                    navLinks.classList.remove('active');
                }
            }
        });
    });

    // Cookie Consent Banner Logic
    const cookieBanner = document.getElementById('cookie-consent-banner');
    const acceptBtn = document.getElementById('accept-cookies');
    const declineBtn = document.getElementById('decline-cookies');

    const cookieConsent = localStorage.getItem('gdpr_cookie_consent');

    if (!cookieConsent && cookieBanner) {
        setTimeout(() => {
            cookieBanner.classList.remove('hidden');
            void cookieBanner.offsetWidth; 
            cookieBanner.classList.add('show');
        }, 1000);
    }

    if (acceptBtn) {
        acceptBtn.addEventListener('click', () => {
            localStorage.setItem('gdpr_cookie_consent', 'accepted');
            hideBanner();
        });
    }

    if (declineBtn) {
        declineBtn.addEventListener('click', () => {
            localStorage.setItem('gdpr_cookie_consent', 'declined');
            hideBanner();
        });
    }

    function hideBanner() {
        if(cookieBanner) {
            cookieBanner.classList.remove('show');
            setTimeout(() => {
                cookieBanner.classList.add('hidden');
            }, 400); 
        }
    }

    // Timeline Animation function (called after DOM population)
    function initTimelineObserver() {
        const timelineItems = document.querySelectorAll('.timeline-item');
        
        const observerOptions = {
            root: null,
            rootMargin: '0px',
            threshold: 0.2
        };

        const timelineObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.style.opacity = 1;
                    entry.target.style.transform = 'translateY(0)';
                    observer.unobserve(entry.target);
                }
            });
        }, observerOptions);

        timelineItems.forEach(item => {
            item.style.opacity = 0;
            item.style.transform = 'translateY(20px)';
            item.style.transition = 'all 0.6s ease-out';
            timelineObserver.observe(item);
        });
    }
});
