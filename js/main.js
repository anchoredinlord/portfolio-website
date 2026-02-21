const sections = document.querySelectorAll('.section');
const navLinks = document.querySelectorAll('.nav-link');
const mobileToggle = document.querySelector('.mobile-toggle');
const aside = document.querySelector('.aside');
const backToTop = document.querySelector('.back-to-top');
const currentYear = document.getElementById('current-year');

const profileUpload = document.getElementById('profile-upload');
const profilePicture = document.getElementById('profile-picture');
const homeProfileUpload = document.getElementById('home-profile-upload');
const homeProfilePicture = document.getElementById('home-profile-picture');

if (currentYear) {
    currentYear.textContent = new Date().getFullYear();
}

mobileToggle.addEventListener('click', () => {
    aside.classList.toggle('active');
    mobileToggle.querySelector('i').classList.toggle('fa-bars');
    mobileToggle.querySelector('i').classList.toggle('fa-times');
});

navLinks.forEach(link => {
    link.addEventListener('click', () => {
        if (window.innerWidth < 1200) {
            aside.classList.remove('active');
            mobileToggle.querySelector('i').classList.remove('fa-times');
            mobileToggle.querySelector('i').classList.add('fa-bars');
        }
    });
});

navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        
        navLinks.forEach(l => l.classList.remove('active'));
        
        link.classList.add('active');
        
        const targetId = link.getAttribute('href').substring(1);
        
        sections.forEach(section => {
            section.classList.remove('active');
        });
        
        
        const targetSection = document.getElementById(targetId);
        if (targetSection) {
            targetSection.classList.add('active');
        }
        
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
});

window.addEventListener('scroll', () => {
    if (window.scrollY > 300) {
        backToTop.classList.add('show');
    } else {
        backToTop.classList.remove('show');
    }
});

backToTop.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

function setupProfileUpload(uploadInput, pictureElement, overlaySelector) {
    if (!uploadInput || !pictureElement) return;
    
    const overlay = document.querySelector(overlaySelector);
    
    if (overlay) {
        overlay.addEventListener('click', () => {
            uploadInput.click();
        });
    }
    
    uploadInput.addEventListener('change', (e) => {
        const file = e.target.files[0];
        if (file) {
            handleProfileUpload(file);
        }
    });
}

function handleProfileUpload(file) {
    const validTypes = ['image/jpeg', 'image/png', 'image/jpg', 'image/gif', 'image/webp'];
    if (!validTypes.includes(file.type)) {
        alert('Please select a valid image file (JPEG, PNG, GIF, WebP)');
        return;
    }
    
    if (file.size > 5 * 1024 * 1024) {
        alert('Image size should be less than 5MB');
        return;
    }
    
    const reader = new FileReader();
    reader.onload = (event) => {
        const imageData = event.target.result;
        
        const allProfilePictures = [
            profilePicture,
            homeProfilePicture
        ];
        
        allProfilePictures.forEach(picture => {
            if (picture) {
                picture.src = imageData;
            }
        });
        
        localStorage.setItem('profilePicture', imageData);
        showUploadSuccess();
    };
    reader.readAsDataURL(file);
}

function showUploadSuccess() {
    const overlays = document.querySelectorAll('.profile-overlay, .profile-overlay-home');
    
    overlays.forEach(overlay => {
        const originalHTML = overlay.innerHTML;
        overlay.innerHTML = '<i class="fas fa-check"></i>';
        
        setTimeout(() => {
            overlay.innerHTML = originalHTML;
        }, 2000);
    });
}

function initializeProfileUploads() {
    setupProfileUpload(profileUpload, profilePicture, '.profile-overlay');
    
    setupProfileUpload(homeProfileUpload, homeProfilePicture, '.profile-overlay-home');
    
    const savedProfilePicture = localStorage.getItem('profilePicture');
    if (savedProfilePicture) {
        const allProfilePictures = [
            profilePicture,
            homeProfilePicture
        ];
        
        allProfilePictures.forEach(picture => {
            if (picture) {
                picture.src = savedProfilePicture;
            }
        });
    }
}

const animateSkills = () => {
    const skillBars = document.querySelectorAll('.skill-progress');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const skillBar = entry.target;
                const width = skillBar.getAttribute('data-width');
                skillBar.style.width = `${width}%`;
            }
        });
    }, { threshold: 0.5 });
    
    skillBars.forEach(skillBar => {
        observer.observe(skillBar);
    });
};

function initializePortfolioFilter() {
    const filterButtons = document.querySelectorAll('.filter-btn');
    const portfolioItems = document.querySelectorAll('.portfolio-item');

    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            filterButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');
            const filterValue = button.getAttribute('data-filter');
            
            portfolioItems.forEach(item => {
                const category = item.getAttribute('data-category');
                
                if (filterValue === 'all' || category === filterValue) {
                    item.style.display = 'block';
                    setTimeout(() => {
                        item.style.opacity = '1';
                        item.style.transform = 'translateY(0)';
                    }, 100);
                } else {
                    item.style.opacity = '0';
                    item.style.transform = 'translateY(20px)';
                    setTimeout(() => {
                        item.style.display = 'none';
                    }, 300);
                }
            });
        });
    });
}

function setupOutsideClickHandler() {
    document.addEventListener('click', (e) => {
        if (!aside.contains(e.target) && !mobileToggle.contains(e.target)) {
            aside.classList.remove('active');
            mobileToggle.querySelector('i').classList.remove('fa-times');
            mobileToggle.querySelector('i').classList.add('fa-bars');
        }
    });
}

document.addEventListener('DOMContentLoaded', () => {
    initializeProfileUploads();
    animateSkills();
    initializePortfolioFilter();
    setupOutsideClickHandler();
    const skillBars = document.querySelectorAll('.skill-progress');
    skillBars.forEach(bar => {
        const width = bar.getAttribute('data-width');
        bar.style.width = `${width}%`;
    });
});


document.addEventListener('DOMContentLoaded', () => {
    const profilePhoto = document.querySelector('.profile-photo-main');
    const homeProfileUpload = document.getElementById('home-profile-upload');
    const homeProfilePicture = document.getElementById('home-profile-picture');

    if (profilePhoto && homeProfileUpload && homeProfilePicture) {
        profilePhoto.addEventListener('click', () => {
            homeProfileUpload.click();
        });
        homeProfileUpload.addEventListener('change', (e) => {
            const file = e.target.files[0];
            if (file) {
                handleProfileUpload(file);
            }
        });
    }
    
    function handleProfileUpload(file) {
        const validTypes = ['image/jpeg', 'image/png', 'image/jpg', 'image/gif'];
        if (!validTypes.includes(file.type)) {
            alert('Please select a valid image file (JPEG, PNG, GIF)');
            return;
        }
        
        if (file.size > 5 * 1024 * 1024) {
            alert('Image size should be less than 5MB');
            return;
        }
        const reader = new FileReader();
        reader.onload = (event) => {
            if (homeProfilePicture) {
                homeProfilePicture.src = event.target.result;
            }

            const sidebarProfile = document.getElementById('profile-picture');
            if (sidebarProfile) {
                sidebarProfile.src = event.target.result;
            }
            
            localStorage.setItem('profilePicture', event.target.result);
            alert('Profile photo updated successfully!');
        };
        reader.readAsDataURL(file);
    }

    const savedProfilePicture = localStorage.getItem('profilePicture');
    if (savedProfilePicture) {
        if (homeProfilePicture) {
            homeProfilePicture.src = savedProfilePicture;
        }
        const sidebarProfile = document.getElementById('profile-picture');
        if (sidebarProfile) {
            sidebarProfile.src = savedProfilePicture;
        }
    }
});
document.addEventListener('DOMContentLoaded', function() {
    const hireMeButtons = document.querySelectorAll('a.btn-primary');
    
    hireMeButtons.forEach(button => {
        const isHireMeButton = button.textContent.includes('Hire') || 
                              button.innerHTML.includes('Hire') ||
                              button.querySelector('.fa-briefcase');
        
        if (isHireMeButton) {
            button.setAttribute('href', '#contact');
            
            button.addEventListener('click', function(e) {
                e.preventDefault();
                
                const contactSection = document.getElementById('contact');
                if (!contactSection) {
                    console.error('Contact section not found!');
                    return;
                }
                document.querySelectorAll('.section').forEach(section => {
                    section.classList.remove('active');
                });

                contactSection.classList.add('active');
                document.querySelectorAll('.nav-link').forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === '#contact') {
                        link.classList.add('active');
                    }
                });
                window.scrollTo({
                    top: 0,
                    behavior: 'smooth'
                });
                
                console.log('Successfully navigated to Contact section');
            });
        }
    });
});