// Menu Data
const menuItems = {
    starters: [
        { name: 'Paneer Tikka', price: '₹280', desc: 'Cottage cheese marinated in spices, grilled in tandoor', emoji: '🧀', veg: true },
        { name: 'Chicken Seekh Kebab', price: '₹320', desc: 'Minced chicken with aromatic spices, char-grilled', emoji: '🍢', veg: false },
        { name: 'Tandoori Mushroom', price: '₹260', desc: 'Button mushrooms in spicy marinade, grilled fresh', emoji: '🍄', veg: true },
        { name: 'Fish Tikka', price: '₹380', desc: 'Fresh fish fillets marinated in tandoori spices', emoji: '🐟', veg: false },
        { name: 'Hara Bhara Kebab', price: '₹220', desc: 'Spinach and green pea patties with mint chutney', emoji: '🥬', veg: true },
        { name: 'Chicken Malai Tikka', price: '₹340', desc: 'Creamy chicken pieces grilled to perfection', emoji: '🍗', veg: false }
    ],
    mains: [
        { name: 'Butter Chicken', price: '₹380', desc: 'Tender chicken in rich tomato-butter gravy', emoji: '🍗', veg: false },
        { name: 'Dal Makhani', price: '₹220', desc: 'Black lentils slow-cooked overnight with cream', emoji: '🥘', veg: true },
        { name: 'Paneer Butter Masala', price: '₹280', desc: 'Cottage cheese in creamy tomato gravy', emoji: '🧈', veg: true },
        { name: 'Mutton Rogan Josh', price: '₹450', desc: 'Kashmiri-style aromatic mutton curry', emoji: '🍖', veg: false },
        { name: 'Chicken Biryani', price: '₹360', desc: 'Fragrant basmati rice with spiced chicken', emoji: '🍚', veg: false },
        { name: 'Veg Biryani', price: '₹280', desc: 'Aromatic rice with seasonal vegetables', emoji: '🍛', veg: true }
    ],
    breads: [
        { name: 'Butter Naan', price: '₹60', desc: 'Soft leavened bread brushed with butter', emoji: '🫓', veg: true },
        { name: 'Garlic Naan', price: '₹75', desc: 'Naan topped with fresh garlic and coriander', emoji: '🧄', veg: true },
        { name: 'Stuffed Kulcha', price: '₹90', desc: 'Bread stuffed with spiced potato filling', emoji: '🥙', veg: true },
        { name: 'Tandoori Roti', price: '₹40', desc: 'Traditional whole wheat bread from tandoor', emoji: '🫓', veg: true },
        { name: 'Laccha Paratha', price: '₹70', desc: 'Layered flaky bread with butter', emoji: '🥞', veg: true },
        { name: 'Cheese Naan', price: '₹95', desc: 'Naan stuffed with melted cheese', emoji: '🧀', veg: true }
    ],
    desserts: [
        { name: 'Gulab Jamun', price: '₹120', desc: 'Milk dumplings soaked in rose sugar syrup', emoji: '🍩', veg: true },
        { name: 'Rasmalai', price: '₹140', desc: 'Soft cottage cheese patties in saffron milk', emoji: '🥛', veg: true },
        { name: 'Phirni', price: '₹100', desc: 'Traditional rice pudding with cardamom', emoji: '🍮', veg: true },
        { name: 'Kulfi', price: '₹90', desc: 'Traditional Indian ice cream with pistachios', emoji: '🍦', veg: true },
        { name: 'Gajar Halwa', price: '₹130', desc: 'Warm carrot pudding with nuts', emoji: '🥕', veg: true },
        { name: 'Jalebi', price: '₹80', desc: 'Crispy spirals soaked in sugar syrup', emoji: '🥨', veg: true }
    ]
};

// DOM Elements
const menuGrid = document.getElementById('menuGrid');
const menuTabs = document.querySelectorAll('.menu-tab');
const navbar = document.getElementById('navbar');
const mobileMenuBtn = document.getElementById('mobileMenuBtn');

// Render Menu Items
function renderMenu(category) {
    const items = menuItems[category];
    menuGrid.innerHTML = items.map(item => `
        <div class="menu-item">
            <div class="menu-item-img">
                <div class="img-placeholder" style="font-size: 2.5rem;">${item.emoji}</div>
            </div>
            <div class="menu-item-content">
                <div class="menu-item-header">
                    <h4>${item.name}</h4>
                    <span class="price">${item.price}</span>
                </div>
                <p>${item.desc}</p>
                <span class="tag ${item.veg ? 'veg' : 'non-veg'}">${item.veg ? 'Veg' : 'Non-Veg'}</span>
            </div>
        </div>
    `).join('');
}

// Menu Tab Click Handler
menuTabs.forEach(tab => {
    tab.addEventListener('click', () => {
        menuTabs.forEach(t => t.classList.remove('active'));
        tab.classList.add('active');
        renderMenu(tab.dataset.cat);
    });
});

// Initial Render
renderMenu('starters');

// Navbar Scroll Effect
let lastScroll = 0;
window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    if (currentScroll > 100) {
        navbar.style.background = 'rgba(13, 13, 13, 0.98)';
        navbar.style.boxShadow = '0 4px 30px rgba(0, 0, 0, 0.3)';
    } else {
        navbar.style.background = 'rgba(13, 13, 13, 0.9)';
        navbar.style.boxShadow = 'none';
    }
    lastScroll = currentScroll;
});

// Mobile Menu Toggle
mobileMenuBtn.addEventListener('click', () => {
    const navLinks = document.querySelector('.nav-links');
    navLinks.style.display = navLinks.style.display === 'flex' ? 'none' : 'flex';
    navLinks.style.flexDirection = 'column';
    navLinks.style.position = 'absolute';
    navLinks.style.top = '100%';
    navLinks.style.left = '0';
    navLinks.style.right = '0';
    navLinks.style.background = 'rgba(13, 13, 13, 0.98)';
    navLinks.style.padding = '2rem';
    navLinks.style.gap = '1rem';
});

// Smooth Scroll for Navigation Links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    });
});

// Intersection Observer for Animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Animate sections on scroll
document.querySelectorAll('section').forEach(section => {
    section.style.opacity = '0';
    section.style.transform = 'translateY(30px)';
    section.style.transition = 'all 0.8s ease';
    observer.observe(section);
});

// Reset hero section (always visible)
document.querySelector('.hero').style.opacity = '1';
document.querySelector('.hero').style.transform = 'translateY(0)';

// Add floating animation to specialty cards
document.querySelectorAll('.specialty-card').forEach((card, index) => {
    card.style.animationDelay = `${index * 0.2}s`;
});

console.log('🔥 Grilled Baked Boiled - Website Loaded Successfully!');
