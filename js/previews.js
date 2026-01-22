// Preview Canvases for Demo Cards

// Particle Wave Preview
function initParticlePreview() {
    const canvas = document.getElementById('preview-particle');
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    canvas.width = 350;
    canvas.height = 250;
    
    const particles = [];
    const particleCount = 50;
    
    class Particle {
        constructor() {
            this.x = Math.random() * canvas.width;
            this.y = Math.random() * canvas.height;
            this.baseX = this.x;
            this.baseY = this.y;
            this.size = Math.random() * 2 + 1;
        }
        
        draw(time) {
            const dx = Math.sin(time * 0.002 + this.baseX * 0.02) * 20;
            const dy = Math.cos(time * 0.002 + this.baseY * 0.02) * 20;
            
            ctx.fillStyle = 'rgba(99, 102, 241, 0.7)';
            ctx.beginPath();
            ctx.arc(this.x + dx, this.y + dy, this.size, 0, Math.PI * 2);
            ctx.fill();
        }
    }
    
    for (let i = 0; i < particleCount; i++) {
        particles.push(new Particle());
    }
    
    function animate(time) {
        ctx.fillStyle = 'rgba(2, 6, 23, 0.1)';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        
        particles.forEach(p => p.draw(time));
        
        requestAnimationFrame(animate);
    }
    
    animate(0);
}

// Three.js Cube Preview
function initThreePreview() {
    const canvas = document.getElementById('preview-three');
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    canvas.width = 350;
    canvas.height = 250;
    
    let rotationX = 0;
    let rotationY = 0;
    
    function drawCube() {
        ctx.fillStyle = '#020617';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        
        const cx = canvas.width / 2;
        const cy = canvas.height / 2;
        const size = 60;
        
        const vertices = [
            [-1, -1, -1], [1, -1, -1], [1, 1, -1], [-1, 1, -1],
            [-1, -1, 1], [1, -1, 1], [1, 1, 1], [-1, 1, 1]
        ];
        
        const projected = vertices.map(v => {
            let [x, y, z] = v;
            
            // Rotate around Y axis
            const cosY = Math.cos(rotationY);
            const sinY = Math.sin(rotationY);
            const tempX = x * cosY - z * sinY;
            z = x * sinY + z * cosY;
            x = tempX;
            
            // Rotate around X axis
            const cosX = Math.cos(rotationX);
            const sinX = Math.sin(rotationX);
            const tempY = y * cosX - z * sinX;
            z = y * sinX + z * cosX;
            y = tempY;
            
            return [cx + x * size, cy + y * size, z];
        });
        
        const edges = [
            [0, 1], [1, 2], [2, 3], [3, 0],
            [4, 5], [5, 6], [6, 7], [7, 4],
            [0, 4], [1, 5], [2, 6], [3, 7]
        ];
        
        const colors = ['#6366f1', '#8b5cf6', '#06b6d4', '#f093fb'];
        
        edges.forEach((edge, i) => {
            const [start, end] = edge;
            ctx.strokeStyle = colors[i % colors.length];
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.moveTo(projected[start][0], projected[start][1]);
            ctx.lineTo(projected[end][0], projected[end][1]);
            ctx.stroke();
        });
        
        rotationX += 0.02;
        rotationY += 0.02;
        
        requestAnimationFrame(drawCube);
    }
    
    drawCube();
}

// Morphing Shapes Preview
function initMorphPreview() {
    const canvas = document.getElementById('preview-morph');
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    canvas.width = 350;
    canvas.height = 250;
    
    function drawShape(time) {
        ctx.fillStyle = 'rgba(2, 6, 23, 0.2)';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        
        const cx = canvas.width / 2;
        const cy = canvas.height / 2;
        const points = 6;
        
        ctx.beginPath();
        for (let i = 0; i <= points; i++) {
            const angle = (i / points) * Math.PI * 2;
            const r = 60 + Math.sin(time * 0.003 + i) * 15;
            const x = cx + Math.cos(angle + time * 0.001) * r;
            const y = cy + Math.sin(angle + time * 0.001) * r;
            
            if (i === 0) ctx.moveTo(x, y);
            else ctx.lineTo(x, y);
        }
        ctx.closePath();
        
        ctx.fillStyle = 'rgba(139, 92, 246, 0.5)';
        ctx.fill();
        ctx.strokeStyle = 'rgba(139, 92, 246, 1)';
        ctx.lineWidth = 2;
        ctx.stroke();
        
        requestAnimationFrame(drawShape);
    }
    
    drawShape(0);
}

// Matrix Rain Preview
function initMatrixPreview() {
    const canvas = document.getElementById('preview-matrix');
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    canvas.width = 350;
    canvas.height = 250;
    
    const characters = '01';
    const fontSize = 14;
    const columns = canvas.width / fontSize;
    
    const drops = [];
    for (let i = 0; i < columns; i++) {
        drops[i] = Math.random() * -100;
    }
    
    function draw() {
        ctx.fillStyle = 'rgba(0, 0, 0, 0.05)';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        
        ctx.fillStyle = '#0F0';
        ctx.font = fontSize + 'px monospace';
        
        for (let i = 0; i < drops.length; i++) {
            const text = characters[Math.floor(Math.random() * characters.length)];
            ctx.fillText(text, i * fontSize, drops[i] * fontSize);
            
            if (drops[i] * fontSize > canvas.height && Math.random() > 0.98) {
                drops[i] = 0;
            }
            drops[i]++;
        }
        
        requestAnimationFrame(draw);
    }
    
    draw();
}

// Galaxy Swirl Preview
function initGalaxyPreview() {
    const canvas = document.getElementById('preview-galaxy');
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    canvas.width = 350;
    canvas.height = 250;
    
    const centerX = canvas.width / 2;
    const centerY = canvas.height / 2;
    const particles = [];
    
    class Particle {
        constructor(angle, distance) {
            this.angle = angle;
            this.distance = distance;
            this.radius = Math.random() * 1.5 + 0.5;
            this.speed = Math.random() * 0.02 + 0.01;
            this.hue = Math.random() * 60 + 220;
        }
        
        update() {
            this.angle += this.speed;
            this.distance += 0.3;
            
            if (this.distance > 120) {
                this.distance = 10;
                this.angle = Math.random() * Math.PI * 2;
            }
        }
        
        draw() {
            const x = centerX + Math.cos(this.angle) * this.distance;
            const y = centerY + Math.sin(this.angle) * this.distance * 0.7;
            
            ctx.beginPath();
            ctx.arc(x, y, this.radius, 0, Math.PI * 2);
            ctx.fillStyle = `hsla(${this.hue}, 80%, 60%, 0.8)`;
            ctx.fill();
        }
    }
    
    for (let i = 0; i < 100; i++) {
        const angle = (i / 100) * Math.PI * 2;
        const distance = 10 + Math.random() * 100;
        particles.push(new Particle(angle, distance));
    }
    
    function animate() {
        ctx.fillStyle = 'rgba(0, 0, 0, 0.1)';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        
        particles.forEach(p => {
            p.update();
            p.draw();
        });
        
        // Center glow
        const gradient = ctx.createRadialGradient(centerX, centerY, 0, centerX, centerY, 30);
        gradient.addColorStop(0, 'rgba(139, 92, 246, 0.8)');
        gradient.addColorStop(1, 'rgba(0, 0, 0, 0)');
        ctx.fillStyle = gradient;
        ctx.beginPath();
        ctx.arc(centerX, centerY, 30, 0, Math.PI * 2);
        ctx.fill();
        
        requestAnimationFrame(animate);
    }
    
    animate();
}

// Initialize all previews when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    initParticlePreview();
    initThreePreview();
    initMorphPreview();
    initMatrixPreview();
    initGalaxyPreview();
});
