// Preview Canvases for Demo Cards

function initParticlePreview() {
    const canvas = document.getElementById('preview-particle');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    canvas.width = 350, canvas.height = 250;
    const particles = [];
    for (let i = 0; i < 50; i++) {
        particles.push({
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height,
            baseX: Math.random() * canvas.width,
            baseY: Math.random() * canvas.height,
            size: Math.random() * 2 + 1
        });
    }
    function animate(time) {
        ctx.fillStyle = 'rgba(2, 6, 23, 0.1)', ctx.fillRect(0, 0, canvas.width, canvas.height);
        particles.forEach(p => {
            const dx = Math.sin(time * 0.002 + p.baseX * 0.02) * 20, dy = Math.cos(time * 0.002 + p.baseY * 0.02) * 20;
            ctx.fillStyle = 'rgba(99, 102, 241, 0.7)', ctx.beginPath(), ctx.arc(p.x + dx, p.y + dy, p.size, 0, Math.PI * 2), ctx.fill();
        });
        requestAnimationFrame(animate);
    }
    animate(0);
}

function initThreePreview() {
    const canvas = document.getElementById('preview-three');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    canvas.width = 350, canvas.height = 250;
    let rotX = 0, rotY = 0;
    function draw() {
        ctx.fillStyle = '#020617', ctx.fillRect(0, 0, canvas.width, canvas.height);
        const cx = canvas.width / 2, cy = canvas.height / 2, size = 60;
        const vertices = [[-1,-1,-1],[1,-1,-1],[1,1,-1],[-1,1,-1],[-1,-1,1],[1,-1,1],[1,1,1],[-1,1,1]];
        const projected = vertices.map(v => {
            let [x,y,z] = v;
            const cosY = Math.cos(rotY), sinY = Math.sin(rotY), tempX = x * cosY - z * sinY;
            z = x * sinY + z * cosY, x = tempX;
            const cosX = Math.cos(rotX), sinX = Math.sin(rotX), tempY = y * cosX - z * sinX;
            z = y * sinX + z * cosX, y = tempY;
            return [cx + x * size, cy + y * size, z];
        });
        const edges = [[0,1],[1,2],[2,3],[3,0],[4,5],[5,6],[6,7],[7,4],[0,4],[1,5],[2,6],[3,7]];
        const colors = ['#6366f1', '#8b5cf6', '#06b6d4', '#f093fb'];
        edges.forEach((edge, i) => {
            const [start, end] = edge;
            ctx.strokeStyle = colors[i % colors.length], ctx.lineWidth = 2, ctx.beginPath();
            ctx.moveTo(projected[start][0], projected[start][1]);
            ctx.lineTo(projected[end][0], projected[end][1]), ctx.stroke();
        });
        rotX += 0.02, rotY += 0.02, requestAnimationFrame(draw);
    }
    draw();
}

function initMorphPreview() {
    const canvas = document.getElementById('preview-morph');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    canvas.width = 350, canvas.height = 250;
    function animate(time) {
        ctx.fillStyle = 'rgba(2, 6, 23, 0.2)', ctx.fillRect(0, 0, canvas.width, canvas.height);
        const cx = canvas.width / 2, cy = canvas.height / 2, points = 6;
        ctx.beginPath();
        for (let i = 0; i <= points; i++) {
            const angle = i / points * Math.PI * 2, r = 60 + Math.sin(time * 0.003 + i) * 15;
            const x = cx + Math.cos(angle + time * 0.001) * r, y = cy + Math.sin(angle + time * 0.001) * r;
            i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
        }
        ctx.closePath(), ctx.fillStyle = 'rgba(139, 92, 246, 0.5)', ctx.fill();
        ctx.strokeStyle = 'rgba(139, 92, 246, 1)', ctx.lineWidth = 2, ctx.stroke();
        requestAnimationFrame(animate);
    }
    animate(0);
}

function initMatrixPreview() {
    const canvas = document.getElementById('preview-matrix');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    canvas.width = 350, canvas.height = 250;
    const fontSize = 14, columns = canvas.width / fontSize;
    const drops = Array.from({ length: Math.floor(columns) }, () => Math.random() * -100);
    function draw() {
        ctx.fillStyle = 'rgba(0, 0, 0, 0.05)', ctx.fillRect(0, 0, canvas.width, canvas.height);
        ctx.fillStyle = '#0F0', ctx.font = fontSize + 'px monospace';
        for (let i = 0; i < drops.length; i++) {
            ctx.fillText(Math.random() > 0.5 ? '1' : '0', i * fontSize, drops[i] * fontSize);
            if (drops[i] * fontSize > canvas.height && Math.random() > 0.98) drops[i] = 0;
            drops[i]++;
        }
        requestAnimationFrame(draw);
    }
    draw();
}

function initGalaxyPreview() {
    const canvas = document.getElementById('preview-galaxy');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    canvas.width = 350, canvas.height = 250;
    const cx = canvas.width / 2, cy = canvas.height / 2;
    const particles = Array.from({ length: 100 }, (_, i) => ({
        angle: i / 100 * Math.PI * 2,
        distance: 10 + Math.random() * 100,
        radius: Math.random() * 1.5 + 0.5,
        speed: Math.random() * 0.02 + 0.01,
        hue: Math.random() * 60 + 220
    }));
    function animate() {
        ctx.fillStyle = 'rgba(0, 0, 0, 0.1)', ctx.fillRect(0, 0, canvas.width, canvas.height);
        particles.forEach(p => {
            p.angle += p.speed, p.distance += 0.3;
            if (p.distance > 120) { p.distance = 10, p.angle = Math.random() * Math.PI * 2; }
            const x = cx + Math.cos(p.angle) * p.distance, y = cy + Math.sin(p.angle) * p.distance * 0.7;
            ctx.beginPath(), ctx.arc(x, y, p.radius, 0, Math.PI * 2);
            ctx.fillStyle = `hsla(${p.hue}, 80%, 60%, 0.8)`, ctx.fill();
        });
        const gradient = ctx.createRadialGradient(cx, cy, 0, cx, cy, 30);
        gradient.addColorStop(0, 'rgba(139, 92, 246, 0.8)'), gradient.addColorStop(1, 'rgba(0, 0, 0, 0)');
        ctx.fillStyle = gradient, ctx.beginPath(), ctx.arc(cx, cy, 30, 0, Math.PI * 2), ctx.fill();
        requestAnimationFrame(animate);
    }
    animate();
}

function initAudioPreview() {
    const canvas = document.getElementById('preview-audio');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    canvas.width = 350, canvas.height = 250;
    let time = 0;
    function animate() {
        ctx.fillStyle = 'rgba(2, 6, 23, 0.2)', ctx.fillRect(0, 0, canvas.width, canvas.height);
        const bars = 32, barWidth = canvas.width / bars;
        for (let i = 0; i < bars; i++) {
            const height = 50 + Math.sin(time * 0.1 + i * 0.5) * 80 + Math.random() * 20;
            const gradient = ctx.createLinearGradient(0, canvas.height - height / 2, 0, canvas.height);
            gradient.addColorStop(0, `hsl(${i / bars * 360}, 70%, 60%)`);
            gradient.addColorStop(1, `hsl(${i / bars * 360 + 60}, 70%, 40%)`);
            ctx.fillStyle = gradient;
            ctx.fillRect(i * barWidth, canvas.height / 2 - height / 2, barWidth - 2, height);
        }
        time++, requestAnimationFrame(animate);
    }
    animate();
}

function initFireworksPreview() {
    const canvas = document.getElementById('preview-fireworks');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    canvas.width = 350, canvas.height = 250;
    const particles = [];
    canvas.addEventListener('click', (e) => {
        const rect = canvas.getBoundingClientRect();
        for (let i = 0; i < 50; i++) {
            particles.push({
                x: e.clientX - rect.left,
                y: e.clientY - rect.top,
                vx: (Math.random() - 0.5) * 6,
                vy: (Math.random() - 0.5) * 6,
                alpha: 1,
                color: `hsl(${Math.random() * 360}, 70%, 60%)`
            });
        }
    });
    function animate() {
        ctx.fillStyle = 'rgba(0, 0, 0, 0.2)', ctx.fillRect(0, 0, canvas.width, canvas.height);
        particles.forEach((p, i) => {
            p.alpha > 0 ? (p.x += p.vx, p.y += p.vy, p.vy += 0.05, p.alpha -= 0.02, ctx.globalAlpha = p.alpha, ctx.fillStyle = p.color, ctx.beginPath(), ctx.arc(p.x, p.y, 2, 0, Math.PI * 2), ctx.fill(), ctx.globalAlpha = 1) : particles.splice(i, 1);
        });
        requestAnimationFrame(animate);
    }
    animate();
}

function initLiquidPreview() {
    const canvas = document.getElementById('preview-liquid');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    canvas.width = 350, canvas.height = 250;
    let time = 0;
    function animate() {
        ctx.fillStyle = 'rgba(2, 6, 23, 0.1)', ctx.fillRect(0, 0, canvas.width, canvas.height);
        ctx.beginPath();
        for (let x = 0; x <= canvas.width; x++) {
            const y = canvas.height / 2 + Math.sin(x * 0.02 + time) * 30 + Math.sin(x * 0.01 + time * 1.5) * 20;
            x === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
        }
        ctx.lineTo(canvas.width, canvas.height), ctx.lineTo(0, canvas.height), ctx.closePath();
        const gradient = ctx.createLinearGradient(0, canvas.height / 2 - 30, 0, canvas.height);
        gradient.addColorStop(0, 'rgba(6, 182, 212, 0.6)'), gradient.addColorStop(1, 'rgba(6, 182, 212, 0.1)');
        ctx.fillStyle = gradient, ctx.fill();
        time += 0.03, requestAnimationFrame(animate);
    }
    animate();
}

function initTreePreview() {
    const canvas = document.getElementById('preview-tree');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    canvas.width = 350, canvas.height = 250;
    let angle = 0;
    function drawTree(x, y, len, angle, width) {
        ctx.beginPath(), ctx.strokeStyle = '#10b981', ctx.lineWidth = width, ctx.moveTo(x, y);
        const endX = x + Math.sin(angle * Math.PI / 180) * len;
        const endY = y - Math.cos(angle * Math.PI / 180) * len;
        ctx.lineTo(endX, endY), ctx.stroke();
        if (len > 10) {
            drawTree(endX, endY, len * 0.7, angle + 20 + angle * 0.1, width * 0.7);
            drawTree(endX, endY, len * 0.7, angle - 20 + angle * 0.1, width * 0.7);
        }
    }
    function animate() {
        ctx.clearRect(0, 0, canvas.width, canvas.height), angle += 0.05, drawTree(canvas.width / 2, canvas.height, 60, angle, 4);
        requestAnimationFrame(animate);
    }
    animate();
}

function initKaleidoscopePreview() {
    const canvas = document.getElementById('preview-kaleidoscope');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    canvas.width = 350, canvas.height = 250;
    let rotation = 0;
    function draw() {
        ctx.fillStyle = 'rgba(0, 0, 0, 0.1)', ctx.fillRect(0, 0, canvas.width, canvas.height);
        const cx = canvas.width / 2, cy = canvas.height / 2, segments = 8;
        for (let i = 0; i < segments; i++) {
            ctx.save(), ctx.translate(cx, cy), ctx.rotate(rotation + i * 2 * Math.PI / segments);
            ctx.beginPath();
            for (let j = 0; j < 5; j++) {
                const a = j / 5 * Math.PI, r = 50 + Math.sin(j + rotation) * 20;
                j === 0 ? ctx.moveTo(Math.cos(a) * r, Math.sin(a) * r) : ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r);
            }
            ctx.closePath(), ctx.fillStyle = `hsl(${i / segments * 360}, 70%, 60%)`, ctx.fill(), ctx.restore();
        }
        rotation += 0.02, requestAnimationFrame(draw);
    }
    draw();
}

function initSnowPreview() {
    const canvas = document.getElementById('preview-snow');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    canvas.width = 350, canvas.height = 250;
    const snowflakes = Array.from({ length: 100 }, () => ({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        size: Math.random() * 3 + 1,
        speed: Math.random() * 1 + 0.5,
        wind: Math.random() * 2 - 1
    }));
    function animate() {
        ctx.fillStyle = 'rgba(10, 10, 26, 0.2)', ctx.fillRect(0, 0, canvas.width, canvas.height);
        snowflakes.forEach(f => {
            f.y += f.speed, f.x += f.wind;
            if (f.y > canvas.height) { f.y = -10, f.x = Math.random() * canvas.width; }
            ctx.fillStyle = 'rgba(255, 255, 255, 0.8)', ctx.beginPath(), ctx.arc(f.x, f.y, f.size, 0, Math.PI * 2), ctx.fill();
        });
        requestAnimationFrame(animate);
    }
    animate();
}

function initRipplePreview() {
    const canvas = document.getElementById('preview-ripple');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    canvas.width = 350, canvas.height = 250;
    const ripples = [];
    canvas.addEventListener('click', (e) => {
        const rect = canvas.getBoundingClientRect();
        ripples.push({ x: e.clientX - rect.left, y: e.clientY - rect.top, radius: 0, alpha: 1 });
    });
    function animate() {
        ctx.fillStyle = 'rgba(2, 6, 23, 0.1)', ctx.fillRect(0, 0, canvas.width, canvas.height);
        ripples.forEach((r, i) => {
            r.alpha > 0 ? (r.radius += 3, r.alpha = 1 - r.radius / 100, ctx.globalAlpha = r.alpha, ctx.strokeStyle = '#4facfe', ctx.lineWidth = 2, ctx.beginPath(), ctx.arc(r.x, r.y, r.radius, 0, Math.PI * 2), ctx.stroke(), ctx.globalAlpha = 1) : ripples.splice(i, 1);
        });
        requestAnimationFrame(animate);
    }
    animate();
}

function initTextPreview() {
    const canvas = document.getElementById('preview-text');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    canvas.width = 350, canvas.height = 250;
    const particles = [];
    const text = 'CODE';
    ctx.font = 'bold 80px Arial', ctx.fillStyle = '#fff', ctx.textAlign = 'center', ctx.fillText(text, canvas.width / 2, canvas.height / 2);
    const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    for (let y = 0; y < canvas.height; y += 4) {
        for (let x = 0; x < canvas.width; x += 4) {
            if (imageData.data[(y * canvas.width + x) * 4 + 3] > 128) {
                particles.push({ x, y, baseX: x, baseY: y, size: 2, hue: Math.random() * 60 + 270 });
            }
        }
    }
    canvas.addEventListener('mousemove', (e) => {
        const rect = canvas.getBoundingClientRect();
        const mouseX = e.clientX - rect.left, mouseY = e.clientY - rect.top;
        particles.forEach(p => {
            const dx = mouseX - p.x, dy = mouseY - p.y, dist = Math.sqrt(dx * dx + dy * dy);
            if (dist < 50) { p.x -= dx / dist * 5, p.y -= dy / dist * 5; }
            else { p.x += (p.baseX - p.x) * 0.1, p.y += (p.baseY - p.y) * 0.1; }
        });
    });
    function animate() {
        ctx.fillStyle = 'rgba(2, 6, 23, 0.2)', ctx.fillRect(0, 0, canvas.width, canvas.height);
        particles.forEach(p => {
            ctx.fillStyle = `hsl(${p.hue}, 70%, 60%)`, ctx.beginPath(), ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2), ctx.fill();
        });
        requestAnimationFrame(animate);
    }
    animate();
}

function initDNAPreview() {
    const canvas = document.getElementById('preview-dna');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    canvas.width = 350, canvas.height = 250;
    const cx = canvas.width / 2, cy = canvas.height / 2, strands = 20;
    let rotation = 0;
    function animate() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        for (let i = 0; i < strands; i++) {
            const y = cy - (strands / 2) * 10 + i * 10, a = i * 0.15 + rotation, r = 60 * Math.cos(i * 0.15 + rotation);
            const x1 = cx + r, y1 = y + r * 0.3 * Math.sin(i * 0.15 + rotation);
            const x2 = cx - r, y2 = y - r * 0.3 * Math.sin(i * 0.15 + rotation);
            ctx.fillStyle = '#22c55e', ctx.beginPath(), ctx.arc(x1, y1, 4, 0, Math.PI * 2), ctx.fill();
            ctx.fillStyle = '#3b82f6', ctx.beginPath(), ctx.arc(x2, y2, 4, 0, Math.PI * 2), ctx.fill();
            if (i % 2 === 0) {
                ctx.strokeStyle = 'rgba(255,255,255,0.3)', ctx.lineWidth = 1, ctx.beginPath();
                ctx.moveTo(x1, y1), ctx.lineTo(x2, y2), ctx.stroke();
            }
        }
        rotation += 0.03, requestAnimationFrame(animate);
    }
    animate();
}

function initTetrisPreview() {
    const canvas = document.getElementById('preview-tetris');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    canvas.width = 350, canvas.height = 250;
    const piece = { shape: [[1,1,1,1]], x: 100, y: 50, color: '#06b6d4' };
    let rotation = 0;
    function animate() {
        ctx.fillStyle = '#020617', ctx.fillRect(0, 0, canvas.width, canvas.height);
        ctx.fillStyle = piece.color, ctx.shadowColor = piece.color, ctx.shadowBlur = 10;
        for (let y = 0; y < piece.shape.length; y++) {
            for (let x = 0; x < piece.shape[y].length; x++) {
                if (piece.shape[y][x]) {
                    ctx.fillRect(piece.x + x * 20, piece.y + y * 20 + Math.sin(rotation) * 20, 18, 18);
                }
            }
        }
        ctx.shadowBlur = 0, rotation += 0.05;
        if (rotation > Math.PI * 2) rotation = 0;
        requestAnimationFrame(animate);
    }
    animate();
}

function initClockPreview() {
    const canvas = document.getElementById('preview-clock');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    canvas.width = 350, canvas.height = 250;
    function draw() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        const cx = canvas.width / 2, cy = canvas.height / 2, r = 80;
        ctx.beginPath(), ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fillStyle = '#1e1b4b', ctx.fill();
        ctx.strokeStyle = '#6366f1', ctx.lineWidth = 3, ctx.stroke();
        const now = new Date;
        const sec = now.getSeconds() * Math.PI / 30 - Math.PI / 2;
        const min = now.getMinutes() * Math.PI / 30 - Math.PI / 2;
        const hour = (now.getHours() % 12) * Math.PI / 6 + now.getMinutes() * Math.PI / 360 - Math.PI / 2;
        ctx.beginPath(), ctx.moveTo(cx, cy), ctx.lineTo(cx + Math.cos(hour) * 40, cy + Math.sin(hour) * 40);
        ctx.strokeStyle = '#22c55e', ctx.lineWidth = 4, ctx.stroke();
        ctx.beginPath(), ctx.moveTo(cx, cy), ctx.lineTo(cx + Math.cos(min) * 55, cy + Math.sin(min) * 55);
        ctx.strokeStyle = '#3b82f6', ctx.lineWidth = 3, ctx.stroke();
        ctx.beginPath(), ctx.moveTo(cx, cy), ctx.lineTo(cx + Math.cos(sec) * 65, cy + Math.sin(sec) * 65);
        ctx.strokeStyle = '#ef4444', ctx.lineWidth = 1, ctx.stroke();
        ctx.beginPath(), ctx.arc(cx, cy, 5, 0, Math.PI * 2), ctx.fillStyle = '#fff', ctx.fill();
        requestAnimationFrame(draw);
    }
    draw();
}

function initTypewriterPreview() {
    const canvas = document.getElementById('preview-typewriter');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    canvas.width = 350, canvas.height = 250;
    const text = 'Typing...';
    let charIndex = 0, lastUpdate = 0;
    function animate(timestamp) {
        ctx.fillStyle = 'rgba(2, 6, 23, 0.1)', ctx.fillRect(0, 0, canvas.width, canvas.height);
        ctx.font = '24px Courier New', ctx.fillStyle = '#a78bfa', ctx.textAlign = 'center';
        ctx.fillText(text.substring(0, Math.floor(charIndex)), canvas.width / 2, canvas.height / 2);
        if (timestamp - lastUpdate > 100) {
            charIndex = (charIndex + 0.5) % (text.length + 3);
            lastUpdate = timestamp;
        }
        requestAnimationFrame(animate);
    }
    animate(0);
}

document.addEventListener('DOMContentLoaded', () => {
    initParticlePreview(), initThreePreview(), initMorphPreview();
    initMatrixPreview(), initGalaxyPreview(), initAudioPreview();
    initFireworksPreview(), initLiquidPreview(), initTreePreview();
    initKaleidoscopePreview(), initSnowPreview(), initRipplePreview();
    initTextPreview(), initDNAPreview(), initTetrisPreview();
    initClockPreview(), initTypewriterPreview();
});
