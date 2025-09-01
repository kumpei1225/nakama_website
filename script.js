// DOMの読み込み完了を待つ
document.addEventListener('DOMContentLoaded', function() {
    
    // スムーズスクロール機能
    const navLinks = document.querySelectorAll('.nav-link');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                const headerHeight = document.querySelector('.hero').offsetHeight;
                const targetPosition = targetSection.offsetTop - headerHeight;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
    
    // スクロールアニメーション
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate');
            }
        });
    }, observerOptions);
    
    // アニメーション対象の要素を監視
    const animateElements = document.querySelectorAll('.gallery-item, .brand-item, .project-item, .company-info, .company-map');
    animateElements.forEach(el => {
        el.classList.add('scroll-animate');
        observer.observe(el);
    });
    
    // ナビゲーションのアクティブ状態管理
    const sections = document.querySelectorAll('section[id]');
    const navLinksArray = Array.from(navLinks);
    
    function updateActiveNav() {
        const scrollPosition = window.scrollY + 100;
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            const sectionId = section.getAttribute('id');
            
            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                navLinksArray.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${sectionId}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }
    
    // スクロールイベントでナビゲーション状態を更新
    window.addEventListener('scroll', updateActiveNav);
    
    // ヘッダーの背景透明度変更
    const hero = document.querySelector('.hero');
    const navigation = document.querySelector('.navigation');
    
    function updateHeaderOpacity() {
        // 透明度を固定で設定（スクロール時も変更なし）
        navigation.style.background = 'rgba(0, 0, 0, 0.98)';
    }
    
    // スクロール時の透明度変更を無効化
    // window.addEventListener('scroll', updateHeaderOpacity);
    

    
    // ブランドサークルのインタラクティブエフェクト
    const brandCircles = document.querySelectorAll('.brand-circle');
    
    brandCircles.forEach(circle => {
        circle.addEventListener('mouseenter', function() {
            this.style.transform = 'scale(1.1) rotate(5deg)';
        });
        
        circle.addEventListener('mouseleave', function() {
            this.style.transform = 'scale(1) rotate(0deg)';
        });
        
        // クリック時のエフェクト
        circle.addEventListener('click', function() {
            this.style.transform = 'scale(0.95)';
            setTimeout(() => {
                this.style.transform = 'scale(1.1)';
            }, 150);
        });
    });
    
    // プロジェクトセクションの画像ホバーエフェクト
    const projectImages = document.querySelectorAll('.project-image');
    
    projectImages.forEach(image => {
        image.addEventListener('mouseenter', function() {
            this.style.transform = 'scale(1.02)';
            this.style.boxShadow = '0 15px 30px rgba(231, 76, 60, 0.2)';
        });
        
        image.addEventListener('mouseleave', function() {
            this.style.transform = 'scale(1)';
            this.style.boxShadow = 'none';
        });
    });
    
    // ソーシャルアイコンのインタラクティブエフェクト
    const socialIcons = document.querySelectorAll('.social-icon');
    
    socialIcons.forEach(icon => {
        icon.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-5px) scale(1.1)';
        });
        
        icon.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
        
        // クリック時のエフェクト
        icon.addEventListener('click', function(e) {
            e.preventDefault();
            
            // クリックアニメーション
            this.style.transform = 'scale(0.9)';
            setTimeout(() => {
                this.style.transform = 'scale(1.1)';
            }, 100);
            
            // 実際のリンク先に移動（開発時はコメントアウト）
            // window.open(this.href, '_blank');
        });
    });
    
    // スクロールトップボタンの表示/非表示
    function createScrollTopButton() {
        const scrollTopBtn = document.createElement('button');
        scrollTopBtn.innerHTML = '<i class="fas fa-chevron-up"></i>';
        scrollTopBtn.className = 'scroll-top-btn';
        scrollTopBtn.style.cssText = `
            position: fixed;
            bottom: 30px;
            right: 30px;
            width: 50px;
            height: 50px;
            background: rgba(231, 76, 60, 0.9);
            color: white;
            border: none;
            border-radius: 50%;
            cursor: pointer;
            opacity: 0;
            visibility: hidden;
            transition: all 0.3s ease;
            z-index: 1000;
            box-shadow: 0 5px 15px rgba(0, 0, 0, 0.3);
        `;
        
        document.body.appendChild(scrollTopBtn);
        
        // スクロール位置に応じて表示/非表示
        window.addEventListener('scroll', function() {
            if (window.scrollY > 500) {
                scrollTopBtn.style.opacity = '1';
                scrollTopBtn.style.visibility = 'visible';
            } else {
                scrollTopBtn.style.opacity = '0';
                scrollTopBtn.style.visibility = 'hidden';
            }
        });
        
        // クリックでトップにスクロール
        scrollTopBtn.addEventListener('click', function() {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
        
        // ホバーエフェクト
        scrollTopBtn.addEventListener('mouseenter', function() {
            this.style.background = 'rgba(231, 76, 60, 1)';
            this.style.transform = 'scale(1.1)';
        });
        
        scrollTopBtn.addEventListener('mouseleave', function() {
            this.style.background = 'rgba(231, 76, 60, 0.9)';
            this.style.transform = 'scale(1)';
        });
    }
    
    createScrollTopButton();
    
    // パフォーマンス最適化：スクロールイベントのスロットリング
    let ticking = false;
    
    function requestTick() {
        if (!ticking) {
            requestAnimationFrame(updateOnScroll);
            ticking = true;
        }
    }
    
    function updateOnScroll() {
        updateActiveNav();
        updateHeaderOpacity();
        ticking = false;
    }
    
    window.addEventListener('scroll', requestTick);
    
    // ページ読み込み完了時のアニメーション
    window.addEventListener('load', function() {
        document.body.classList.add('loaded');
        
        // ヒーローセクションのフェードイン
        const heroContent = document.querySelector('.navigation');
        heroContent.style.opacity = '0';
        heroContent.style.transform = 'translateY(30px)';
        
        setTimeout(() => {
            heroContent.style.transition = 'all 1s ease';
            heroContent.style.opacity = '1';
            heroContent.style.transform = 'translateY(0)';
        }, 300);
    });
    
    // キーボードナビゲーション対応
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') {
            // ESCキーでトップにスクロール
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        }
    });
    
    // タッチデバイス対応
    if ('ontouchstart' in window) {
        // タッチデバイス用のホバーエフェクト調整
        const touchElements = document.querySelectorAll('.gallery-item, .brand-circle, .project-image');
        
        touchElements.forEach(element => {
            element.addEventListener('touchstart', function() {
                this.style.transform = 'scale(1.02)';
            });
            
            element.addEventListener('touchend', function() {
                this.style.transform = 'scale(1)';
            });
        });
    }
    
    // ローディング状態の管理
    const loadingStates = {
        isLoading: false,
        setLoading: function(state) {
            this.isLoading = state;
            document.body.classList.toggle('loading', state);
        }
    };
    
    // エラーハンドリング
    window.addEventListener('error', function(e) {
        console.error('JavaScript error:', e.error);
    });
    
    // コンソールログ（開発用）
    console.log('Escape Blog website loaded successfully!');
    console.log('Features: Smooth scrolling, animations, responsive design');
    
    // パフォーマンス監視
    if ('performance' in window) {
        window.addEventListener('load', function() {
            setTimeout(() => {
                const perfData = performance.getEntriesByType('navigation')[0];
                console.log('Page load time:', perfData.loadEventEnd - perfData.loadEventStart, 'ms');
            }, 0);
        });
    }
});
