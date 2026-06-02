// Gonrair Website - Main JavaScript

document.addEventListener('DOMContentLoaded', function() {
    initDarkMode();
    initLanguageSwitcher();
    initMobileMenu();
    initScrollAnimations();
    initNavbarScroll();
    initContactForm();
    initProductFilter();
});

// ==================== 深色模式 ====================
function initDarkMode() {
    const darkModeToggle = document.getElementById('darkModeToggle');
    const mobileDarkModeToggle = document.getElementById('mobileDarkModeToggle');
    
    if (darkModeToggle) {
        darkModeToggle.addEventListener('click', toggleDarkMode);
    }
    
    if (mobileDarkModeToggle) {
        mobileDarkModeToggle.addEventListener('click', toggleDarkMode);
    }
    
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'dark' || (!savedTheme && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
        document.documentElement.classList.add('dark');
    } else {
        document.documentElement.classList.remove('dark');
    }
}

function toggleDarkMode() {
    document.documentElement.classList.toggle('dark');
    const isDark = document.documentElement.classList.contains('dark');
    localStorage.setItem('theme', isDark ? 'dark' : 'light');
}

// ==================== 語言切換 ====================
const translations = {
    'zh-TW': {
        'nav.home': '首頁',
        'nav.products': '產品',
        'nav.about': '關於我們',
        'nav.contact': '聯繫我們',
        
        'hero.title': '守護家人<br><span class="bg-gradient-to-r from-primary-500 to-primary-700 bg-clip-text text-transparent">清新呼吸</span>',
        'hero.subtitle': 'Gonrair 家用母嬰級空氣淨化器，為您和家人創造健康、安全的居住環境。低音運行、高效過濾，讓每一次呼吸都安心。',
        'hero.cta.products': '瀏覽產品',
        'hero.cta.contact': '立即諮詢',
        'hero.stat.noise': '超低噪音',
        'hero.stat.filtration': '過濾效率',
        'hero.stat.protection': '全天守護',
        'hero.badge.safe': '安全認證',
        
        'features.title': '為何選擇 Gonrair？',
        'features.subtitle': '我們致力於提供最優質的空氣淨化解決方案，守護每一位家人的健康',
        'features.item1.title': '超靜音設計',
        'features.item1.desc': '運行音量低於45dB，不影響睡眠，特別適合母嬰家庭使用',
        'features.item2.title': 'HEPA 高效過濾',
        'features.item2.desc': '醫療級 HEPA 濾網，有效去除 99.97% 的細菌、病毒和過敏原',
        'features.item3.title': '負離子技術',
        'features.item3.desc': '釋放高濃度負離子，主動淨化空氣，消除異味和有害氣體',
        'features.item4.title': '節能環保',
        'features.item4.desc': '低功耗設計，24小時持續運作僅需少量電力，環保又省錢',
        
        'products.title': '明星產品',
        'products.subtitle': '精心研發的空氣淨化系列，滿足不同場景需求',
        'products.viewDetails': '查看詳情',
        'products.viewAll': '查看全部產品',
        'products.item1.name': '家用母嬰級淨化器',
        'products.item1.desc': '大面積覆蓋 · 靜音運行 · 智能控制',
        'products.item1.price': '諮詢報價',
        'products.item2.name': '桌面負離子淨化器',
        'products.item2.desc': '藍牙音響 · LED燈光 · 迷你便攜',
        'products.item2.price': '諮詢報價',
        'products.item3.name': '車載空氣淨化器',
        'products.item3.desc': '香薰功能 · 小夜灯模式 · 超輕便攜',
        'products.item3.price': '諮詢報價',
        'products.item4.name': '活氧殺菌機',
        'products.item4.desc': '果蔬消毒 · 除農殘 · 定時功能',
        'products.item4.price': '諮詢報價',
        
        'trust.title': '值得信賴的品牌',
        'trust.subtitle': '30年行業經驗，服務全球100多個國家',
        'trust.metric1': '平方米廠房面積',
        'trust.metric2': '日均產量（件）',
        'trust.metric3': '年行業經驗',
        'trust.metric4': '出口國家數量',
        
        'cta.title': '準備好改善您家的空氣品質了嗎？',
        'cta.subtitle': '立即聯繫我們，獲取專屬的空氣淨化解決方案和最優惠報價',
        'cta.button': '免費諮詢',
        
        'footer.companyDesc': 'INFOREACH PLAYFUN LIMITED - 專注於空氣淨化技術研發與製造，致力於為全球家庭提供健康、安全的呼吸環境解決方案。',
        'footer.quickLinks': '快速連結',
        'footer.contactInfo': '聯繫資訊'
    },
    'en': {
        'nav.home': 'Home',
        'nav.products': 'Products',
        'nav.about': 'About Us',
        'nav.contact': 'Contact Us',
        
        'hero.title': 'Protect Your Family<br><span class="bg-gradient-to-r from-primary-500 to-primary-700 bg-clip-text text-transparent">Breathe Fresh</span>',
        'hero.subtitle': 'Gonrair Home & Baby Air Purifier creates a healthy, safe living environment for you and your family. Ultra-quiet operation, high-efficiency filtration for peace of mind with every breath.',
        'hero.cta.products': 'Browse Products',
        'hero.cta.contact': 'Contact Now',
        'hero.stat.noise': 'Ultra Quiet',
        'hero.stat.filtration': 'Filtration Rate',
        'hero.stat.protection': '24H Protection',
        'hero.badge.safe': 'Safety Certified',
        
        'features.title': 'Why Choose Gonrair?',
        'features.subtitle': 'We are committed to providing the best air purification solutions to protect every family member\'s health',
        'features.item1.title': 'Ultra-Quiet Design',
        'features.item1.desc': 'Operating noise below 45dB, won\'t disturb sleep, perfect for families with babies',
        'features.item2.title': 'HEPA High-Efficiency Filtration',
        'features.item2.desc': 'Medical-grade HEPA filter removes 99.97% of bacteria, viruses and allergens',
        'features.item3.title': 'Negative Ion Technology',
        'features.item3.desc': 'Releases high concentration of negative ions to actively purify air and eliminate odors',
        'features.item4.title': 'Energy Efficient',
        'features.item4.desc': 'Low power design, 24-hour operation consumes minimal electricity, eco-friendly and cost-saving',
        
        'products.title': 'Featured Products',
        'products.subtitle': 'Carefully developed air purification series for different scenarios',
        'products.viewDetails': 'View Details',
        'products.viewAll': 'View All Products',
        'products.item1.name': 'Home & Baby Air Purifier',
        'products.item1.desc': 'Large Coverage · Whisper Quiet · Smart Control',
        'products.item1.price': 'Request Quote',
        'products.item2.name': 'Desktop Ion Air Purifier',
        'products.item2.desc': 'Bluetooth Speaker · LED Light · Mini Portable',
        'products.item2.price': 'Request Quote',
        'products.item3.name': 'Car Air Purifier',
        'products.item3.desc': 'Aromatherapy · Night Light Mode · Ultra Lightweight',
        'products.item3.price': 'Request Quote',
        'products.item4.name': 'Ozone Sterilizer',
        'products.item4.desc': 'Produce Disinfection · Pesticide Removal · Timer Function',
        'products.item4.price': 'Request Quote',
        
        'trust.title': 'Trusted Brand',
        'trust.subtitle': '30 years of industry experience, serving 100+ countries worldwide',
        'trust.metric1': 'sqm Factory Area',
        'trust.metric2': 'Daily Output (units)',
        'trust.metric3': 'Years Experience',
        'trust.metric4': 'Export Countries',
        
        'cta.title': 'Ready to Improve Your Indoor Air Quality?',
        'cta.subtitle': 'Contact us now to get a dedicated air purification solution and the best quote',
        'cta.button': 'Free Consultation',
        
        'footer.companyDesc': 'INFOREACH PLAYFUN LIMITED - Specializing in air purification R&D and manufacturing, committed to providing healthy and safe breathing environment solutions for families worldwide.',
        'footer.quickLinks': 'Quick Links',
        'footer.contactInfo': 'Contact Info'
    }
};

let currentLang = localStorage.getItem('language') || 'zh-TW';

function initLanguageSwitcher() {
    const langSelect = document.getElementById('langSelect');
    const mobileLangSelect = document.getElementById('mobileLangSelect');
    
    if (langSelect) {
        langSelect.value = currentLang;
        langSelect.addEventListener('change', (e) => switchLanguage(e.target.value));
    }
    
    if (mobileLangSelect) {
        mobileLangSelect.value = currentLang;
        mobileLangSelect.addEventListener('change', (e) => switchLanguage(e.target.value));
    }
    
    applyTranslations(currentLang);
}

function switchLanguage(lang) {
    currentLang = lang;
    localStorage.setItem('language', lang);
    
    document.getElementById('langSelect').value = lang;
    const mobileLangSelect = document.getElementById('mobileLangSelect');
    if (mobileLangSelect) mobileLangSelect.value = lang;
    
    applyTranslations(lang);
}

function applyTranslations(lang) {
    const elements = document.querySelectorAll('[data-i18n]');
    elements.forEach(el => {
        const key = el.getAttribute('data-i18n');
        if (translations[lang] && translations[lang][key]) {
            if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') {
                el.placeholder = translations[lang][key];
            } else {
                el.innerHTML = translations[lang][key];
            }
        }
    });
    
    document.documentElement.lang = lang === 'zh-TW' ? 'zh-TW' : 'en';
}

// ==================== 移動端菜單 ====================
function initMobileMenu() {
    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
    const mobileMenu = document.getElementById('mobileMenu');
    
    if (mobileMenuBtn && mobileMenu) {
        mobileMenuBtn.addEventListener('click', () => {
            mobileMenu.classList.toggle('hidden');
        });
        
        mobileMenu.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                mobileMenu.classList.add('hidden');
            });
        });
    }
}

// ==================== 滾動動畫 ====================
function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, observerOptions);
    
    document.querySelectorAll('.fade-in').forEach(el => {
        observer.observe(el);
    });
}

// ==================== 導航欄滾動效果 ====================
function initNavbarScroll() {
    const navbar = document.getElementById('navbar');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar?.classList.add('shadow-lg');
        } else {
            navbar?.classList.remove('shadow-lg');
        }
    });
}

// ==================== 聯繫表單 ====================
function initContactForm() {
    const form = document.getElementById('contactForm');
    const successMessage = document.getElementById('formSuccess');
    
    if (form) {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const formData = new FormData(form);
            const data = Object.fromEntries(formData.entries());
            
            console.log('Form submitted:', data);
            
            form.style.display = 'none';
            successMessage?.classList.remove('hidden');
            
            setTimeout(() => {
                form.reset();
                form.style.display = 'block';
                successMessage?.classList.add('hidden');
            }, 5000);
        });
    }
}

// ==================== 產品篩選（產品頁面） ====================
function initProductFilter() {
    const filterButtons = document.querySelectorAll('.filter-btn');
    const productCards = document.querySelectorAll('[data-category]');
    
    if (filterButtons.length > 0) {
        filterButtons.forEach(btn => {
            btn.addEventListener('click', () => {
                const category = btn.getAttribute('data-category');
                
                filterButtons.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                
                productCards.forEach(card => {
                    if (category === 'all' || card.getAttribute('data-category') === category) {
                        card.style.display = '';
                        setTimeout(() => {
                            card.style.opacity = '1';
                            card.style.transform = 'translateY(0)';
                        }, 10);
                    } else {
                        card.style.opacity = '0';
                        card.style.transform = 'translateY(20px)';
                        setTimeout(() => {
                            card.style.display = 'none';
                        }, 300);
                    }
                });
            });
        });
    }
}

// ==================== 圖片懶加載優化 ====================
if ('loading' in HTMLImageElement.prototype) {
    const images = document.querySelectorAll('img[loading="lazy"]');
    images.forEach(img => {
        img.src = img.src;
    });
} else {
    const script = document.createElement('script');
    script.src = 'https://cdnjs.cloudflare.com/ajax/libs/lazysizes/5.3.2/lazysizes.min.js';
    document.body.appendChild(script);
}

// ==================== 平滑滾動 ====================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// ==================== 頁面性能優化 ====================
window.addEventListener('load', () => {
    document.body.classList.add('loaded');
    
    const preloader = document.getElementById('preloader');
    if (preloader) {
        preloader.style.opacity = '0';
        setTimeout(() => {
            preloader.style.display = 'none';
        }, 500);
    }
});

console.log('Gonrair Website Loaded Successfully');