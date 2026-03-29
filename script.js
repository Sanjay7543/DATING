// Sequence Controller
window.addEventListener('DOMContentLoaded', () => {
    const splash = document.getElementById('splash-screen');
    const login = document.getElementById('login-screen');
    const mainApp = document.getElementById('main-app');
    const loginBtn = document.querySelector('.btn-login.phone');

    // 1. Show Splash for 2.5 seconds
    setTimeout(() => {
        splash.classList.remove('active');
        login.classList.add('active'); // Transition to Login
    }, 2500);

    // 2. Transition from Login to Main App
    loginBtn.addEventListener('click', () => {
        login.classList.remove('active');
        mainApp.classList.add('active');
    });
});

// Swipe Logic for Main App
const topCard = document.getElementById('top-card');
document.querySelector('.btn-like').addEventListener('click', () => {
    topCard.style.transform = 'translateX(500px) rotate(30deg)';
    topCard.style.opacity = '0';
    topCard.style.transition = 'all 0.5s ease';
});