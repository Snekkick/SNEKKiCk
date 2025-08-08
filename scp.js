
        // Banner Slider
        let currentSlide = 0;
        const slides = document.querySelector('.slides');
        const totalSlides = document.querySelectorAll('.slide').length;
        
        function nextSlide() {
            currentSlide = (currentSlide + 1) % totalSlides;
            updateSlide();
        }
        
        function updateSlide() {
            slides.style.transform = `translateX(-${currentSlide * 100}%)`;
        }
        
        // Initialize slider
        setInterval(nextSlide, 5000);
        
        // Mobile menu toggle
        const hamburger = document.querySelector('.hamburger');
        const navLinks = document.querySelector('.nav-links');
        
        hamburger.addEventListener('click', () => {
            navLinks.classList.toggle('active');
            hamburger.classList.toggle('active');
        });
        
        // 3D hover effects
        document.querySelectorAll('.product-card').forEach(card => {
            card.addEventListener('mousemove', (e) => {
                const rect = card.getBoundingClientRect();
                const x = e.clientX - rect.left;
                const y = e.clientY - rect.top;
                
                const centerX = rect.width / 2;
                const centerY = rect.height / 2;
                
                const angleY = (x - centerX) / 25;
                const angleX = (centerY - y) / 25;
                
                card.style.transform = `perspective(1000px) rotateX(${angleX}deg) rotateY(${angleY}deg) translateY(-15px)`;
            });
            
            card.addEventListener('mouseleave', () => {
                card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) translateY(0)';
            });
        });
        
        // Add to cart animation
        document.querySelectorAll('.btn').forEach(button => {
            button.addEventListener('click', function(e) {
                if (!this.href.includes('whatsapp')) {
                    e.preventDefault();
                    
                    // Cart animation
                    const cart = document.querySelector('.cart-icon');
                    const cartCount = document.querySelector('.cart-count');
                    
                    // Clone button for animation
                    const clone = this.cloneNode(true);
                    clone.style.position = 'fixed';
                    clone.style.top = this.getBoundingClientRect().top + 'px';
                    clone.style.left = this.getBoundingClientRect().left + 'px';
                    clone.style.zIndex = '10000';
                    document.body.appendChild(clone);
                    
                    // Animate to cart
                    const cartRect = cart.getBoundingClientRect();
                    const cartX = cartRect.left + cartRect.width/2;
                    const cartY = cartRect.top + cartRect.height/2;
                    
                    clone.animate([
                        { transform: 'scale(1)', opacity: 1 },
                        { 
                            transform: `translate(${cartX - this.getBoundingClientRect().left}px, ${cartY - this.getBoundingClientRect().top}px) scale(0.2)`,
                            opacity: 0.5
                        }
                    ], {
                        duration: 800,
                        easing: 'ease-in-out'
                    });
                    
                    setTimeout(() => {
                        clone.remove();
                        
                        // Update cart count
                        let count = parseInt(cartCount.textContent);
                        cartCount.textContent = count + 1;
                        
                        // Cart bounce animation
                        cart.animate([
                            { transform: 'scale(1)' },
                            { transform: 'scale(1.3)' },
                            { transform: 'scale(1)' }
                        ], {
                            duration: 500,
                            easing: 'ease-in-out'
                        });
                    }, 800);
                }
            });
        });