const products = [
    { id: 1, name: "Minimalist Curve Ring", price: 12000, category: "Ring", image: "https://images.unsplash.com/photo-1605100804763-247f67b3557e?q=80&w=1000&auto=format&fit=crop" },
    { id: 2, name: "Hammered Silver Band", price: 15400, category: "Ring", image: "https://images.unsplash.com/photo-1598560917505-59a3ad559071?q=80&w=1000&auto=format&fit=crop" },
    { id: 3, name: "Celestial Chain Necklace", price: 24000, category: "Necklace", image: "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?q=80&w=1000&auto=format&fit=crop" },
    { id: 4, name: "Lunar Phase Pendant", price: 18900, category: "Necklace", image: "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?q=80&w=1000&auto=format&fit=crop" },
    { id: 5, name: "Obsidian Inset Ring", price: 32000, category: "Ring", image: "https://images.unsplash.com/photo-1617038220319-276d3cfab638?q=80&w=1000&auto=format&fit=crop" },
    { id: 6, name: "Archaic Hoop Earrings", price: 9800, category: "Earrings", image: "https://images.unsplash.com/photo-1535632787350-4e68ef0ac584?q=80&w=1000&auto=format&fit=crop" },
    { id: 7, name: "Silk Thread Bracelet", price: 14000, category: "Bracelet", image: "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?q=80&w=1000&auto=format&fit=crop" },
    { id: 8, name: "Raw Tektite Necklace", price: 21000, category: "Necklace", image: "https://images.unsplash.com/photo-1602173574767-37ac01994b2a?q=80&w=1000&auto=format&fit=crop" }
];

let cart = [];
let currentCategory = 'All';

// Filter and Scroll helper
function filterAndScroll(category) {
    currentCategory = category;
    displayProducts();

    // Update Title
    const title = document.getElementById('collection-title');
    title.textContent = category === 'All' ? 'New Arrivals' : category + 's';

    // Close mobile menu if open
    const mobileMenu = document.getElementById('mobile-menu');
    mobileMenu.style.maxHeight = '0';
    setTimeout(() => mobileMenu.classList.add('hidden'), 300);

    // Smooth scroll to products
    scrollToSection('products');
}

// Generic scroll helper
function scrollToSection(id) {
    const element = document.getElementById(id);
    if (element) {
        const headerOffset = 80;
        const elementPosition = element.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

        window.scrollTo({
            top: offsetPosition,
            behavior: "smooth"
        });
    }
}

// Mobile Menu Toggle
function toggleMobileMenu() {
    const menu = document.getElementById('mobile-menu');
    const icon = document.getElementById('menu-icon');

    if (menu.classList.contains('hidden')) {
        menu.classList.remove('hidden');
        setTimeout(() => {
            menu.style.maxHeight = '300px';
        }, 10);
        icon.classList.replace('fa-bars-staggered', 'fa-xmark');
    } else {
        menu.style.maxHeight = '0';
        icon.classList.replace('fa-xmark', 'fa-bars-staggered');
        setTimeout(() => {
            menu.classList.add('hidden');
        }, 300);
    }
}

// Initialize Products
function displayProducts() {
    const grid = document.getElementById('product-grid');
    const filtered = currentCategory === 'All'
        ? products
        : products.filter(p => p.category === currentCategory);

    grid.innerHTML = filtered.map(p => `
        <div class="product-card group cursor-pointer fade-in">
            <div class="relative overflow-hidden bg-gray-100 aspect-[3/4] mb-6">
                <img src="${p.image}" alt="${p.name}" class="product-image w-full h-full object-cover">
                <div class="absolute inset-0 bg-black/0 group-hover:bg-black/5 transition-colors flex items-end justify-center p-6">
                    <button onclick="addToCart(${p.id})" class="w-full bg-white text-black text-[10px] font-bold py-4 tracking-[0.3em] translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500 shadow-sm uppercase">Add to Bag</button>
                </div>
            </div>
            <div class="text-center px-2">
                <p class="text-[9px] text-gray-400 tracking-[0.3em] mb-2 uppercase">${p.category}</p>
                <h4 class="text-xs font-bold tracking-widest mb-2 uppercase">${p.name}</h4>
                <p class="text-xs text-gray-800 font-cinzel">¥${p.price.toLocaleString()}</p>
            </div>
        </div>
    `).join('');
}

// Cart Logic
function toggleCart(show) {
    const sidebar = document.getElementById('cart-sidebar');
    const overlay = document.getElementById('cart-overlay');
    if (show) {
        sidebar.classList.remove('translate-x-full');
        overlay.classList.remove('hidden');
        setTimeout(() => overlay.style.opacity = '1', 10);
    } else {
        sidebar.classList.add('translate-x-full');
        overlay.style.opacity = '0';
        setTimeout(() => overlay.classList.add('hidden'), 500);
    }
}

function addToCart(id) {
    const product = products.find(p => p.id === id);
    const existing = cart.find(item => item.id === id);

    if (existing) {
        existing.quantity += 1;
    } else {
        cart.push({ ...product, quantity: 1 });
    }

    updateCartUI();
    showToast();
    toggleCart(true); // Open cart on add
}

function removeFromCart(id) {
    cart = cart.filter(item => item.id !== id);
    updateCartUI();
}

function updateCartUI() {
    const itemsContainer = document.getElementById('cart-items');
    const countElement = document.getElementById('cart-count');
    const totalElement = document.getElementById('cart-total');
    const emptyMsg = document.getElementById('empty-cart-msg');

    const totalCount = cart.reduce((acc, item) => acc + item.quantity, 0);
    countElement.textContent = totalCount;

    if (cart.length === 0) {
        emptyMsg.classList.remove('hidden');
        itemsContainer.innerHTML = '';
        totalElement.textContent = '¥0';
        return;
    }

    emptyMsg.classList.add('hidden');
    let total = 0;

    itemsContainer.innerHTML = cart.map(item => {
        total += item.price * item.quantity;
        return `
            <div class="flex space-x-6 fade-in border-b border-gray-50 pb-6 last:border-0">
                <div class="w-20 h-24 shrink-0 overflow-hidden bg-gray-100">
                    <img src="${item.image}" alt="${item.name}" class="w-full h-full object-cover">
                </div>
                <div class="flex-1 flex flex-col justify-between py-1">
                    <div>
                        <h5 class="text-[10px] font-bold tracking-widest uppercase mb-1">${item.name}</h5>
                        <p class="text-[10px] text-gray-400">¥${item.price.toLocaleString()} &times; ${item.quantity}</p>
                    </div>
                    <button onclick="removeFromCart(${item.id})" class="text-[9px] text-gray-300 underline uppercase tracking-[0.2em] text-left hover:text-black transition-colors">Remove</button>
                </div>
            </div>
        `;
    }).join('');

    totalElement.textContent = `¥${total.toLocaleString()}`;
}

function showToast() {
    const toast = document.getElementById('toast');
    toast.style.opacity = '1';
    toast.style.transform = 'translate(-50%, -20px)';
    setTimeout(() => {
        toast.style.opacity = '0';
        toast.style.transform = 'translate(-50%, 0)';
    }, 2500);
}

// Init
window.onload = () => {
    displayProducts();

    // Add scroll effect to header
    window.addEventListener('scroll', () => {
        const nav = document.querySelector('nav');
        if (window.scrollY > 50) {
            nav.classList.add('py-2', 'shadow-sm');
            nav.classList.remove('py-0');
        } else {
            nav.classList.remove('py-2', 'shadow-sm');
        }
    });
};
