// my.java script
        // Three.js Universe Background
        let scene, camera, renderer, stars = [], starGeometry, starMaterial;
        
        function initUniverse() {
            scene = new THREE.Scene();
            camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
            renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
            renderer.setSize(window.innerWidth, window.innerHeight);
            renderer.setPixelRatio(window.devicePixelRatio);
            document.getElementById('canvas-container').appendChild(renderer.domElement);

            // Create stars
            starGeometry = new THREE.BufferGeometry();
            starMaterial = new THREE.PointsMaterial({
                color: 0xffffff,
                size: 0.7,
                sizeAttenuation: false
            });

            const vertices = [];
            for (let i = 0; i < 10000; i++) {
                const x = (Math.random() - 0.5) * 2000;
                const y = (Math.random() - 0.5) * 2000;
                const z = (Math.random() - 0.5) * 2000;
                vertices.push(x, y, z);
            }

            starGeometry.setAttribute('position', new THREE.Float32BufferAttribute(vertices, 3));
            const starField = new THREE.Points(starGeometry, starMaterial);
            scene.add(starField);

            camera.position.z = 500;
            animate();
        }

        function animate() {
            requestAnimationFrame(animate);
            
            // Rotate stars
            const positions = starGeometry.attributes.position.array;
            for (let i = 0; i < positions.length; i += 3) {
                positions[i + 2] += 0.5; // Move stars forward
                
                // Reset stars that go too far
                if (positions[i + 2] > 500) {
                    positions[i + 2] = -500;
                    positions[i] = (Math.random() - 0.5) * 2000;
                    positions[i + 1] = (Math.random() - 0.5) * 2000;
                }
            }
            starGeometry.attributes.position.needsUpdate = true;
            
            renderer.render(scene, camera);
        }

        // Text Animation for Job Title
        function initTextAnimation() {
            const textElements = document.querySelectorAll('.text-animation span');
            let currentIndex = 0;
            
            function showNextText() {
                // Hide current text
                gsap.to(textElements[currentIndex], {
                    duration: 0.5,
                    y: 100,
                    opacity: 0,
                    ease: "power2.out",
                    onComplete: () => {
                        // Show next text
                        currentIndex = (currentIndex + 1) % textElements.length;
                        textElements[currentIndex].style.transform = "translateY(100%)";
                        textElements[currentIndex].style.opacity = "0";
                        
                        gsap.to(textElements[currentIndex], {
                            duration: 0.8,
                            y: 0,
                            opacity: 1,
                            ease: "back.out(1.7)",
                            delay: 0.2
                        });
                    }
                });
            }
            
            // Start animation
            gsap.to(textElements[0], {
                duration: 0.8,
                y: 0,
                opacity: 1,
                ease: "back.out(1.7)"
            });
            
            // Set interval for continuous animation
            setInterval(showNextText, 3000);
        }

        // Spaceship Animation
        function initSpaceship() {
            const spaceship = document.getElementById('spaceship');
            let lastScrollY = window.scrollY;
            
            window.addEventListener('scroll', () => {
                const currentScrollY = window.scrollY;
                const windowHeight = window.innerHeight;
                
                // Move spaceship opposite to scroll direction
                const spaceshipY = windowHeight - (currentScrollY * 0.5);
                spaceship.style.top = `${spaceshipY}px`;
                
                // Horizontal movement based on scroll
                const scrollPercent = currentScrollY / (document.body.scrollHeight - windowHeight);
                const spaceshipX = window.innerWidth * 0.1 + (window.innerWidth * 0.8 * scrollPercent);
                spaceship.style.left = `${spaceshipX}px`;
                
                // Rotate based on scroll direction
                const rotation = currentScrollY > lastScrollY ? 45 : -45;
                spaceship.style.transform = `rotate(${rotation}deg)`;
                
                lastScrollY = currentScrollY;
            });
        }

        // Navigation Animation
        function initNavigation() {
            const navbar = document.querySelector('.navbar');
            const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
            const navLinks = document.querySelector('.nav-links');
            
            window.addEventListener('scroll', () => {
                if (window.scrollY > 50) {
                    navbar.classList.add('scrolled');
                } else {
                    navbar.classList.remove('scrolled');
                }
            });
            
            mobileMenuBtn.addEventListener('click', () => {
                mobileMenuBtn.classList.toggle('active');
                navLinks.classList.toggle('active');
            });
            
            // Close mobile menu when clicking on a link
            document.querySelectorAll('.nav-links a').forEach(link => {
                link.addEventListener('click', () => {
                    mobileMenuBtn.classList.remove('active');
                    navLinks.classList.remove('active');
                });
            });
        }

        // Smooth Scrolling
        function initSmoothScroll() {
            document.querySelectorAll('a[href^="#"]').forEach(anchor => {
                anchor.addEventListener('click', function(e) {
                    e.preventDefault();
                    const target = document.querySelector(this.getAttribute('href'));
                    if (target) {
                        window.scrollTo({
                            top: target.offsetTop - 80,
                            behavior: 'smooth'
                        });
                    }
                });
            });
        }

        // Initialize everything when page loads
        window.addEventListener('load', () => {
            initUniverse();
            initTextAnimation();
            initSpaceship();
            initNavigation();
            initSmoothScroll();
        });

        // Handle window resize
        window.addEventListener('resize', () => {
            if (renderer && camera) {
                camera.aspect = window.innerWidth / window.innerHeight;
                camera.updateProjectionMatrix();
                renderer.setSize(window.innerWidth, window.innerHeight);
            }
        });
function sendMail(){
    let parms={
        name: document.getElementById("name").value,
        email: document.getElementById("email").value,
        subject: document.getElementById("subject").value,
        message: document.getElementById("message").value
    }
    emailjs.send("service_d0w1kea","template_xlm0qec",parms).then(alert("Thank you for your message!"));
}
