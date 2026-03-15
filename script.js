// Simple Chart Canvas (No external lib)
const canvas = document.getElementById('chart');
const ctx = canvas.getContext('2d');
canvas.width = 600; canvas.height = 300;

ctx.fillStyle = '#4ecdc4'; ctx.fillRect(50, 250, 100, -200); // Followers
ctx.fillStyle = '#ff6b6b'; ctx.fillRect(170, 250, 100, -150); // Engagements
ctx.fillStyle = '#45b7d1'; ctx.fillRect(290, 250, 100, -100); // Reach

ctx.fillStyle = 'black'; ctx.font = '16px Arial';
ctx.fillText('Followers: 150', 55, 240);
ctx.fillText('Engagements: 120', 175, 240);
ctx.fillText('Reach: 500', 295, 240);

// Smooth scroll for nav
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        document.querySelector(this.getAttribute('href')).scrollIntoView({ behavior: 'smooth' });
    });
});
