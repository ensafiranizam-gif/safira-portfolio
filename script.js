// Animate skill cards on page load

document.addEventListener('DOMContentLoaded', () => {

    const skillCards = document.querySelectorAll('.skill-card');

    skillCards.forEach((card, index) => {

        setTimeout(() => {

            card.style.opacity = '1';

            card.style.transform = 'translateY(0)';

        }, index * 200);

    });

});

// Alert for PPT link click

const pptButton = document.querySelector('.ppt-link a');

pptButton.addEventListener('click', () => {

    alert('Opening Safira\'s Portfolio PPT...');

});