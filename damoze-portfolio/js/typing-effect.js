document.addEventListener('DOMContentLoaded', () => {
    const typed = new Typed('.typing', {
        strings: [
            'Backend Developer',
            'Web Developer', 
            'Database Architect',
            'REST API Specialist',
            'YouTuber'
        ],
        typeSpeed: 100,
        backSpeed: 60,
        backDelay: 1500,
        loop: true,
        showCursor: true,
        cursorChar: '|',
        smartBackspace: true
    });
});