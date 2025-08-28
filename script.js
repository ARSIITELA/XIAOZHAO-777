/**
 * 小沼个人网站 - 主要交互脚本
 * 实现非下滑式模块切换、动画效果和数据渲染
 */

// 全局变量
let currentSection = 'home';
let isTransitioning = false;

// DOM 加载完成后初始化
document.addEventListener('DOMContentLoaded', function() {
    preloadBackgroundImages();
    initializeNavigation();
    initializeInteractions();
    loadContent();
    initializeMobileGestures();
});

/**
 * 预加载背景图片并控制加载指示器
 */
function preloadBackgroundImages() {
    const images = ['./pppp.png', './llll.jpg', './9876.jpg'];
    let loadedCount = 0;
    const totalImages = images.length;
    
    const loadingIndicator = document.getElementById('loading-indicator');
    
    images.forEach(src => {
        const img = new Image();
        img.onload = () => {
            loadedCount++;
            if (loadedCount === totalImages) {
                // 所有图片加载完成，延迟隐藏加载指示器
                setTimeout(() => {
                    if (loadingIndicator) {
                        loadingIndicator.style.opacity = '0';
                        setTimeout(() => {
                            loadingIndicator.style.display = 'none';
                        }, 1000);
                    }
                }, 500);
            }
        };
        img.onerror = () => {
            loadedCount++;
            if (loadedCount === totalImages) {
                // 即使有图片加载失败，也隐藏加载指示器
                setTimeout(() => {
                    if (loadingIndicator) {
                        loadingIndicator.style.opacity = '0';
                        setTimeout(() => {
                            loadingIndicator.style.display = 'none';
                        }, 1000);
                    }
                }, 500);
            }
        };
        img.src = src;
    });
}

/**
 * 初始化导航系统
 */
function initializeNavigation() {
    // 汉堡菜单功能
    initializeHamburgerMenu();
    
    // 桌面端导航（已移除，现在使用汉堡菜单）
    const navItems = document.querySelectorAll('.nav-item');
    navItems.forEach(item => {
        item.addEventListener('click', (e) => {
            e.preventDefault();
            const section = item.getAttribute('data-section');
            switchSection(section);
        });
    });
    
    // 移动端导航
    const mobileNavItems = document.querySelectorAll('.mobile-nav-item');
    mobileNavItems.forEach(item => {
        item.addEventListener('click', (e) => {
            e.preventDefault();
            const section = item.getAttribute('data-section');
            switchSection(section);
        });
    });
    
    // 汉堡菜单导航
    const hamburgerNavItems = document.querySelectorAll('.hamburger-nav-item');
    hamburgerNavItems.forEach(item => {
        item.addEventListener('click', (e) => {
            e.preventDefault();
            const section = item.getAttribute('data-section');
            switchSection(section);
            closeHamburgerMenu(); // 点击后关闭菜单
        });
    });
    
    // 首页进入按钮
    const enterBtn = document.getElementById('enter-btn');
    if (enterBtn) {
        enterBtn.addEventListener('click', () => {
            switchSection('resume');
        });
    }
}

/**
 * 初始化汉堡菜单功能
 */
function initializeHamburgerMenu() {
    const hamburgerBtn = document.getElementById('hamburger-btn');
    const hamburgerOverlay = document.getElementById('hamburger-overlay');
    
    if (hamburgerBtn && hamburgerOverlay) {
        // 汉堡按钮点击事件
        hamburgerBtn.addEventListener('click', toggleHamburgerMenu);
        
        // 点击覆盖层关闭菜单
        hamburgerOverlay.addEventListener('click', (e) => {
            if (e.target === hamburgerOverlay) {
                closeHamburgerMenu();
            }
        });
        
        // ESC键关闭菜单
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && hamburgerOverlay.classList.contains('active')) {
                closeHamburgerMenu();
            }
        });
    }
}

/**
 * 切换汉堡菜单状态
 */
function toggleHamburgerMenu() {
    const hamburgerBtn = document.getElementById('hamburger-btn');
    const hamburgerOverlay = document.getElementById('hamburger-overlay');
    
    if (hamburgerBtn.classList.contains('active')) {
        closeHamburgerMenu();
    } else {
        openHamburgerMenu();
    }
}

/**
 * 打开汉堡菜单
 */
function openHamburgerMenu() {
    const hamburgerBtn = document.getElementById('hamburger-btn');
    const hamburgerOverlay = document.getElementById('hamburger-overlay');
    
    hamburgerBtn.classList.add('active');
    hamburgerOverlay.classList.add('active');
    document.body.style.overflow = 'hidden'; // 防止背景滚动
}

/**
 * 关闭汉堡菜单
 */
function closeHamburgerMenu() {
    const hamburgerBtn = document.getElementById('hamburger-btn');
    const hamburgerOverlay = document.getElementById('hamburger-overlay');
    
    hamburgerBtn.classList.remove('active');
    hamburgerOverlay.classList.remove('active');
    document.body.style.overflow = ''; // 恢复滚动
}

/**
 * 模块切换函数 - 核心功能
 * @param {string} targetSection - 目标模块ID
 */
function switchSection(targetSection) {
    if (isTransitioning || targetSection === currentSection) return;
    
    isTransitioning = true;
    
    // 更新导航状态
    updateNavigation(targetSection);
    
    // 隐藏当前模块
    const currentElement = document.getElementById(currentSection);
    if (currentElement) {
        currentElement.classList.remove('active');
    }
    
    // 显示目标模块
    setTimeout(() => {
        const targetElement = document.getElementById(targetSection);
        if (targetElement) {
            targetElement.classList.add('active');
        }
        
        currentSection = targetSection;
        
        // 更新背景装饰
        updateBackgroundElements();
        
        setTimeout(() => {
            isTransitioning = false;
        }, 600);
    }, 100);
}

/**
 * 更新导航状态
 * @param {string} activeSection - 激活的模块
 */
function updateNavigation(activeSection) {
    // 桌面端导航
    document.querySelectorAll('.nav-item').forEach(item => {
        if (item.getAttribute('data-section') === activeSection) {
            item.classList.add('active');
        } else {
            item.classList.remove('active');
        }
    });
    
    // 移动端导航
    document.querySelectorAll('.mobile-nav-item').forEach(item => {
        if (item.getAttribute('data-section') === activeSection) {
            item.classList.add('active');
        } else {
            item.classList.remove('active');
        }
    });
    
    // 汉堡菜单导航
    document.querySelectorAll('.hamburger-nav-item').forEach(item => {
        if (item.getAttribute('data-section') === activeSection) {
            item.classList.add('active');
        } else {
            item.classList.remove('active');
        }
    });
}

/**
 * 更新背景装饰元素
 */
function updateBackgroundElements() {
    const lotusOutlines = document.querySelector('.lotus-outlines');
    if (lotusOutlines) {
        // 根据当前模块调整背景透明度
        const opacity = currentSection === 'home' ? 0.15 : 0.08;
        lotusOutlines.style.opacity = opacity;
    }
}

/**
 * 初始化交互效果
 */
function initializeInteractions() {
    // 鼠标移动响应 - 风吹沼泽效果
    document.addEventListener('mousemove', (e) => {
        const mouseX = e.clientX / window.innerWidth;
        const mouseY = e.clientY / window.innerHeight;
        
        // 首页鼠标跟踪效果
        const homeSection = document.getElementById('home');
        if (homeSection && homeSection.classList.contains('active')) {
            const interactionElement = homeSection.querySelector('.home-interaction');
            if (interactionElement) {
                interactionElement.style.setProperty('--mouse-x', `${e.clientX / window.innerWidth * 100}%`);
                interactionElement.style.setProperty('--mouse-y', `${e.clientY / window.innerHeight * 100}%`);
            }
        }
        
        const reedSilhouettes = document.querySelector('.reed-silhouettes');
        if (reedSilhouettes) {
            const skewAngle = (mouseX - 0.5) * 10; // -5度到5度
            reedSilhouettes.style.transform = `skewX(${skewAngle}deg)`;
        }
    });
    
    // 选项卡切换
    initializeTabs();
    
    // 作品筛选
    initializeWorkFilters();
    
    // 联系表单
    initializeContactForm();
    
    // 作品详情模态框
    initializeWorkModal();
    
    // 全屏模态框
    initializeFullscreenModal();
}

/**
 * 初始化选项卡功能
 */
function initializeTabs() {
    const tabBtns = document.querySelectorAll('.tab-btn');
    tabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const targetTab = btn.getAttribute('data-tab');
            
            // 更新按钮状态
            tabBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            
            // 更新面板显示
            document.querySelectorAll('.tab-panel').forEach(panel => {
                panel.classList.remove('active');
            });
            document.getElementById(targetTab).classList.add('active');
        });
    });
}

/**
 * 初始化作品筛选功能
 */
function initializeWorkFilters() {
    const filterBtns = document.querySelectorAll('.filter-btn');
    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const filter = btn.getAttribute('data-filter');
            
            // 更新按钮状态
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            
            // 筛选作品
            filterWorks(filter);
        });
    });
}

/**
 * 筛选作品
 * @param {string} category - 筛选类别
 */
function filterWorks(category) {
    const workCards = document.querySelectorAll('.work-card');
    workCards.forEach(card => {
        const cardCategory = card.getAttribute('data-category');
        if (category === 'all' || cardCategory === category) {
            card.style.display = 'block';
            card.style.animation = 'fadeInUp 0.5s ease';
        } else {
            card.style.display = 'none';
        }
    });
}

/**
 * 初始化联系表单
 */
function initializeContactForm() {
    const form = document.getElementById('contact-form');
    if (form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const name = document.getElementById('name').value;
            const email = document.getElementById('email').value;
            const message = document.getElementById('message').value;
            
            // 简单的表单验证
            if (!name || !email || !message) {
                showNotification('请填写所有必填字段', 'error');
                return;
            }
            
            // 模拟发送
            showNotification('消息发送成功！感谢您的联系。', 'success');
            form.reset();
        });
    }
}

/**
 * 初始化作品详情模态框
 */
function initializeWorkModal() {
    const modal = document.getElementById('work-modal');
    const closeBtn = document.getElementById('close-modal');
    
    if (closeBtn) {
        closeBtn.addEventListener('click', () => {
            modal.classList.add('hidden');
        });
    }
    
    // 点击背景关闭
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.classList.add('hidden');
        }
    });
}

/**
 * 初始化全屏模态框
 */
function initializeFullscreenModal() {
    const modal = document.getElementById('fullscreen-modal');
    const closeBtn = document.getElementById('close-fullscreen-modal');
    
    if (closeBtn) {
        closeBtn.addEventListener('click', closeFullscreenModal);
    }
    
    // 点击背景关闭
    if (modal) {
        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                closeFullscreenModal();
            }
        });
    }
    
    // ESC键关闭
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && !modal.classList.contains('hidden')) {
            closeFullscreenModal();
        }
    });
}

/**
 * 打开全屏模态框
 * @param {string} title - 模态框标题
 * @param {string} content - 模态框内容
 */
function openFullscreenModal(title, content) {
    const modal = document.getElementById('fullscreen-modal');
    const modalTitle = document.getElementById('fullscreen-modal-title');
    const modalContent = document.getElementById('fullscreen-modal-content');
    
    modalTitle.textContent = title;
    modalContent.innerHTML = `<div class="text-lg leading-relaxed">${content}</div>`;
    
    modal.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
    
    // 确保动画效果
    setTimeout(() => {
        modal.style.opacity = '1';
        modal.style.visibility = 'visible';
    }, 10);
}

/**
 * 关闭全屏模态框
 */
function closeFullscreenModal() {
    const modal = document.getElementById('fullscreen-modal');
    
    // 添加关闭动画
    modal.style.opacity = '0';
    
    setTimeout(() => {
        modal.classList.add('hidden');
        document.body.style.overflow = 'auto';
    }, 300);
}

/**
 * 打开技能全屏展示
 */
function openSkillsFullscreen() {
    const skillsContent = document.getElementById('skills-content');
    let content = '<div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">';
    
    if (typeof resumeData !== 'undefined' && resumeData.skills) {
        resumeData.skills.forEach(skill => {
            content += `
                <div class="swamp-card p-4">
                    <h4 class="text-lg font-semibold text-deep-blue mb-2">${skill.name}</h4>
                    <p class="text-mist-white mb-3">${skill.description}</p>
                    <div class="w-full bg-dark-navy rounded-full h-2">
                        <div class="bg-deep-blue h-2 rounded-full" style="width: ${skill.level}%"></div>
                    </div>
                    <p class="text-sm text-mist-white opacity-70 mt-1">${skill.level}%</p>
                </div>
            `;
        });
    } else {
        content += `
            <div class="swamp-card p-4">
                <h4 class="text-lg font-semibold text-deep-blue mb-2">AI训练</h4>
                <p class="text-mist-white mb-3">数据标注、模型训练、质量控制</p>
            </div>
            <div class="swamp-card p-4">
                <h4 class="text-lg font-semibold text-deep-blue mb-2">视觉设计</h4>
                <p class="text-mist-white mb-3">UI/UX设计、平面设计、交互设计</p>
            </div>
            <div class="swamp-card p-4">
                <h4 class="text-lg font-semibold text-deep-blue mb-2">创意设计</h4>
                <p class="text-mist-white mb-3">原型设计、动效设计、用户研究</p>
            </div>
        `;
    }
    
    content += '</div>';
    openFullscreenModal('专业技能', content);
}

/**
 * 打开工作经历全屏展示
 */
function openExperienceFullscreen() {
    let content = '<div class="space-y-6">';
    
    if (typeof resumeData !== 'undefined' && resumeData.experience) {
        resumeData.experience.forEach((exp, index) => {
            content += `
                <div class="swamp-card p-6">
                    <div class="flex flex-col md:flex-row md:justify-between md:items-start mb-4">
                        <div>
                            <h4 class="text-xl font-semibold text-deep-blue mb-1">${exp.position}</h4>
                            <p class="text-lg text-mist-white opacity-90">${exp.company}</p>
                        </div>
                        <span class="text-mist-white opacity-70 mt-2 md:mt-0">${exp.period}</span>
                    </div>
                    <p class="text-mist-white leading-relaxed">${exp.description}</p>
                </div>
            `;
        });
    } else {
        content += `
            <div class="swamp-card p-6">
                <div class="flex flex-col md:flex-row md:justify-between md:items-start mb-4">
                    <div>
                        <h4 class="text-xl font-semibold text-deep-blue mb-1">AI训练师</h4>
                        <p class="text-lg text-mist-white opacity-90">创意科技有限公司</p>
                    </div>
                    <span class="text-mist-white opacity-70 mt-2 md:mt-0">2025 - 至今</span>
                </div>
                <p class="text-mist-white leading-relaxed">负责公司所需的各种AI项目，包括数据标注、模型训练、质量控制等工作。</p>
            </div>
            <div class="swamp-card p-6">
                <div class="flex flex-col md:flex-row md:justify-between md:items-start mb-4">
                    <div>
                        <h4 class="text-xl font-semibold text-deep-blue mb-1">视觉设计师</h4>
                        <p class="text-lg text-mist-white opacity-90">数字艺术工作室</p>
                    </div>
                    <span class="text-mist-white opacity-70 mt-2 md:mt-0">2024 - 2025</span>
                </div>
                <p class="text-mist-white leading-relaxed">专注于平面视觉和界面交互的设计，擅长将设计理念转化落地。</p>
            </div>
        `;
    }
    
    content += '</div>';
    openFullscreenModal('工作经历', content);
}

/**
 * 打开社交媒体全屏展示
 */
function openSocialFullscreen() {
    let content = '<div class="grid grid-cols-1 md:grid-cols-2 gap-6">';
    
    if (typeof socialData !== 'undefined' && socialData.length > 0) {
        socialData.forEach(social => {
            content += `
                <div class="swamp-card p-6">
                    <div class="flex items-center mb-4">
                        <i class="${social.icon} text-2xl text-deep-blue mr-4"></i>
                        <div>
                            <h4 class="text-lg font-semibold text-mist-white">${social.name}</h4>
                            <p class="text-mist-white opacity-70">${social.description}</p>
                        </div>
                    </div>
                    <a href="${social.url}" target="_blank" class="swamp-button inline-block px-4 py-2 rounded">
                        访问链接
                        <i class="fas fa-external-link-alt ml-2"></i>
                    </a>
                </div>
            `;
        });
    } else {
        content += `
            <div class="swamp-card p-6">
                <div class="flex items-center mb-4">
                    <i class="fab fa-github text-2xl text-deep-blue mr-4"></i>
                    <div>
                        <h4 class="text-lg font-semibold text-mist-white">GitHub</h4>
                        <p class="text-mist-white opacity-70">查看我的开源项目</p>
                    </div>
                </div>
            </div>
            <div class="swamp-card p-6">
                <div class="flex items-center mb-4">
                    <i class="fab fa-dribbble text-2xl text-deep-blue mr-4"></i>
                    <div>
                        <h4 class="text-lg font-semibold text-mist-white">Dribbble</h4>
                        <p class="text-mist-white opacity-70">浏览我的设计作品</p>
                    </div>
                </div>
            </div>
        `;
    }
    
    content += '</div>';
    openFullscreenModal('社交媒体', content);
}

/**
 * 显示作品详情
 * @param {Object} work - 作品对象
 */
function showWorkDetail(work) {
    const modal = document.getElementById('work-modal');
    const title = document.getElementById('modal-title');
    const content = document.getElementById('modal-content');
    
    title.textContent = work.title;
    content.innerHTML = `
        <div class="mb-4">
            <img src="${work.image}" alt="${work.title}" class="w-full h-64 object-cover rounded-lg mb-4">
            <p class="text-mist-white mb-4">${work.description}</p>
            <div class="flex flex-wrap gap-2 mb-4">
                ${work.tags ? work.tags.map(tag => `<span class="tag">${tag}</span>`).join('') : ''}
            </div>
            ${work.link ? `<a href="${work.link}" target="_blank" class="swamp-button inline-block px-4 py-2 rounded">查看项目</a>` : ''}
        </div>
    `;
    
    modal.classList.remove('hidden');
}

/**
 * 初始化移动端手势
 */
function initializeMobileGestures() {
    let startX = 0;
    let startY = 0;
    
    document.addEventListener('touchstart', (e) => {
        startX = e.touches[0].clientX;
        startY = e.touches[0].clientY;
    });
    
    document.addEventListener('touchend', (e) => {
        const endX = e.changedTouches[0].clientX;
        const endY = e.changedTouches[0].clientY;
        
        const deltaX = endX - startX;
        const deltaY = endY - startY;
        
        // 只在水平滑动距离大于垂直滑动距离时处理
        if (Math.abs(deltaX) > Math.abs(deltaY) && Math.abs(deltaX) > 50) {
            const sections = ['home', 'resume', 'works', 'articles', 'contact'];
            const currentIndex = sections.indexOf(currentSection);
            
            if (deltaX > 0 && currentIndex > 0) {
                // 向右滑动，切换到上一个模块
                switchSection(sections[currentIndex - 1]);
            } else if (deltaX < 0 && currentIndex < sections.length - 1) {
                // 向左滑动，切换到下一个模块
                switchSection(sections[currentIndex + 1]);
            }
        }
    });
}

/**
 * 加载内容数据
 */
function loadContent() {
    // 检查数据是否已加载
    if (typeof resumeData === 'undefined') {
        console.warn('数据文件未加载，使用默认内容');
        loadDefaultContent();
        return;
    }
    
    // 加载简历数据
    loadResumeContent();
    
    // 加载作品数据
    loadWorksContent();
    
    // 加载文章数据
    loadArticlesContent();
    
    // 加载社交媒体数据
    loadSocialContent();
}

/**
 * 加载简历内容
 */
function loadResumeContent() {
    if (typeof resumeData !== 'undefined') {
        // 加载简介
        const introContent = document.getElementById('intro-content');
        if (introContent) {
            introContent.textContent = resumeData.intro;
        }
        
        // 加载技能
        const skillsContent = document.getElementById('skills-content');
        if (skillsContent && resumeData.skills) {
            skillsContent.innerHTML = resumeData.skills.map(skill => `
                <div class="skill-item p-3 bg-dark-green rounded border border-dry-brown">
                    <h4 class="font-semibold text-moss-green mb-1">${skill.name}</h4>
                    <p class="text-sm text-mist-white opacity-80">${skill.level}</p>
                </div>
            `).join('');
        }
        
        // 加载经历
        const experienceContent = document.getElementById('experience-content');
        if (experienceContent && resumeData.experience) {
            experienceContent.innerHTML = resumeData.experience.map(exp => `
                <div class="experience-item p-4 bg-dark-green rounded border border-dry-brown">
                    <div class="flex justify-between items-start mb-2">
                        <h4 class="font-semibold text-moss-green">${exp.position}</h4>
                        <span class="text-sm text-dry-brown">${exp.period}</span>
                    </div>
                    <p class="text-moss-green mb-2">${exp.company}</p>
                    <p class="text-sm text-mist-white opacity-80">${exp.description}</p>
                </div>
            `).join('');
        }
    }
}

/**
 * 加载作品内容
 */
function loadWorksContent() {
    if (typeof worksData !== 'undefined') {
        const worksGrid = document.getElementById('works-grid');
        if (worksGrid) {
            worksGrid.innerHTML = worksData.map(work => `
                <div class="work-card" data-category="${work.category}" onclick="showWorkDetail(${JSON.stringify(work).replace(/"/g, '&quot;')})">
                    <img src="${work.image}" alt="${work.title}" class="w-full h-48 object-cover">
                    <div class="p-4">
                        <h3 class="font-bold text-lg mb-2 text-mist-white">${work.title}</h3>
                        <p class="text-sm text-mist-white opacity-80 mb-3">${work.summary}</p>
                        <div class="flex justify-between items-center">
                            <span class="text-xs text-moss-green">${work.category}</span>
                            <i class="fas fa-arrow-right text-moss-green"></i>
                        </div>
                    </div>
                </div>
            `).join('');
        }
    }
}

/**
 * 加载文章内容
 */
function loadArticlesContent() {
    if (typeof articlesData !== 'undefined') {
        const articlesTimeline = document.getElementById('articles-timeline');
        if (articlesTimeline) {
            articlesTimeline.innerHTML = articlesData.map(article => `
                <div class="article-item">
                    <div class="article-date">${article.date}</div>
                    <div class="article-card">
                        <h3 class="article-title">${article.title}</h3>
                        <p class="text-mist-white opacity-80 mb-4">${article.summary}</p>
                        <a href="${article.link || '#'}" class="inline-flex items-center text-moss-green hover:text-mist-white transition-colors">
                            阅读全文
                            <i class="fas fa-external-link-alt ml-2 text-sm"></i>
                        </a>
                    </div>
                </div>
            `).join('');
        }
    }
}

/**
 * 加载社交媒体内容
 */
function loadSocialContent() {
    if (typeof socialData !== 'undefined') {
        const socialLinks = document.getElementById('social-links');
        if (socialLinks) {
            socialLinks.innerHTML = socialData.map(social => `
                <a href="${social.url}" target="_blank" class="social-link">
                    <div class="social-icon">
                        <i class="${social.icon}"></i>
                    </div>
                    <div>
                        <div class="font-semibold">${social.name}</div>
                        <div class="text-sm opacity-80">${social.description}</div>
                    </div>
                </a>
            `).join('');
        }
    }
}

/**
 * 加载默认内容（当数据文件未加载时）
 */
function loadDefaultContent() {
    // 默认简介内容
    const introContent = document.getElementById('intro-content');
    if (introContent) {
        introContent.textContent = '欢迎来到小沼的个人网站。这里是一个充满创意和想象力的数字沼泽，记录着我在设计和开发路上的点点滴滴。';
    }
    
    // 默认技能内容
    const skillsContent = document.getElementById('skills-content');
    if (skillsContent) {
        skillsContent.innerHTML = `
            <div class="skill-item p-3 bg-dark-green rounded border border-dry-brown">
                <h4 class="font-semibold text-moss-green mb-1">AI</h4>
                <p class="text-sm text-mist-white opacity-80">熟练</p>
            </div>
            <div class="skill-item p-3 bg-dark-green rounded border border-dry-brown">
                <h4 class="font-semibold text-moss-green mb-1">视觉设计</h4>
                <p class="text-sm text-mist-white opacity-80">熟练</p>
            </div>
        `;
    }
    
    // 默认作品内容
    const worksGrid = document.getElementById('works-grid');
    if (worksGrid) {
        worksGrid.innerHTML = `
            <div class="swamp-card p-6 text-center">
                <i class="fas fa-plus text-4xl text-moss-green mb-4"></i>
                <h3 class="text-lg font-semibold mb-2">添加作品</h3>
                <p class="text-sm opacity-80">在 data.js 中添加您的作品信息</p>
            </div>
        `;
    }
    
    // 默认文章内容
    const articlesTimeline = document.getElementById('articles-timeline');
    if (articlesTimeline) {
        articlesTimeline.innerHTML = `
            <div class="swamp-card p-6 text-center">
                <i class="fas fa-pen text-4xl text-moss-green mb-4"></i>
                <h3 class="text-lg font-semibold mb-2">开始写作</h3>
                <p class="text-sm opacity-80">在 data.js 中添加您的文章信息</p>
            </div>
        `;
    }
    
    // 默认社交媒体内容
    const socialLinks = document.getElementById('social-links');
    if (socialLinks) {
        socialLinks.innerHTML = `
            <div class="swamp-card p-6 text-center">
                <i class="fas fa-share-alt text-4xl text-moss-green mb-4"></i>
                <h3 class="text-lg font-semibold mb-2">添加社交媒体</h3>
                <p class="text-sm opacity-80">在 data.js 中添加您的社交媒体链接</p>
            </div>
        `;
    }
}

/**
 * 显示通知消息
 * @param {string} message - 消息内容
 * @param {string} type - 消息类型 (success, error, info)
 */
function showNotification(message, type = 'info') {
    // 创建通知元素
    const notification = document.createElement('div');
    notification.className = `fixed top-4 right-4 z-50 p-4 rounded-lg border transition-all duration-300 transform translate-x-full`;
    
    // 根据类型设置样式
    switch (type) {
        case 'success':
            notification.classList.add('bg-moss-green', 'border-moss-green', 'text-mist-white');
            break;
        case 'error':
            notification.classList.add('bg-red-600', 'border-red-600', 'text-white');
            break;
        default:
            notification.classList.add('bg-dark-green', 'border-dry-brown', 'text-mist-white');
    }
    
    notification.innerHTML = `
        <div class="flex items-center gap-3">
            <i class="fas fa-${type === 'success' ? 'check' : type === 'error' ? 'exclamation' : 'info'}-circle"></i>
            <span>${message}</span>
        </div>
    `;
    
    document.body.appendChild(notification);
    
    // 显示动画
    setTimeout(() => {
        notification.classList.remove('translate-x-full');
    }, 100);
    
    // 自动隐藏
    setTimeout(() => {
        notification.classList.add('translate-x-full');
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 3000);
}

/**
 * 工具函数：防抖
 * @param {Function} func - 要防抖的函数
 * @param {number} wait - 等待时间
 * @returns {Function} 防抖后的函数
 */
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

/**
 * 工具函数：节流
 * @param {Function} func - 要节流的函数
 * @param {number} limit - 限制时间
 * @returns {Function} 节流后的函数
 */
function throttle(func, limit) {
    let inThrottle;
    return function() {
        const args = arguments;
        const context = this;
        if (!inThrottle) {
            func.apply(context, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    }
}