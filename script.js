/* ==========================================================================
   ალოტროპია — Interactive JavaScript (script.js)
   Vanilla JS with Web Audio API, Canvas Physics & Interactive UI
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
    // Initialize Web Audio API Synth Sound Engine
    const SoundFX = initSoundEngine();

    // Initialize Hero Mascot Switcher
    initHeroMascot(SoundFX);

    // Initialize Carbon Section (Diamond Hammer + Graphite Drawing Board)
    initCarbonSection(SoundFX);

    // Initialize Oxygen Section (Ozone UV Shield Interactive)
    initOxygenSection(SoundFX);

    // Initialize Phosphorus Section (Dark Glow + Match Striker)
    initPhosphorusSection(SoundFX);

    // Initialize Interactive Atom Constructor Canvas
    initAtomConstructor(SoundFX);

    // Initialize Nav Scroll Spy & General UX Effects
    initNavigation();
});

/* ==========================================================================
   1. Sound FX Engine (Web Audio API - Pure Synthetic Sounds)
   ========================================================================== */
function initSoundEngine() {
    let audioCtx = null;
    let isMuted = false;

    const soundToggleBtn = document.getElementById('soundToggle');

    function getAudioContext() {
        if (!audioCtx) {
            const AudioContext = window.AudioContext || window.webkitAudioContext;
            if (AudioContext) {
                audioCtx = new AudioContext();
            }
        }
        if (audioCtx && audioCtx.state === 'suspended') {
            audioCtx.resume();
        }
        return audioCtx;
    }

    if (soundToggleBtn) {
        soundToggleBtn.addEventListener('click', () => {
            isMuted = !isMuted;
            soundToggleBtn.querySelector('.sound-icon').textContent = isMuted ? '🔇' : '🔊';
            soundToggleBtn.classList.toggle('muted', isMuted);
        });
    }

    return {
        playPop() {
            if (isMuted) return;
            const ctx = getAudioContext();
            if (!ctx) return;
            const osc = ctx.createOscillator();
            const gain = ctx.createGain();
            osc.type = 'sine';
            osc.frequency.setValueAtTime(400, ctx.currentTime);
            osc.frequency.exponentialRampToValueAtTime(800, ctx.currentTime + 0.1);
            gain.gain.setValueAtTime(0.3, ctx.currentTime);
            gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.1);
            osc.connect(gain);
            gain.connect(ctx.destination);
            osc.start();
            osc.stop(ctx.currentTime + 0.1);
        },

        playSparkle() {
            if (isMuted) return;
            const ctx = getAudioContext();
            if (!ctx) return;
            const freqs = [523.25, 659.25, 783.99, 1046.50];
            freqs.forEach((freq, idx) => {
                const osc = ctx.createOscillator();
                const gain = ctx.createGain();
                osc.type = 'triangle';
                osc.frequency.setValueAtTime(freq, ctx.currentTime + idx * 0.05);
                gain.gain.setValueAtTime(0.15, ctx.currentTime + idx * 0.05);
                gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + idx * 0.05 + 0.2);
                osc.connect(gain);
                gain.connect(ctx.destination);
                osc.start(ctx.currentTime + idx * 0.05);
                osc.stop(ctx.currentTime + idx * 0.05 + 0.2);
            });
        },

        playClink() {
            if (isMuted) return;
            const ctx = getAudioContext();
            if (!ctx) return;
            const osc = ctx.createOscillator();
            const gain = ctx.createGain();
            osc.type = 'square';
            osc.frequency.setValueAtTime(1200, ctx.currentTime);
            osc.frequency.exponentialRampToValueAtTime(300, ctx.currentTime + 0.15);
            gain.gain.setValueAtTime(0.2, ctx.currentTime);
            gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.15);
            osc.connect(gain);
            gain.connect(ctx.destination);
            osc.start();
            osc.stop(ctx.currentTime + 0.15);
        },

        playFire() {
            if (isMuted) return;
            const ctx = getAudioContext();
            if (!ctx) return;
            const osc = ctx.createOscillator();
            const gain = ctx.createGain();
            osc.type = 'sawtooth';
            osc.frequency.setValueAtTime(150, ctx.currentTime);
            osc.frequency.linearRampToValueAtTime(300, ctx.currentTime + 0.3);
            gain.gain.setValueAtTime(0.3, ctx.currentTime);
            gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.35);
            osc.connect(gain);
            gain.connect(ctx.destination);
            osc.start();
            osc.stop(ctx.currentTime + 0.35);
        }
    };
}

/* ==========================================================================
   2. Hero Mascot Costume Switcher
   ========================================================================== */
function initHeroMascot(SoundFX) {
    const buttons = document.querySelectorAll('.mascot-btn');
    const mascotEmoji = document.getElementById('mascotEmoji');
    const mascotRole = document.getElementById('mascotRole');
    const mascotDesc = document.getElementById('mascotDesc');
    const mascotAura = document.getElementById('mascotAura');

    const data = {
        diamond: {
            emoji: '👑💎',
            role: 'ალმასის სუპერგმირი',
            desc: '„მსოფლიოში ყველაზე მყარი ვარ და კაშკაშად ვბრწყინავ!“',
            aura: 'linear-gradient(135deg, #3B82F6, #EC4899)'
        },
        graphite: {
            emoji: '✏️🎨',
            role: 'გრაფიტის მხატვარი',
            desc: '„რბილი ვარ, ფენებად ვისრიალებ და ფანქრით დავხატავ!“',
            aura: 'linear-gradient(135deg, #64748B, #334155)'
        }
    };

    buttons.forEach(btn => {
        btn.addEventListener('click', () => {
            SoundFX.playPop();
            buttons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const roleKey = btn.dataset.role;
            const roleData = data[roleKey];

            if (roleData) {
                mascotEmoji.style.transform = 'scale(0) rotate(-180deg)';
                setTimeout(() => {
                    mascotEmoji.textContent = roleData.emoji;
                    mascotRole.textContent = roleData.role;
                    mascotDesc.textContent = roleData.desc;
                    mascotAura.style.background = roleData.aura;
                    mascotEmoji.style.transform = 'scale(1) rotate(0deg)';
                }, 200);
            }
        });
    });
}

/* ==========================================================================
   3. Carbon Section (Diamond Hardness Test + Pencil Drawing Pad)
   ========================================================================== */
function initCarbonSection(SoundFX) {
    // A. Diamond Hammer Strike Test
    const hitBtn = document.getElementById('hitDiamondBtn');
    const hitResult = document.getElementById('diamondHitResult');
    const responses = [
        "💥 ჩაქუჩი უკუჰკრა! ალმასი უვნებელია! 💎✨",
        "⚡ ტკაც! ალმასი იმდენად მყარია, ჩაქუჩსაც არ უთმობს! 🛡️",
        "🌟 ალმასმა კიდევ უფრო კაშკაშად დაიწყო ბრწყინვალება! 👑"
    ];
    let responseIdx = 0;

    if (hitBtn) {
        hitBtn.addEventListener('click', () => {
            SoundFX.playClink();
            setTimeout(() => SoundFX.playSparkle(), 100);

            hitBtn.style.transform = 'scale(0.9) rotate(-15deg)';
            setTimeout(() => hitBtn.style.transform = 'scale(1) rotate(0deg)', 150);

            hitResult.textContent = responses[responseIdx];
            hitResult.style.color = '#3B82F6';
            responseIdx = (responseIdx + 1) % responses.length;
        });
    }

    // B. Graphite Pencil Canvas Drawing Pad
    const canvas = document.getElementById('pencilCanvas');
    const clearBtn = document.getElementById('clearPencilCanvas');
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    let isDrawing = false;

    // Helper for canvas resize scaling
    function resizeCanvas() {
        const rect = canvas.getBoundingClientRect();
        canvas.width = rect.width;
        canvas.height = rect.height;
        ctx.strokeStyle = '#475569';
        ctx.lineWidth = 4;
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
    }
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    function startDrawing(e) {
        isDrawing = true;
        draw(e);
    }

    function stopDrawing() {
        isDrawing = false;
        ctx.beginPath();
    }

    function draw(e) {
        if (!isDrawing) return;
        const rect = canvas.getBoundingClientRect();
        const clientX = e.touches ? e.touches[0].clientX : e.clientX;
        const clientY = e.touches ? e.touches[0].clientY : e.clientY;

        const x = clientX - rect.left;
        const y = clientY - rect.top;

        ctx.lineTo(x, y);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(x, y);
    }

    canvas.addEventListener('mousedown', startDrawing);
    canvas.addEventListener('mousemove', draw);
    canvas.addEventListener('mouseup', stopDrawing);
    canvas.addEventListener('mouseleave', stopDrawing);

    canvas.addEventListener('touchstart', (e) => { e.preventDefault(); startDrawing(e); });
    canvas.addEventListener('touchmove', (e) => { e.preventDefault(); draw(e); });
    canvas.addEventListener('touchend', stopDrawing);

    if (clearBtn) {
        clearBtn.addEventListener('click', () => {
            SoundFX.playPop();
            ctx.clearRect(0, 0, canvas.width, canvas.height);
        });
    }
}

/* ==========================================================================
   4. Oxygen Section (Ozone Shield UV Demo)
   ========================================================================== */
function initOxygenSection(SoundFX) {
    const toggleBtn = document.getElementById('toggleShieldBtn');
    const shieldBarrier = document.getElementById('shieldBarrier');
    const uvRays = document.getElementById('uvRays');
    const statusText = document.getElementById('ozoneStatusText');

    let shieldActive = true;

    if (toggleBtn) {
        toggleBtn.addEventListener('click', () => {
            SoundFX.playPop();
            shieldActive = !shieldActive;

            if (shieldActive) {
                shieldBarrier.style.opacity = '1';
                shieldBarrier.style.transform = 'scale(1)';
                uvRays.style.right = '50%'; // Blocked at shield
                statusText.textContent = "🛡️ ფარი აქტიურია! O₃ სამეული მავნე სხივებს დედამიწამდე არ უშვებს! ✨";
                statusText.style.color = "#06B6D4";
                toggleBtn.textContent = "🛡️ ოზონის ფარი: ჩართულია";
            } else {
                shieldBarrier.style.opacity = '0.2';
                shieldBarrier.style.transform = 'scale(0.8)';
                uvRays.style.right = '20px'; // Penetrates
                statusText.textContent = "⚠️ ფარი გათიშულია! მავნე ულტრაიისფერი სხივები დედამიწამდე აღწევენ!";
                statusText.style.color = "#EF4444";
                toggleBtn.textContent = "⚠️ ოზონის ფარი: გათიშულია (ჩართვა)";
            }
        });
    }
}

/* ==========================================================================
   5. Phosphorus Section (Dark Mode Glow + Match Striker)
   ========================================================================== */
function initPhosphorusSection(SoundFX) {
    // A. Dark Glow Toggle
    const darkBtn = document.getElementById('toggleDarkGlowBtn');
    const whitePCard = document.getElementById('whitePCard');
    let isDark = false;

    if (darkBtn && whitePCard) {
        darkBtn.addEventListener('click', () => {
            SoundFX.playPop();
            isDark = !isDark;
            whitePCard.classList.toggle('dark-glow', isDark);

            if (isDark) {
                darkBtn.textContent = '☀️ აანთე შუქი';
                SoundFX.playSparkle();
            } else {
                darkBtn.textContent = '🌙 შუქის ჩაქრობა';
            }
        });
    }

    // B. Match Striker
    const strikeBtn = document.getElementById('strikeMatchBtn');
    const flame = document.getElementById('matchFlame');
    const matchStatus = document.getElementById('matchStatus');

    if (strikeBtn && flame) {
        strikeBtn.addEventListener('click', () => {
            SoundFX.playFire();

            flame.classList.add('active');
            matchStatus.textContent = "🔥 ასანთი აინთო! წითელმა ფოსფორმა ხახუნისგან ცეცხლი წარმოქმნა!";
            matchStatus.style.color = "#EF4444";

            setTimeout(() => {
                flame.classList.remove('active');
                matchStatus.textContent = "გაკარი ასანთი ყუთის გვერდზე!";
                matchStatus.style.color = "#F59E0B";
            }, 2500);
        });
    }
}

/* ==========================================================================
   6. Interactive Atom Constructor (Canvas Physics Simulation)
   ========================================================================== */
function initAtomConstructor(SoundFX) {
    const canvas = document.getElementById('atomConstructorCanvas');
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    const presetBtns = document.querySelectorAll('.preset-btn');
    const shakeBtn = document.getElementById('shakeAtomsBtn');
    const stateTitle = document.getElementById('constructorStateTitle');
    const stateDesc = document.getElementById('constructorStateDesc');

    let width, height;

    function updateCanvasSize() {
        const rect = canvas.getBoundingClientRect();
        width = rect.width;
        height = rect.height;
        canvas.width = width;
        canvas.height = height;
    }
    updateCanvasSize();
    window.addEventListener('resize', updateCanvasSize);

    // Atom State Engine
    class Atom {
        constructor(x, y, label = 'C', color = '#3B82F6') {
            this.x = x;
            this.y = y;
            this.targetX = x;
            this.targetY = y;
            this.vx = (Math.random() - 0.5) * 2;
            this.vy = (Math.random() - 0.5) * 2;
            this.radius = 18;
            this.label = label;
            this.color = color;
        }

        update() {
            // Spring force towards target
            const dx = this.targetX - this.x;
            const dy = this.targetY - this.y;

            this.vx += dx * 0.04;
            this.vy += dy * 0.04;

            // Friction / Damping
            this.vx *= 0.82;
            this.vy *= 0.82;

            this.x += this.vx;
            this.y += this.vy;
        }

        draw(ctx) {
            // Atom Body
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
            ctx.fillStyle = this.color;
            ctx.shadowColor = this.color;
            ctx.shadowBlur = 15;
            ctx.fill();
            ctx.shadowBlur = 0;

            // Atom Label
            ctx.fillStyle = '#FFFFFF';
            ctx.font = 'bold 12px Fredoka, sans-serif';
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillText(this.label, this.x, this.y);
        }
    }

    let atoms = [];
    let bonds = []; // Array of [indexA, indexB]
    let currentPreset = 'diamond';

    const presetConfigs = {
        diamond: {
            title: '💎 ალმასის მჭიდრო სტრუქტურა',
            desc: 'ატომები მჭიდროდ ებღაუჭებიან ერთმანეთს პირამიდულ კრისტალში!',
            create() {
                atoms = [];
                bonds = [];
                const color = '#3B82F6';
                const label = 'C';

                // Pyramidal Grid Layout
                const cx = width / 2;
                const cy = height / 2 - 30;

                const positions = [
                    { x: cx, y: cy - 70 },
                    { x: cx - 60, y: cy },
                    { x: cx + 60, y: cy },
                    { x: cx - 120, y: cy + 70 },
                    { x: cx, y: cy + 70 },
                    { x: cx + 120, y: cy + 70 },
                    { x: cx - 60, y: cy + 140 },
                    { x: cx + 60, y: cy + 140 }
                ];

                positions.forEach(pos => {
                    atoms.push(new Atom(pos.x + (Math.random() - 0.5) * 100, pos.y + (Math.random() - 0.5) * 100, label, color));
                    atoms[atoms.length - 1].targetX = pos.x;
                    atoms[atoms.length - 1].targetY = pos.y;
                });

                // Bonds
                bonds = [
                    [0, 1], [0, 2], [1, 3], [1, 4], [2, 4], [2, 5],
                    [3, 6], [4, 6], [4, 7], [5, 7]
                ];
            }
        },

        graphite: {
            title: '✏️ გრაფიტის სრიალა ფენები',
            desc: 'ატომები პარალელურ ფენებად არიან დალაგებული და ერთმანეთზე ვისრიალებთ!',
            create() {
                atoms = [];
                bonds = [];
                const color = '#94A3B8';
                const label = 'C';

                const cx = width / 2;
                const cy = height / 2;

                // 3 horizontal layers
                const layersY = [cy - 80, cy, cy + 80];

                layersY.forEach((ly, lIdx) => {
                    const startIdx = atoms.length;
                    for (let i = 0; i < 5; i++) {
                        const px = cx - 140 + i * 70;
                        const atom = new Atom(px + (Math.random() - 0.5) * 80, ly + (Math.random() - 0.5) * 50, label, color);
                        atom.targetX = px;
                        atom.targetY = ly;
                        atom.layerIdx = lIdx;
                        atoms.push(atom);

                        if (i > 0) {
                            bonds.push([startIdx + i - 1, startIdx + i]);
                        }
                    }
                });
            }
        },

        o2: {
            title: '💨 ჟანგბადის წყვილები (O₂)',
            desc: '2-ატომიანი მეგობრები წყვილებად დაფრინავენ ჰაერში!',
            create() {
                atoms = [];
                bonds = [];
                const color = '#0EA5E9';
                const label = 'O';

                const pairs = 5;
                for (let i = 0; i < pairs; i++) {
                    const cx = 120 + (i % 3) * 220 + (Math.random() - 0.5) * 40;
                    const cy = 100 + Math.floor(i / 3) * 160 + (Math.random() - 0.5) * 40;

                    const a1 = new Atom(cx - 30, cy, label, color);
                    const a2 = new Atom(cx + 30, cy, label, color);

                    a1.targetX = cx - 25; a1.targetY = cy;
                    a2.targetX = cx + 25; a2.targetY = cy;

                    const idx = atoms.length;
                    atoms.push(a1, a2);
                    bonds.push([idx, idx + 1]);
                }
            }
        },

        o3: {
            title: '🛡️ ოზონის სამეულები (O₃)',
            desc: '3-ატომიანი სუპერგმირული სამეულები ქმნიან დამცავ ფარს!',
            create() {
                atoms = [];
                bonds = [];
                const color = '#06B6D4';
                const label = 'O';

                const triplets = 4;
                for (let i = 0; i < triplets; i++) {
                    const cx = 150 + (i % 2) * 320;
                    const cy = 110 + Math.floor(i / 2) * 170;

                    const a1 = new Atom(cx, cy - 30, label, color);
                    const a2 = new Atom(cx - 35, cy + 25, label, color);
                    const a3 = new Atom(cx + 35, cy + 25, label, color);

                    a1.targetX = cx; a1.targetY = cy - 25;
                    a2.targetX = cx - 30; a2.targetY = cy + 20;
                    a3.targetX = cx + 30; a3.targetY = cy + 20;

                    const idx = atoms.length;
                    atoms.push(a1, a2, a3);
                    bonds.push([idx, idx + 1], [idx + 1, idx + 2], [idx + 2, idx]);
                }
            }
        },

        whiteP: {
            title: '🟢 თეთრი ფოსფორი (P₄ კლასტერები)',
            desc: '4 ატომი შეკრულია ოთხკუთხა პირამიდად და ნეონ-მწვანედ ანათებს!',
            create() {
                atoms = [];
                bonds = [];
                const color = '#10B981';
                const label = 'P';

                const tetrahedrons = 4;
                for (let i = 0; i < tetrahedrons; i++) {
                    const cx = 140 + (i % 2) * 320;
                    const cy = 110 + Math.floor(i / 2) * 170;

                    const a1 = new Atom(cx, cy - 35, label, color);
                    const a2 = new Atom(cx - 35, cy + 20, label, color);
                    const a3 = new Atom(cx + 35, cy + 20, label, color);
                    const a4 = new Atom(cx, cy + 5, label, color);

                    a1.targetX = cx; a1.targetY = cy - 30;
                    a2.targetX = cx - 30; a2.targetY = cy + 20;
                    a3.targetX = cx + 30; a3.targetY = cy + 20;
                    a4.targetX = cx; a4.targetY = cy;

                    const idx = atoms.length;
                    atoms.push(a1, a2, a3, a4);
                    bonds.push([idx, idx + 1], [idx, idx + 2], [idx, idx + 3], [idx + 1, idx + 3], [idx + 2, idx + 3]);
                }
            }
        }
    };

    // Load initial preset
    presetConfigs.diamond.create();

    // Preset Buttons Click Listeners
    presetBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            SoundFX.playPop();
            presetBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const presetKey = btn.dataset.preset;
            if (presetConfigs[presetKey]) {
                currentPreset = presetKey;
                presetConfigs[presetKey].create();
                stateTitle.textContent = presetConfigs[presetKey].title;
                stateDesc.textContent = presetConfigs[presetKey].desc;
            }
        });
    });

    // Shake Button
    if (shakeBtn) {
        shakeBtn.addEventListener('click', () => {
            SoundFX.playClink();
            atoms.forEach(atom => {
                atom.vx = (Math.random() - 0.5) * 45;
                atom.vy = (Math.random() - 0.5) * 45;
            });
        });
    }

    // Animation Loop
    let time = 0;
    function animate() {
        ctx.clearRect(0, 0, width, height);
        time += 0.03;

        // Custom motion animation depending on mode
        if (currentPreset === 'graphite') {
            // Slide graphite layers horizontally
            atoms.forEach(atom => {
                const shift = Math.sin(time + atom.layerIdx) * 20;
                atom.x += (atom.targetX + shift - atom.x) * 0.05;
            });
        }

        // 1. Draw Bonds
        bonds.forEach(([iA, iB]) => {
            const aA = atoms[iA];
            const aB = atoms[iB];
            if (aA && aB) {
                ctx.beginPath();
                ctx.moveTo(aA.x, aA.y);
                ctx.lineTo(aB.x, aB.y);
                ctx.strokeStyle = 'rgba(255, 255, 255, 0.4)';
                ctx.lineWidth = 3;
                ctx.stroke();
            }
        });

        // 2. Update & Draw Atoms
        atoms.forEach(atom => {
            atom.update();
            atom.draw(ctx);
        });

        requestAnimationFrame(animate);
    }
    animate();
}

/* ==========================================================================
   7. Navigation & UX Effects
   ========================================================================== */
function initNavigation() {
    const navLinks = document.querySelectorAll('.nav-link');
    const sections = document.querySelectorAll('section');

    window.addEventListener('scroll', () => {
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop - 100;
            if (window.scrollY >= sectionTop) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.add('active');
            }
        });
    });
}
