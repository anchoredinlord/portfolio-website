document.addEventListener('DOMContentLoaded', () => {
    const styleSwitcherToggle = document.querySelector('.style-switcher-toggler');
    const styleSwitcher = document.querySelector('.style-switcher');
    const dayNight = document.querySelector('.day-night');
    const colorButtons = document.querySelectorAll('.colors span');
    const contactForm = document.getElementById('contact-form');
    
    if (styleSwitcherToggle) {
        styleSwitcherToggle.addEventListener('click', () => {
            styleSwitcher.classList.toggle('open');
        });
    }
    
    window.addEventListener('scroll', () => {
        if (styleSwitcher && styleSwitcher.classList.contains('open')) {
            styleSwitcher.classList.remove('open');
        }
    });
    
    if (dayNight) {
        dayNight.addEventListener('click', () => {
            document.body.classList.toggle('dark');
            const icon = dayNight.querySelector('i');
            
            if (document.body.classList.contains('dark')) {
                icon.classList.remove('fa-moon');
                icon.classList.add('fa-sun');
                localStorage.setItem('theme', 'dark');
            } else {
                icon.classList.remove('fa-sun');
                icon.classList.add('fa-moon');
                localStorage.setItem('theme', 'light');
            }
        });
    }
    
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'dark') {
        document.body.classList.add('dark');
        if (dayNight) {
            dayNight.querySelector('i').classList.remove('fa-moon');
            dayNight.querySelector('i').classList.add('fa-sun');
        }
    }
    
    colorButtons.forEach(button => {
        button.addEventListener('click', () => {
            const color = button.getAttribute('data-color');
            document.documentElement.style.setProperty('--primary-color', color);
            
            localStorage.setItem('theme-color', color);
            colorButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');
        });
    });

    const savedColor = localStorage.getItem('theme-color');
    if (savedColor) {
        document.documentElement.style.setProperty('--primary-color', savedColor);
        colorButtons.forEach(button => {
            if (button.getAttribute('data-color') === savedColor) {
                button.classList.add('active');
            }
        });
    }

    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();

            const formData = new FormData(contactForm);
            const data = Object.fromEntries(formData);
            const submitBtn = contactForm.querySelector('button[type="submit"]');
            const originalText = submitBtn.innerHTML;
            submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
            submitBtn.disabled = true;
    
            setTimeout(() => {
                showMessage(
                    'Message sent successfully! For now, please email me directly at hello@damoze.dev. We\'ll add the Node.js email API soon.',
                    'success'
                );
                contactForm.reset();
                submitBtn.innerHTML = originalText;
                submitBtn.disabled = false;
                
            }, 1500); //  network delay
        });
    }

    function showMessage(message, type) {
        const existingMessage = document.querySelector('.form-message');
        if (existingMessage) {
            existingMessage.remove();
        }
        const messageDiv = document.createElement('div');
        messageDiv.className = `form-message ${type}`;
        messageDiv.innerHTML = `
            <div class="message-content">
                <i class="fas fa-${type === 'success' ? 'check-circle' : 'exclamation-circle'}"></i>
                <span>${message}</span>
            </div>
            <button class="message-close"><i class="fas fa-times"></i></button>
        `;
        contactForm.parentNode.insertBefore(messageDiv, contactForm);
        
        messageDiv.querySelector('.message-close').addEventListener('click', () => {
            messageDiv.remove();
        });
        
        setTimeout(() => {
            if (messageDiv.parentNode) {
                messageDiv.remove();
            }
        }, 5000);
    }
    
    const skillBars = document.querySelectorAll('.skill-progress');
    skillBars.forEach(bar => {
        const width = bar.getAttribute('data-width');
        bar.style.width = `${width}%`;
    });
});