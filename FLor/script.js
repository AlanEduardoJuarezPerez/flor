document.addEventListener("DOMContentLoaded", () => {
    const stage = document.getElementById("stage");
    
    const TOTAL_FLORES = 28; 
    const TOTAL_PARTICULAS = 30;
    const TIPOS = ['tulip', 'cloud-white', 'cloud-pink', 'gerbera-blue'];

    // --- 1. PARTÍCULAS (LUCIÉRNAGAS SEGUIDAS) ---
    for (let i = 0; i < TOTAL_PARTICULAS; i++) {
        const particle = document.createElement("div");
        particle.classList.add("particle");
        const size = Math.random() * 2 + 1;
        particle.style.width = `${size}px`;
        particle.style.height = `${size}px`;
        particle.style.left = `${Math.random() * 100}vw`;
        particle.style.top = `${Math.random() * 100}vh`;
        particle.style.transition = `transform ${Math.random() * 12 + 8}s ease-out`;
        stage.appendChild(particle);

        setInterval(() => {
            particle.style.transform = `translate(${Math.random() * 50 - 25}px, -${Math.random() * 80}px)`;
        }, 4000);
    }

    // --- 2. DISTRIBUCIÓN EQUILIBRADA EN EL ESPACIO ---
    const sectores = Array.from({ length: TOTAL_FLORES }, (_, i) => i);
    for (let i = sectores.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [sectores[i], sectores[j]] = [sectores[j], sectores[i]];
    }

    for (let i = 0; i < TOTAL_FLORES; i++) {
        const flowerContainer = document.createElement("div");
        flowerContainer.classList.add("flower-container");
        
        const tipoAleatorio = TIPOS[Math.floor(Math.random() * TIPOS.length)];
        flowerContainer.classList.add(tipoAleatorio);

        const sectorX = sectores[i];
        const baseLeft = (sectorX / TOTAL_FLORES) * 94 + 3; 
        const variacionFuzzed = (Math.random() * 4 - 2); 
        const posicionLeft = Math.max(2, Math.min(96, baseLeft + variacionFuzzed));
        
        const capaProfundidad = Math.random();
        let escalaFlor = 0.85 + (capaProfundidad * 0.32); 
        let zIndexElegido = Math.floor(capaProfundidad * 20) + 5;
        
        flowerContainer.style.left = `${posicionLeft}vw`;
        flowerContainer.style.transform = `scale(${escalaFlor})`;
        flowerContainer.style.zIndex = zIndexElegido;

        const head = document.createElement("div");
        head.classList.add("head");

        // --- TALLOS INDEPENDIENTES ---
        const stem = document.createElement("div");
        stem.classList.add("stem");
        
        const alturaTallo = Math.floor(Math.random() * 120) + 160 + (capaProfundidad * 90); 
        stem.style.height = `${alturaTallo}px`;

        const grosorAleatorio = (3.2 + (capaProfundidad * 1.5)).toFixed(1);
        stem.style.width = `${grosorAleatorio}px`;
        
        if (capaProfundidad < 0.4) {
            stem.style.filter = "brightness(0.75)"; 
        }

        const curvaturaDireccion = Math.random() > 0.5 ? '100% 0 0 100%' : '0 100% 100% 0';
        if (Math.random() > 0.25) {
            stem.style.borderRadius = curvaturaDireccion;
        }

        // --- CONSTRUCCIÓN BOTÁNICA MEJORADA ---
        if (tipoAleatorio === 'tulip') {
            const inclinacionCabeza = (Math.random() * 6 - 3).toFixed(1);
            head.style.transform = `rotate(${inclinacionCabeza}deg)`;

            // Hojas/Pétalos independientes
            const petalBack = document.createElement("div");
            petalBack.classList.add("tulip-petal", "tulip-leaf-petal", "p-back");
            head.appendChild(petalBack);

            const petalLeft = document.createElement("div");
            petalLeft.classList.add("tulip-petal", "tulip-leaf-petal", "p-left");
            head.appendChild(petalLeft);

            const petalRight = document.createElement("div");
            petalRight.classList.add("tulip-petal", "tulip-leaf-petal", "p-right");
            head.appendChild(petalRight);

            const petalFront = document.createElement("div");
            petalFront.classList.add("tulip-petal", "tulip-leaf-petal", "p-front");
            head.appendChild(petalFront);

            // Estructura de hojas del tallo
            if (Math.random() > 0.2) {
                const leafL = document.createElement("div");
                leafL.classList.add("tulip-leaf", "left");
                const alturaRandomL = alturaTallo * (Math.random() * 0.15 + 0.35);
                leafL.style.height = `${alturaRandomL}px`;
                leafL.style.transform = `rotate(${Math.random() * -8 - 18}deg) scaleX(${Math.random() * 0.3 + 0.85})`;
                stem.appendChild(leafL);
            }
            if (Math.random() > 0.2) {
                const leafR = document.createElement("div");
                leafR.classList.add("tulip-leaf", "right");
                const alturaRandomR = alturaTallo * (Math.random() * 0.15 + 0.38);
                leafR.style.height = `${alturaRandomR}px`;
                leafR.style.transform = `rotate(${Math.random() * 8 + 18}deg) scaleX(${Math.random() * 0.3 + 0.85})`;
                stem.appendChild(leafR);
            }
        }
        else if (tipoAleatorio.includes('cloud')) {
            head.classList.add("cloud-cluster");
            
            // Unificado: Tanto nubes blancas como rosas usan el volumen premium de ramillete denso
            const totalPetalosNube = Math.floor(Math.random() * 10) + 32; 

            for (let j = 0; j < totalPetalosNube; j++) {
                const dot = document.createElement("div");
                dot.classList.add("cloud-dot");
                
                const angulo = (j / totalPetalosNube) * Math.PI * 2 + (Math.random() * 0.4);
                const radioX = Math.random() * 40 + 10;
                const radioY = Math.random() * 28 + 8;
                
                const x = Math.cos(angulo) * radioX;
                const y = Math.sin(angulo) * radioY - 15;
                
                dot.style.position = "absolute";
                dot.style.left = "50%";
                dot.style.top = "50%";
                
                const escala = Math.random() * 0.5 + 0.95;
                dot.style.transform = `translate(calc(-50% + ${x}px), calc(-50% + ${y}px)) rotate(${Math.random() * 360}deg) scale(${escala})`;
                
                const subStem = document.createElement("div");
                subStem.classList.add("sub-stem");
                
                const distancia = Math.sqrt(x*x + y*y);
                const anguloRama = Math.atan2(y, x) + Math.PI/2;
                
                subStem.style.position = "absolute";
                subStem.style.height = `${distancia}px`;
                subStem.style.top = "50%";
                subStem.style.left = "50%";
                subStem.style.transformOrigin = "top center";
                subStem.style.transform = `rotate(${anguloRama}rad)`;
                
                head.appendChild(subStem);
                head.appendChild(dot);
            }
        }
        else if (tipoAleatorio === 'gerbera-blue') {
            head.classList.add("gerbera-head");

            const capasPetalos = [
                { total: 22, clase: 'g-petal-back' },
                { total: 18, clase: 'g-petal-mid' },
                { total: 14, clase: 'g-petal-front' }
            ];

            capasPetalos.forEach(capa => {
                for (let j = 0; j < capa.total; j++) {
                    const petal = document.createElement("div");
                    petal.classList.add("gerbera-petal", capa.clase);
                    const anguloFinal = (j / capa.total) * 360 + (Math.random() * 4 - 2); 
                    petal.style.transform = `rotate(${anguloFinal}deg)`;
                    head.appendChild(petal);
                }
            });

            const centerCore = document.createElement("div");
            centerCore.classList.add("gerbera-center");
            head.appendChild(centerCore);
        }

        flowerContainer.appendChild(head);
        flowerContainer.appendChild(stem);
        stage.appendChild(flowerContainer);

        // --- SISTEMA DE VIENTO REFINADO ---
        const delayEntrada = Math.random() * 2.5;
        flowerContainer.style.animationDelay = `${delayEntrada}s, 0s`;

        const anguloMovimiento = (Math.random() * 2) - 1; 
        const skewMovimiento = (Math.random() * 1) - 0.5; 
        flowerContainer.style.setProperty('--angle', `${anguloMovimiento}deg`);
        flowerContainer.style.setProperty('--skew', `${skewMovimiento}deg`);

        const duracionSway = Math.random() * 2 + 6; 
        flowerContainer.style.setProperty('--sway-duration', `${duracionSway}s`);
    }
});