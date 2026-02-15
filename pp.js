    // Header scroll effect

    const API_BASE_URL='https://portfolio-backend-h97e.onrender.com'
        window.addEventListener('scroll', function() {
            const header = document.getElementById('header');
            if (window.scrollY > 50) {
                header.classList.add('scrolled');
            } else {
                header.classList.remove('scrolled');
            }
        });
        
        // Smooth scrolling for anchor links
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function (e) {
                e.preventDefault();
                
                document.querySelector(this.getAttribute('href')).scrollIntoView({
                    behavior: 'smooth'
                });
            });
        });
        
        // 3D background effect using Three.js
        function init3DBackground() {
            // Scene setup
            const scene = new THREE.Scene();
            const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
            const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
            
            renderer.setSize(window.innerWidth, window.innerHeight);
            renderer.setPixelRatio(window.devicePixelRatio);
            document.getElementById('scene-container').appendChild(renderer.domElement);
            
            // Create particles
            const particlesGeometry = new THREE.BufferGeometry();
            const particlesCount = 2000;
            
            const posArray = new Float32Array(particlesCount * 3);
            
            for (let i = 0; i < particlesCount * 3; i++) {
                posArray[i] = (Math.random() - 0.5) * 15;
            }
            
            particlesGeometry.setAttribute('position', new THREE.BufferAttribute(posArray, 3));
            
            // Materials
            const particlesMaterial = new THREE.PointsMaterial({
                size: 0.05,
                color: 0x64ffda
            });
            
            // Mesh
            const particlesMesh = new THREE.Points(particlesGeometry, particlesMaterial);
            scene.add(particlesMesh);
            
            // Camera position
            camera.position.z = 5;
            
            // Mouse movement effect
            let mouseX = 0;
            let mouseY = 0;
            
            function onDocumentMouseMove(event) {
                mouseX = (event.clientX - window.innerWidth / 2) / 100;
                mouseY = (event.clientY - window.innerHeight / 2) / 100;
            }
            
            document.addEventListener('mousemove', onDocumentMouseMove);
            
            // Handle window resize
            window.addEventListener('resize', () => {
                camera.aspect = window.innerWidth / window.innerHeight;
                camera.updateProjectionMatrix();
                renderer.setSize(window.innerWidth, window.innerHeight);
            });
            
            // Animation
            const animate = () => {
                requestAnimationFrame(animate);
                
                particlesMesh.rotation.x += 0.001;
                particlesMesh.rotation.y += 0.001;
                
                particlesMesh.rotation.x += mouseY * 0.01;
                particlesMesh.rotation.y += mouseX * 0.01;
                
                renderer.render(scene, camera);
            };
            
            animate();
        }
        
        // Initialize 3D background when window loads
        window.addEventListener('load', init3DBackground);
        
        // Project cards 3D effect
        const cards = document.querySelectorAll('.project-card');
        
        cards.forEach(card => {
            card.addEventListener('mousemove', e => {
                const rect = card.getBoundingClientRect();
                const x = e.clientX - rect.left;
                const y = e.clientY - rect.top;
                
                const centerX = rect.width / 2;
                const centerY = rect.height / 2;
                
                const rotateX = (y - centerY) / 20;
                const rotateY = (centerX - x) / 20;
                
                card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateZ(10px)`;
            });
            
            card.addEventListener('mouseleave', () => {
                card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) translateZ(0)';
            });
        });
        
        // Form submission (prevent default for demo)
        const form = document.querySelector('.contact-form');
        form.addEventListener('submit',async(e) => {
            e.preventDefault();
            const name=document.getElementById("name").value.trim();
            const email=document.getElementById("email").value.trim();
            const subject=document.getElementById("subject").value.trim();
            const message=document.getElementById("message").value.trim();
            if(!email.includes(".")){
                alert('Please enter a vlaid email address!!');
                return;
            }

            try {
                  const res=await fetch(`${API_BASE_URL}/api/send`,{
                    method:'POST',
                    headers:{
                         'Content-Type':'application/json',
                    
                    },
                    body:JSON.stringify({name,email,subject,message})

                    
                   
                
                
            })

            const data=await res.json()
            if(res.ok){
                alert(data.message);
                form.reset();
                window.scrollTo(0,0);
            }else{
                alert(data.message)
            }
           
          
                
            } catch (error) {
                console.log(error)
                
            }

          
           
        });
    