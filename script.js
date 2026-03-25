// Traductions

console.log('Script loaded');

// No manifest loading needed - using original images directly

const translations = {
    fr: {
        // Home
        homeCTA: "Travaillons ensemble",
        navHome: "Accueil",
        navAbout: "À propos",
        navCV: "Parcours",
        navPortfolio: "Portfolio",
        navServices: "Services",
        navContact: "Contact",
        navLang: "Langue",
        homeAge: "Age:",
        homePhone: "Téléphone:",
        homeAddress: "Adresse:",
        homeEmail: "Email:",
        typedTitles: ["Infographiste Designer", "Monteur Video", "Developpeur Web", "Motion Designer"],
        // About
        aboutTitle: "À propos",
        aboutText: "Studio photographer & Infographiste senior  avec plus de 10 ans d’expérience, j’accompagne entreprises et créateurs dans la conception d’identités visuelles fortes et mémorables.<br><br>Passionné par le design et la communication, j’ai réalisé plus de 130 projets pour 87 clients satisfaits, allant du logo au site web, en passant par la photographie studio et la vidéo promotionnelle.<br><br>Ma mission : transformer vos idées en visuels impactants qui racontent une histoire et captent l’attention.",
        statsClients: "Clients satisfaits",
        statsClientsDesc: "Depuis 2017, 87 collaborations réussies",
        statsProjects: "Projets réalisés",
        statsProjectsDesc: "Affiches, vidéos, identités, contenus numériques",
        statsHours: "Heures de travail",
        statsHoursDesc: "Avec concentration et musique en fond",
        statsCoffee: "Tasses de café",
        statsCoffeeDesc: "Pour garder le rythme et l'inspiration",
        // CV
        cvTitle: "Parcours Professionnel",
        cvIntro: "<strong>Je suis prêt à relever n'importe quel défi, à donner toutes mes compétences et savoir-faire.</strong>",
        cvExperienceTitle: "<i class=\"fas fa-briefcase\"></i> Expérience Professionnelle",
        cvJob1Title: "Infographiste Senior & Photographe Studio",
        cvJob1Task1: "Retouche photo haute qualité pour bijouterie de luxe",
        cvJob1Task2: "Création de contenus visuels pour réseaux sociaux",
        cvJob1Task3: "Montage vidéo promotionnel et publicitaire",
        cvJob1Task4: "Photographie produit en studio professionnel",
        cvJob1Link: "Voir les réalisations <i class=\"fas fa-arrow-right\"></i>",
        cvJob2Title: "Designer Graphique - Communication Politique",
        cvJob2Task1: "Conception d'affiches électorales pour TIM et FIRAISANKINA",
        cvJob2Task2: "Création de flyers et supports de communication",
        cvJob2Task3: "Mise en page de journaux et résultats TV",
        cvJob2Task4: "Identité visuelle de campagne complète",
        cvJob2Link: "Voir les réalisations <i class=\"fas fa-arrow-right\"></i>",
        cvJob3Title: "Infographiste Indépendant",
        cvJob3Task1: "87 clients satisfaits sur Facebook, Upwork et ComeUp",
        cvJob3Task2: "132 projets réalisés (logos, affiches, vidéos)",
        cvJob3Task3: "Spécialisation en identité visuelle et branding",
        cvJob3Task4: "Développement d'une clientèle internationale",
        cvJob4Title: "Graphiste & Chef d'Équipe",
        cvJob4Task1: "Création d'affiches publicitaires et visuels cabaret",
        cvJob4Task2: "Conception de cartes de menu et supports print",
        cvJob4Task3: "Management d'équipe et formation junior",
        cvJob4Task4: "Gestion de caisse et responsabilité de salle",
        cvEducationTitle: "<i class=\"fas fa-graduation-cap\"></i> Formation & Diplômes",
        cvEdu1Title: "Formation Graphisme",
        cvEdu1Task1: "Conception graphique (Photoshop, Illustrator, InDesign)",
        cvEdu1Task2: "Création de logos et chartes graphiques",
        cvEdu1Task3: "Mise en page et design éditorial (brochures, flyers, affiches)",
        cvEdu1Task4: "Retouche photo et optimisation d'images pour le web",
        cvEdu1Task5: "Initiation au motion design et montage vidéo",
        cvEdu2Title: "BACC Technique",
        cvEdu2Subtitle: "Dessinateur Mettreur - LTP Ambohidratrimo",
        cvEdu2Task1: "Techniques de dessin technique et architectural",
        cvEdu2Task2: "Métré et calculs de construction",
        cvEdu2Task3: "Lecture de plans et schémas techniques",
        cvEdu2Task4: "Bases de la conception assistée par ordinateur",
        cvEdu3Title: "BEP Technique",
        cvEdu3Subtitle: "Mention Assez Bien - LTP Ambohidratrimo",
        cvEdu3Task1: "Formation technique de base",
        cvEdu3Task2: "Mathématiques appliquées",
        cvEdu3Task3: "Technologie des matériaux",
        cvEdu3Task4: "Initiation aux outils professionnels",
        cvToolsTitle: "<i class=\"fas fa-cogs\"></i> Outils",
        // Portfolio
        portfolioTitle: "Portfolio",
        portfolioIntro: "Voici une sélection de réalisations conçues avec soin au fil des années. Chaque projet reflète une approche précise, sensible et utile.",
        portfolioTab1: "AV Création",
        portfolioTab2: "Élections",
        portfolioTab3: "Branding",
        portfolioTab4: "Réseaux Sociaux/Freelance",
        portfolioTab5: "Video/Motion",
        // Services
        servicesTitle: "Services",
        servicesIntro: "Voici les services que je propose, pensés pour répondre à vos besoins avec créativité et professionnalisme.",
        service1Title: "Communication Visuelle",
        service1Desc: "Création d'affiches publicitaires, roll-up, bâches, oriflammes et flyers pour tous supports d'impression et écrans.",
        service2Title: "Montage Vidéo & Motion",
        service2Desc: "Montage professionnel pour événements, publicités, réseaux sociaux et création d'animations graphiques percutantes.",
        service3Title: "Identité Visuelle",
        service3Desc: "Design de logos et création d'identités visuelles complètes, vectorisation et déclinaisons multi-supports.",
        service4Title: "UI/UX Design",
        service4Desc: "Conception de maquettes web, prototypes interactifs et interfaces utilisateur centrées sur l'expérience client.",
        service5Title: "Développement Web",
        service5Desc: "Intégration HTML5/CSS3 responsive avec attention aux détails et respect fidèle des maquettes graphiques.",
        service6Title: "Photographie Studio",
        service6Desc: "Photographie produit en studio, retouche haute qualité et création de visuels pour e-commerce et catalogues.",
        // Contact
        contactTitle: "Contact",
        contactIntro: "Discutons de votre projet. Collaborons ensemble pour donner vie à vos idées.",
        contactAddressTitle: "Adresse",
        contactPhoneTitle: "Téléphone",
        contactEmailTitle: "Email",
        // Footer
        footerCTA: "Contactez-moi",
        footerText: "Merci de votre visite.<br>Au plaisir d'échanger avec vous autour d'un projet créatif.",
        footerRights: "&copy; 2026 Tafita RAKOTO — Tous droits réservés."
    },
    en: {
        // Home
        homeCTA: "Let's Work Together",
        navHome: "Home",
        navAbout: "About",
        navCV: "Resume",
        navPortfolio: "Portfolio",
        navServices: "Services",
        navContact: "Contact",
        navLang: "Language",
        homeAge: "Age:",
        homePhone: "Phone:",
        homeAddress: "Address:",
        homeEmail: "Email:",
        typedTitles: ["Graphic Designer", "Video Editor", "Web Developer", "Motion Designer"],
        // About
        aboutTitle: "About",
        aboutText: "Studio Photograher & Senior graphic designer  with over 10 years of experience, I support companies and creators in designing strong and memorable visual identities.<br><br>Passionate about design and communication, I have completed over 130 projects for 87 satisfied clients, ranging from logos to websites, including studio photography and promotional videos.<br><br>My mission: to transform your ideas into impactful visuals that tell a story and capture attention.",
        statsClients: "Satisfied Clients",
        statsClientsDesc: "Since 2017, 87 successful collaborations",
        statsProjects: "Projects Completed",
        statsProjectsDesc: "Posters, videos, identities, digital content",
        statsHours: "Hours of Work",
        statsHoursDesc: "With focus and background music",
        statsCoffee: "Cups of Coffee",
        statsCoffeeDesc: "To keep the pace and inspiration",
        // CV
        cvTitle: "Professional Journey",
        cvIntro: "<strong>I am ready to take on any challenge, to give all my skills and know-how.</strong>",
        cvExperienceTitle: "<i class=\"fas fa-briefcase\"></i> Work Experience",
        cvJob1Title: "Senior Graphic Designer & Studio Photographer",
        cvJob1Task1: "High-quality photo retouching for luxury jewelry",
        cvJob1Task2: "Creation of visual content for social media",
        cvJob1Task3: "Promotional and advertising video editing",
        cvJob1Task4: "Professional studio product photography",
        cvJob1Link: "See achievements <i class=\"fas fa-arrow-right\"></i>",
        cvJob2Title: "Graphic Designer - Political Communication",
        cvJob2Task1: "Design of election posters for TIM and FIRAISANKINA",
        cvJob2Task2: "Creation of flyers and communication materials",
        cvJob2Task3: "Layout of newspapers and TV results",
        cvJob2Task4: "Complete campaign visual identity",
        cvJob2Link: "See achievements <i class=\"fas fa-arrow-right\"></i>",
        cvJob3Title: "Freelance Designer",
        cvJob3Task1: "87 satisfied clients on Facebook, Upwork, and ComeUp",
        cvJob3Task2: "132 completed projects (logos, posters, videos)",
        cvJob3Task3: "Specialization in visual identity and branding",
        cvJob3Task4: "Development of an international clientele",
        cvJob4Title: "Graphic Designer & Team Leader",
        cvJob4Task1: "Creation of advertising posters and cabaret visuals",
        cvJob4Task2: "Design of menu cards and print materials",
        cvJob4Task3: "Team management and junior training",
        cvJob4Task4: "Cash management and room responsibility",
        cvEducationTitle: "<i class=\"fas fa-graduation-cap\"></i> Education & Diplomas",
        cvEdu1Title: "Graphic Design Training",
        cvEdu1Task1: "Graphic design (Photoshop, Illustrator, InDesign)",
        cvEdu1Task2: "Logo creation and graphic charters",
        cvEdu1Task3: "Layout and editorial design (brochures, flyers, posters)",
        cvEdu1Task4: "Photo retouching and web image optimization",
        cvEdu1Task5: "Introduction to motion design and video editing",
        cvEdu2Title: "Technical BACC",
        cvEdu2Subtitle: "Draftsman - LTP Ambohidratrimo",
        cvEdu2Task1: "Technical and architectural drawing techniques",
        cvEdu2Task2: "Measurement and construction calculations",
        cvEdu2Task3: "Reading of plans and technical diagrams",
        cvEdu2Task4: "Basics of computer-aided design",
        cvEdu3Title: "Technical BEP",
        cvEdu3Subtitle: "Fairly Good Mention - LTP Ambohidratrimo",
        cvEdu3Task1: "Basic technical training",
        cvEdu3Task2: "Applied mathematics",
        cvEdu3Task3: "Materials technology",
        cvEdu3Task4: "Introduction to professional tools",
        cvToolsTitle: "<i class=\"fas fa-cogs\"></i> Tools",
        // Portfolio
        portfolioTitle: "Portfolio",
        portfolioIntro: "Here is a selection of achievements carefully designed over the years. Each project reflects a precise, sensitive, and useful approach.",
        portfolioTab1: "AV Creation",
        portfolioTab2: "Elections",
        portfolioTab3: "Branding",
        portfolioTab4: "Social Media/Freelance",
        portfolioTab5: "Video/Motion",
        // Services
        servicesTitle: "Services",
        servicesIntro: "Here are the services I offer, designed to meet your needs with creativity and professionalism.",
        service1Title: "Visual Communication",
        service1Desc: "Creation of advertising posters, roll-ups, banners, flags, and flyers for all print and screen media.",
        service2Title: "Video Editing & Motion",
        service2Desc: "Professional editing for events, ads, social media, and creation of impactful motion graphics.",
        service3Title: "Visual Identity",
        service3Desc: "Logo design and creation of complete visual identities, vectorization, and multi-support variations.",
        service4Title: "UI/UX Design",
        service4Desc: "Design of web mockups, interactive prototypes, and user interfaces focused on customer experience.",
        service5Title: "Web Development",
        service5Desc: "Responsive HTML5/CSS3 integration with attention to detail and faithful adherence to graphic mockups.",
        service6Title: "Studio Photography",
        service6Desc: "Studio product photography, high-quality retouching, and creation of visuals for e-commerce and catalogs.",
        // Contact
        contactTitle: "Contact",
        contactIntro: "Let's discuss your project. Let's collaborate to bring your ideas to life.",
        contactAddressTitle: "Address",
        contactPhoneTitle: "Phone",
        contactEmailTitle: "Email",
        // Footer
        footerCTA: "Contact Me",
        footerText: "Thank you for your visit.<br>Looking forward to discussing a creative project with you.",
        footerRights: "&copy; 2026 Tafita RAKOTO — All rights reserved."
    }
};
// Gestion du menu repliable
const navbar = document.getElementById('navbar');
const menuToggle = document.getElementById('menuToggle');

// Replier la navbar au scroll
window.addEventListener('scroll', () => {
    if (window.scrollY > 10) {
        navbar.classList.add('collapsed');
    } else {
        navbar.classList.remove('collapsed');
    }
});

// Toggle du menu
menuToggle.addEventListener('click', () => {
    navbar.classList.toggle('collapsed');
});

// Fermer le menu quand on clique sur un lien
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        navbar.classList.add('collapsed');
    });
});

// Animation des compteurs
function animateCounter(element, target, duration = 2000) {
    let start = 0;
    const increment = target / (duration / 16);
    
    function updateCounter() {
        start += increment;
        if (start < target) {
            element.textContent = Math.floor(start) + "+";
            requestAnimationFrame(updateCounter);
        } else {
            element.textContent = target + "+";
        }
    }
    updateCounter();
}

// Observer pour déclencher l'animation des stats
const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const statNumbers = entry.target.querySelectorAll('.stat-number');
            statNumbers.forEach(stat => {
                const target = parseInt(stat.getAttribute('data-target'));
                animateCounter(stat, target);
            });
            statsObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.5 });

// Observer la section stats
const statsSection = document.querySelector('.stats');
if (statsSection) {
    statsObserver.observe(statsSection);
}

// Animation des barres de compétences
function animateSkillBars() {
    const skillBars = document.querySelectorAll('.skill-progress');
    skillBars.forEach(bar => {
        const width = bar.getAttribute('data-width');
        bar.style.width = width + '%';
    });
}

// Animation des barres de progression circulaires
function animateCircularProgress() {
    const progressBars = document.querySelectorAll('.circular-progress');
    progressBars.forEach(progress => {
        const percentage = parseInt(progress.getAttribute('data-percentage'));
        const circle = progress.querySelector('.progress-ring-circle.progress');
        const toolItem = progress.closest('.tool-item');
        const radius = 20;
        const circumference = 2 * Math.PI * radius;
        const offset = circumference - (percentage / 100) * circumference;

        // Définir les propriétés CSS pour l'animation
        circle.style.strokeDasharray = circumference;

        // Animer la barre de fond du tool-item
        if (toolItem) {
            setTimeout(() => {
                toolItem.style.setProperty('--progress-width', percentage + '%');
                toolItem.querySelector('::before') || (toolItem.style.setProperty('--progress-width', percentage + '%'));
                // Utiliser une classe CSS pour l'animation
                toolItem.style.setProperty('--progress-percentage', percentage + '%');
                const style = document.createElement('style');
                style.textContent = `
                    .tool-item[style*="--progress-percentage: ${percentage}%"]::before {
                        width: ${percentage}%;
                    }
                `;
                if (!document.querySelector(`style[data-progress="${percentage}"]`)) {
                    style.setAttribute('data-progress', percentage);
                    document.head.appendChild(style);
                }
            }, 100);
        }

        // Animer vers la valeur cible après un court délai
        setTimeout(() => {
            circle.style.strokeDashoffset = offset;
        }, 100);
    });
}

// Observer pour les compétences
const skillsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            animateSkillBars();
            animateCircularProgress();
            skillsObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.1 });

// Observer la section skills
const skillsSection = document.querySelector('.cv-skills-right');
if (skillsSection) {
    skillsObserver.observe(skillsSection);
}

// Navigation fluide (seulement pour les ancres valides)
document.querySelectorAll('nav a').forEach(link => {
    link.addEventListener('click', (e) => {
        const href = link.getAttribute('href');
        // Ignore non-anchor links (like href="#") to avoid errors
        if (!href || !href.startsWith('#') || href === '#') return;
        const target = document.querySelector(href);
        if (!target) return;
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth' });
    });
});

// Typing effect for titles
const typedText = document.querySelector('.typed-text');
let titles = translations.fr.typedTitles;
let currentIndex = 0;
let isTyping = false;

function typeText(text, element, speed = 35) {
    if (isTyping) return;
    isTyping = true;
    let i = 0;
    element.textContent = '';
    const timer = setInterval(() => {
        if (i < text.length) {
            element.textContent += text.charAt(i);
            i++;
        } else {
            clearInterval(timer);
            setTimeout(() => eraseText(element, speed), 500);
        }
    }, speed);
}

function eraseText(element, speed = 20) {
    const timer = setInterval(() => {
        if (element.textContent.length > 0) {
            element.textContent = element.textContent.slice(0, -1);
        } else {
            clearInterval(timer);
            currentIndex = (currentIndex + 1) % titles.length;
            setTimeout(() => {
                isTyping = false;
                typeText(titles[currentIndex], element);
            }, 100);
        }
    }, speed);
}

// Start the typing effect
if (typedText) {
    typeText(titles[currentIndex], typedText);
}

// Gestion du formulaire de contact
const contactForm = document.getElementById('contactForm');
if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const btn = contactForm.querySelector('.btn-submit');
        const originalText = btn.innerHTML;
        
        // Simulation d'envoi
        btn.innerHTML = '<i class="fas fa-check"></i> Message envoyé !';
        btn.style.background = '#28a745'; // Vert succès
        
        setTimeout(() => {
            contactForm.reset();
            btn.innerHTML = originalText;
            btn.style.background = ''; // Retour au style original
        }, 3000);
    });
}

// Bouton Retour en haut
const backToTop = document.getElementById('backToTop');
if (backToTop) {
    window.addEventListener('scroll', () => {
        if (window.scrollY > 300) {
            backToTop.classList.add('visible');
        } else {
            backToTop.classList.remove('visible');
        }
    });

    backToTop.addEventListener('click', (e) => {
        e.preventDefault();
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
}

// Création des bulles animées
function createBubbles() {
    const container = document.documentElement;
    const numberOfBubbles = 25;
    const colors = ['#18534F', '#226D68', '#FEEAA1', '#D6955B']; // --primary, --secondary, --highlight, --neutral

    for (let i = 0; i < numberOfBubbles; i++) {
        const bubble = document.createElement('div');
        bubble.classList.add('bubble');

        // Taille aléatoire entre 10px et 120px
        const size = Math.random() * 110 + 10;
        bubble.style.width = size + 'px';
        bubble.style.height = size + 'px';

        // Couleur aléatoire
        const randomColor = colors[Math.floor(Math.random() * colors.length)];
        bubble.style.backgroundColor = randomColor;

        // Position horizontale aléatoire
        bubble.style.left = Math.random() * 100 + '%';

        // Délai et durée d'animation aléatoires pour plus de variété
        bubble.style.animationDelay = Math.random() * 10 + 's';
        bubble.style.animationDuration = (Math.random() * 10 + 15) + 's'; // Durée entre 15s et 25s

        container.appendChild(bubble);
    }
}

// Initialiser les bulles au chargement de la page
window.addEventListener('load', createBubbles);

// Gestion de la popup de langue
const langModal = document.getElementById('langModal');
const langButtons = document.querySelectorAll('.btn-lang');
const langChangeBtn = document.getElementById('langChangeBtn');

// Safe stub: update lightbox images after content/lang changes
function updateLightboxImages() {
    try {
        const activeGrid = document.querySelector('.tab-content.active .portfolio-grid');
        if (!activeGrid) return;
        // ensure lightbox image list is up-to-date when opening
        // (actual lightbox builds image list at click time, so noop is fine)
    } catch (e) {
        // swallow errors to avoid breaking other scripts
        console.error('updateLightboxImages error', e);
    }
}

// Ouvrir la popup de langue via le bouton de la nav
if (langChangeBtn) {
    langChangeBtn.addEventListener('click', (e) => {
        e.preventDefault();
        if (langModal) {
            langModal.classList.add('show');
        }
    });
}

// Fonction pour changer la langue
const setLanguage = (lang) => {
    document.documentElement.lang = lang;
    localStorage.setItem('language', lang);

    document.querySelectorAll('[data-key]').forEach(element => {
        const key = element.dataset.key;
        if (translations[lang] && translations[lang][key]) {
            element.innerHTML = translations[lang][key];
        }
    });
    updateLightboxImages(); // Mettre à jour la lightbox après un changement de langue

    // Cas spécial pour l'effet de frappe
    titles = translations[lang].typedTitles;
    currentIndex = 0;
    // On doit relancer l'animation avec les nouvelles traductions
    // Pour éviter les bugs, on arrête l'ancienne et on lance la nouvelle
    if (typedText) {
        // C'est un peu une astuce, on vide le texte pour que la fonction eraseText se termine vite et relance typeText
        typedText.textContent = ''; 
    }
};

window.addEventListener('load', () => {
    const savedLang = localStorage.getItem('language');
    if (savedLang) {
        setLanguage(savedLang);
        updateLightboxImages(); // Initialiser la lightbox pour l'onglet actif au chargement
    }
});

// Gestion des onglets du portfolio
const tabButtons = document.querySelectorAll('.tab-btn');
const tabContents = document.querySelectorAll('.tab-content');

function loadImagesInTab(tabId) {
    const tabContent = document.getElementById(tabId);
    if (tabContent) {
        const images = tabContent.querySelectorAll('img[data-src]');
        images.forEach(img => {
            if (img.dataset.src) {
                // Load original image directly
                img.src = img.dataset.src;
                img.classList.add('is-loading');

                // Add load handler to remove loading class
                img.addEventListener('load', function onLoad() {
                    img.classList.remove('is-loading');
                    img.classList.add('is-loaded');
                    img.removeEventListener('load', onLoad);
                }, { once: true });

                img.removeAttribute('data-src');
            }
        });
    }
}

tabButtons.forEach(button => {
    button.addEventListener('click', () => {
        // Retirer la classe active de tous les boutons
        tabButtons.forEach(btn => btn.classList.remove('active'));
        // Ajouter la classe active au bouton cliqué
        button.classList.add('active');

        // Cacher tous les contenus
        tabContents.forEach(content => content.classList.remove('active'));

        // Afficher le contenu correspondant
        const tabId = button.getAttribute('data-tab');
        const targetContent = document.getElementById(tabId);
        if (targetContent) {
            targetContent.classList.add('active');
            // Charger immédiatement toutes les images de l'onglet
            const images = targetContent.querySelectorAll('img');
            images.forEach(img => {
                if (!img.src || img.src.startsWith('data:')) {
                    const originalSrc = img.dataset.src || img.getAttribute('src');
                    if (originalSrc) {
                        img.src = originalSrc;
                        img.removeAttribute('data-src');
                    }
                }
            });
        }
    });
});

// Charger les images de l'onglet actif au démarrage
document.addEventListener('DOMContentLoaded', () => {
    const activeTab = document.querySelector('.tab-btn.active');
    if (activeTab) {
        const tabId = activeTab.getAttribute('data-tab');
        loadImagesInTab(tabId);
    }
});

// Progressive IntersectionObserver lazy-loading for portfolio images
// Convert existing `src` to `data-src` with a tiny placeholder to avoid immediate full downloads
(() => {
    const placeholder = 'data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///ywAAAAAAQABAAACAUwAOw==';

    function preparePortfolioImages() {
        const imgs = document.querySelectorAll('.portfolio-content img');
        imgs.forEach(img => {
            // ensure attributes for best browser behaviour
            img.loading = 'lazy';
            img.decoding = 'async';

            // original path (relative) that we will look up in manifest
            const orig = img.getAttribute('src') || img.dataset.src || '';

            // if manifest has an entry, prefer its optimized variants
            const manifestEntry = window.imageManifest[orig] || window.imageManifest[orig.replace(/ %20/g, ' ')] || null;

            // if image already has a real src (not a data URI) and no data-src, move it
            if (!img.dataset.src && img.src && !img.src.startsWith('data:')) {
                if (manifestEntry) {
                    if (manifestEntry.src) {
                        img.dataset.src = manifestEntry.src;
                    } else {
                        img.dataset.src = img.src;
                    }
                    if (manifestEntry.srcset) {
                        img.dataset.srcset = manifestEntry.srcset;
                    }
                    img.src = manifestEntry.placeholder || placeholder;
                } else {
                    img.dataset.src = img.src;
                    img.src = placeholder;
                }
            }
        });
    }

    const io = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                if (img.dataset.src) {
                    // Load image immediately when in viewport
                    img.src = img.dataset.src;
                    img.removeAttribute('data-src');
                }
                observer.unobserve(img);
            }
        });
    }, { rootMargin: '50px 0px', threshold: 0.01 }); // More aggressive loading

    function observePortfolioImages() {
        document.querySelectorAll('.portfolio-content img').forEach(img => {
            if (img.dataset.src) {
                // add loading class for visual placeholder
                img.classList.add('is-loading');
                io.observe(img);
            }
        });
    }

    // Prepare images immediately, don't wait for manifest if not ready
    function initImageLoading() {
        // If manifest is ready, use it; otherwise prepare with basic lazy loading
        if (Object.keys(window.imageManifest).length > 0) {
            preparePortfolioImages();
        } else {
            // Basic preparation without manifest
            document.querySelectorAll('.portfolio-content img').forEach(img => {
                if (!img.dataset.src && img.src && !img.src.startsWith('data:')) {
                    img.dataset.src = img.src;
                    img.src = placeholder;
                    img.classList.add('is-loading');
                }
            });
        }
        observePortfolioImages();
    }

    // Initialize immediately when DOM is ready, don't wait for full load
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initImageLoading);
    } else {
        initImageLoading();
    }

    // Update with manifest data when it becomes available (non-blocking)
    if (window.imageManifestPromise) {
        window.imageManifestPromise.then(() => {
            if (Object.keys(window.imageManifest).length > 0) {
                // Re-prepare with manifest data if we used fallback
                preparePortfolioImages();
            }
        }).catch(() => {
            // Manifest failed, but we already have basic lazy loading
        });
    }
})();

// Add loaded class when images finish loading
(function() {
    // When the observer sets the src, attach load handler to swap classes
    const globalObserver = new MutationObserver((mutations) => {
        mutations.forEach(m => {
            if (m.type === 'attributes' && m.attributeName === 'src') {
                const img = m.target;
                if (img && img.tagName === 'IMG' && !img.src.startsWith('data:')) {
                    // Only add load handler if not already loading a data URI
                    img.addEventListener('load', function onLoad() {
                        img.classList.remove('is-loading');
                        img.classList.add('is-loaded');
                        img.removeEventListener('load', onLoad);
                    }, { once: true });
                }
            }
        });
    });

    // observe attribute changes for newly-prepared images
    document.querySelectorAll('.portfolio-content img').forEach(img => {
        globalObserver.observe(img, { attributes: true });
    });
})();

// Gestion de la lightbox
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightbox-img');
const lightboxClose = document.querySelector('.lightbox-close');
const lightboxPrev = document.querySelector('.lightbox-prev');
const lightboxNext = document.querySelector('.lightbox-next');

let currentImages = [];
let lightboxIndex = 0;

// Fonction pour ouvrir la lightbox
function openLightbox(images, index) {
    currentImages = images;
    lightboxIndex = index;
    lightboxImg.src = currentImages[lightboxIndex].src;
    lightbox.classList.add('show');
}

// Fonction pour fermer la lightbox
function closeLightbox() {
    lightbox.classList.remove('show');
}

// Fonction pour aller à l'image précédente
function prevImage() {
    lightboxIndex = (lightboxIndex - 1 + currentImages.length) % currentImages.length;
    lightboxImg.src = currentImages[lightboxIndex].src;
}

// Fonction pour aller à l'image suivante
function nextImage() {
    lightboxIndex = (lightboxIndex + 1) % currentImages.length;
    lightboxImg.src = currentImages[lightboxIndex].src;
}

// Événements pour la lightbox
if (lightboxClose) {
    lightboxClose.addEventListener('click', closeLightbox);
}

if (lightboxPrev) {
    lightboxPrev.addEventListener('click', prevImage);
}

if (lightboxNext) {
    lightboxNext.addEventListener('click', nextImage);
}

// Fermer la lightbox en cliquant en dehors de l'image
lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) {
        closeLightbox();
    }
});

// Gestion des clics sur les images du portfolio
document.addEventListener('click', (e) => {
    if (e.target.closest('.portfolio-item') && e.target.tagName === 'IMG') {
        const portfolioGrid = e.target.closest('.portfolio-grid');
        const images = Array.from(portfolioGrid.querySelectorAll('img'));
        const index = images.indexOf(e.target);
        openLightbox(images, index);
    }
});

// Gestion du clavier pour la lightbox
document.addEventListener('keydown', (e) => {
    if (lightbox.classList.contains('show')) {
        if (e.key === 'Escape') {
            closeLightbox();
        } else if (e.key === 'ArrowLeft') {
            prevImage();
        } else if (e.key === 'ArrowRight') {
            nextImage();
        }
    }
});

langButtons.forEach(btn => {
    btn.addEventListener('click', () => {
        const lang = btn.dataset.lang;
        setLanguage(lang);
        // Fermer la popup
        if (langModal) langModal.classList.remove('show');
    });
});
// Fonction pour ouvrir une vidéo en plein écran
function openVideoFullscreen(video) {
    const fullscreenDiv = document.createElement('div');
    fullscreenDiv.className = 'video-fullscreen';
    
    const videoClone = video.cloneNode(true);
    videoClone.style.width = 'auto';
    videoClone.style.height = 'auto';
    videoClone.style.borderRadius = '0';
    videoClone.controls = true;
    
    // Bouton close
    const closeBtn = document.createElement('button');
    closeBtn.className = 'video-close-btn';
    closeBtn.innerHTML = '<i class="fas fa-times"></i>';
    closeBtn.onclick = () => document.body.removeChild(fullscreenDiv);
    
    // Détecter si la vidéo est en portrait
    videoClone.addEventListener('loadedmetadata', () => {
        if (videoClone.videoHeight > videoClone.videoWidth) {
            fullscreenDiv.classList.add('portrait');
        }
    });
    
    fullscreenDiv.appendChild(videoClone);
    fullscreenDiv.appendChild(closeBtn);
    document.body.appendChild(fullscreenDiv);
    
    // Fermer en cliquant en dehors ou sur Escape
    fullscreenDiv.addEventListener('click', (e) => {
        if (e.target === fullscreenDiv) {
            document.body.removeChild(fullscreenDiv);
        }
    });
    
    document.addEventListener('keydown', function escapeHandler(e) {
        if (e.key === 'Escape') {
            if (document.body.contains(fullscreenDiv)) {
                document.body.removeChild(fullscreenDiv);
            }
            document.removeEventListener('keydown', escapeHandler);
        }
    });
    
    // Lancer la vidéo automatiquement
    videoClone.play();
}