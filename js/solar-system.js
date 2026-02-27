/**
 * Solar System 3D — Enhanced Web Simulation
 * Uses global THREE r147 + OrbitControls
 * All planet data ported from Python/vPython original
 */

/* ═══════════════════════════════════════════════════════════════════════════
   PLANET + MOON DATA (from planets.py / moons.py)
═══════════════════════════════════════════════════════════════════════════ */
const PI = Math.PI;

const PLANETS_DATA = [
    {
        name: "Mercury", a: 57909050, e: 0.205630, incl: 7 * PI / 180, ra: 0.8436854966, M0: 3.0507657193,
        radius: 2439.7, tilt: 0.1 * PI / 180, spin: 2 * PI / 4222.6, color: 0x9c9c9c, emissive: 0x0a0a0a,
        atmoColor: null,
        desc: "Smallest planet, closest to the Sun", dist: "57.9 million km", period: "88 days", moons: 0
    },

    {
        name: "Venus", a: 108208000, e: 0.0067, incl: 3.39 * PI / 180, ra: 1.3381895772, M0: 0.8746717546,
        radius: 6051.8, tilt: 177 * PI / 180, spin: -2 * PI / 2802, color: 0xd4a055, emissive: 0x1a0800,
        atmoColor: "rgba(220,160,60,0.25)",
        desc: "Hottest planet, thick CO₂ atmosphere", dist: "108.2 million km", period: "225 days", moons: 0
    },

    {
        name: "Earth", a: 149598261, e: 0.01671123, incl: 0, ra: 0, M0: 6.2398515744,
        radius: 6378, tilt: 23 * PI / 180, spin: 2 * PI / 24, color: 0x1f6bb5, emissive: 0x000d1f,
        atmoColor: "rgba(80,160,255,0.22)",
        desc: "Our home planet — pale blue dot", dist: "149.6 million km", period: "365.25 days", moons: 1
    },

    {
        name: "Mars", a: 227939100, e: 0.093315, incl: 1.85 * PI / 180, ra: 0.8676591934, M0: 0.3378329113,
        radius: 3393.5, tilt: 25 * PI / 180, spin: 2 * PI / 24.66, color: 0xbc3a1c, emissive: 0x1a0400,
        atmoColor: "rgba(200,100,60,0.12)",
        desc: "The Red Planet — home of Olympus Mons", dist: "227.9 million km", period: "687 days", moons: 2
    },

    {
        name: "Jupiter", a: 778547200, e: 0.048775, incl: 1.31 * PI / 180, ra: 1.7504400393, M0: 0.3284360586,
        radius: 71400, tilt: 3 * PI / 180, spin: 2 * PI / 9.93, color: 0xb5844a, emissive: 0x0e0500,
        atmoColor: "rgba(200,140,70,0.18)",
        detail: "bands",
        desc: "Largest planet — iconic Great Red Spot", dist: "778.5 million km", period: "11.86 years", moons: 95
    },

    {
        name: "Saturn", a: 1433449370, e: 0.055723, incl: 2.49 * PI / 180, ra: 1.98, M0: 5.5911055356,
        radius: 60000, tilt: 27 * PI / 180, spin: 2 * PI / 10.66, color: 0xc9a96e, emissive: 0x0e0700,
        atmoColor: "rgba(200,170,100,0.12)",
        detail: "bands",
        desc: "Famous for its spectacular ring system", dist: "1.43 billion km", period: "29.46 years", moons: 146,
        rings: true, rIn: 1.22, rOut: 2.35, rColor: 0xb09060
    },

    {
        name: "Uranus", a: 2876679082, e: 0.044405, incl: 0.77 * PI / 180, ra: 1.2908891856, M0: 2.4950479462,
        radius: 25600, tilt: 98 * PI / 180, spin: -2 * PI / 17.24, color: 0x6dc8c8, emissive: 0x001818,
        atmoColor: "rgba(100,220,220,0.15)",
        desc: "Ice giant with extreme 98° axial tilt", dist: "2.87 billion km", period: "84 years", moons: 28,
        rings: true, rIn: 1.5, rOut: 1.95, rColor: 0x70bbbb
    },

    {
        name: "Neptune", a: 4503443661, e: 0.011214, incl: 1.77 * PI / 180, ra: 2.3001058656, M0: 4.6734206826,
        radius: 24300, tilt: 30 * PI / 180, spin: 2 * PI / 16.11, color: 0x2244cc, emissive: 0x00041a,
        atmoColor: "rgba(60,100,255,0.18)",
        desc: "Farthest planet — fastest winds in the Solar System", dist: "4.5 billion km", period: "164.8 years", moons: 16
    },
];

const MOONS_DATA = [
    { name: "Moon", planet: 2, a: 384399 * 50, e: 0.0549, incl: (-23.4 + 5.145) * PI / 180, ra: -PI / 2, M0: 0, radius: 1737.1, spin: 2 * PI / 708.7 },
    { name: "Phobos", planet: 3, a: 9376 * 1000, e: 0.0151, incl: 0, ra: -PI / 2, M0: 0, radius: 112.67, spin: 0 },
    { name: "Deimos", planet: 3, a: 23463.2 * 650, e: 0.0003, incl: 0, ra: -PI / 2, M0: 0, radius: 100, spin: 0 },
    { name: "Io", planet: 4, a: 421800 * 450, e: 0.0041, incl: 0.0386, ra: 0, M0: 0, radius: 1821.6, spin: 0 },
    { name: "Europa", planet: 4, a: 670900 * 300, e: 0.009, incl: 0.0082, ra: 0, M0: 0, radius: 1560.8, spin: 0 },
    { name: "Ganymede", planet: 4, a: 1070400 * 300, e: 0.0013, incl: 0.0035, ra: 0, M0: 0, radius: 2634.1, spin: 0 },
    { name: "Callisto", planet: 4, a: 1882700 * 150, e: 0.0074, incl: 0.0034, ra: 0, M0: 0, radius: 2410.3, spin: 0 },
    { name: "Titan", planet: 5, a: 1221870 * 300, e: 0.0288, incl: 0, ra: -PI / 2, M0: 0, radius: 2576, spin: 0 },
    { name: "Triton", planet: 7, a: 354759 * 300, e: 0, incl: 0, ra: -PI / 2, M0: 0, radius: 1353.4, spin: 0 },
];

const SUN_DATA = {
    name: "Sun", radius: 695500,
    desc: "Our star — a G-type main-sequence yellow dwarf at the center of the Solar System",
    diameter: "1.39 million km", surfTemp: "5,500 °C", coreTemp: "15 million °C", mass: "1.989 × 10³⁰ kg",
};

/* ═══════════════════════════════════════════════════════════════════════════
   SCENE CONSTANTS
═══════════════════════════════════════════════════════════════════════════ */
const SCENE_SCALE = 1 / 1.5e6;
const ORBIT_SEGS = 512;

function getVisualRadius(r, type) {
    if (type === 'sun') return 18;
    if (type === 'planet') return Math.pow(r, 0.48) * 0.06;
    if (type === 'moon') return Math.max(Math.pow(r, 0.4) * 0.05, 0.4);
    return 1;
}

/* ═══════════════════════════════════════════════════════════════════════════
   SIMULATION STATE
═══════════════════════════════════════════════════════════════════════════ */
let scene, camera, renderer, controls;
let simSpeed = 0.5;
let paused = false;
let simTime = 0;
let focusMesh = null;
let _pauseBtn = null;

const planetMeshes = [];
const moonMeshes = [];
const orbitLines = [];
const atmoMeshes = [];
let sunMesh, sunGlow, sunCorona;

/* ═══════════════════════════════════════════════════════════════════════════
   KEPLER SOLVER
═══════════════════════════════════════════════════════════════════════════ */
function solveKepler(M, e) {
    let E = M;
    for (let i = 0; i < 60; i++) {
        const dE = (M - E + e * Math.sin(E)) / (1 - e * Math.cos(E));
        E += dE;
        if (Math.abs(dE) < 1e-11) break;
    }
    return E;
}

function kepXYZ(body, days, parentPos) {
    const { a, e, incl, ra, M0 } = body;
    const period = Math.pow(a / 149598261, 1.5) * 365.25;
    const n = (2 * PI) / period;
    const M = ((M0 + n * days) % (2 * PI) + 2 * PI) % (2 * PI);
    const E = solveKepler(M, e);
    const nu = 2 * Math.atan2(Math.sqrt(1 + e) * Math.sin(E / 2), Math.sqrt(1 - e) * Math.cos(E / 2));
    const r = a * (1 - e * Math.cos(E));
    const xO = r * Math.cos(nu), yO = r * Math.sin(nu);
    const cO = Math.cos(ra), sO = Math.sin(ra);
    const ci = Math.cos(incl), si = Math.sin(incl);
    const x = (cO * xO - sO * ci * yO) * SCENE_SCALE;
    const z = (sO * xO + cO * ci * yO) * SCENE_SCALE;
    const y = si * yO * SCENE_SCALE;
    return parentPos
        ? new THREE.Vector3(x + parentPos.x, y + parentPos.y, z + parentPos.z)
        : new THREE.Vector3(x, y, z);
}

/* ═══════════════════════════════════════════════════════════════════════════
   ENHANCED PROCEDURAL TEXTURES
═══════════════════════════════════════════════════════════════════════════ */

/* ----- Star Field -------------------------------------------------------- */
function makeStarTex() {
    const W = 4096, H = 2048;
    const C = document.createElement('canvas');
    C.width = W; C.height = H;
    const ctx = C.getContext('2d');

    // Deep space gradient background
    const bg = ctx.createRadialGradient(W / 2, H / 2, 0, W / 2, H / 2, W * 0.7);
    bg.addColorStop(0, '#040818');
    bg.addColorStop(0.5, '#020510');
    bg.addColorStop(1, '#000005');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, W, H);

    // Milky Way band
    const bx = ctx.createLinearGradient(0, H * 0.3, 0, H * 0.7);
    bx.addColorStop(0, 'rgba(80,100,180,0)');
    bx.addColorStop(0.3, 'rgba(80,100,180,0.04)');
    bx.addColorStop(0.5, 'rgba(100,120,200,0.07)');
    bx.addColorStop(0.7, 'rgba(80,100,180,0.04)');
    bx.addColorStop(1, 'rgba(80,100,180,0)');
    ctx.fillStyle = bx;
    ctx.fillRect(0, 0, W, H);

    // Star colors: white, blue-white, yellow-white, orange-tint
    const starColors = [
        [255, 255, 255], [200, 220, 255], [255, 248, 220], [255, 220, 180],
        [180, 210, 255], [255, 255, 255], [255, 255, 255], [255, 255, 255],
    ];

    // Bright anchor stars (a few large ones)
    for (let i = 0; i < 300; i++) {
        const x = Math.random() * W, y = Math.random() * H;
        const [r, g, b] = starColors[Math.floor(Math.random() * starColors.length)];
        const size = Math.random() * 2.5 + 1.2;
        const grd = ctx.createRadialGradient(x, y, 0, x, y, size * 3);
        grd.addColorStop(0, `rgba(${r},${g},${b},1)`);
        grd.addColorStop(0.4, `rgba(${r},${g},${b},0.5)`);
        grd.addColorStop(1, `rgba(${r},${g},${b},0)`);
        ctx.fillStyle = grd;
        ctx.beginPath(); ctx.arc(x, y, size * 3, 0, PI * 2); ctx.fill();
    }

    // Medium stars
    for (let i = 0; i < 3000; i++) {
        const x = Math.random() * W, y = Math.random() * H;
        const [r, g, b] = starColors[Math.floor(Math.random() * starColors.length)];
        const size = Math.random() * 1.2 + 0.4;
        const alpha = Math.random() * 0.7 + 0.3;
        ctx.beginPath(); ctx.arc(x, y, size, 0, PI * 2);
        ctx.fillStyle = `rgba(${r},${g},${b},${alpha})`; ctx.fill();
    }

    // Fine dust stars
    for (let i = 0; i < 8000; i++) {
        const x = Math.random() * W, y = Math.random() * H;
        ctx.beginPath(); ctx.arc(x, y, Math.random() * 0.5 + 0.1, 0, PI * 2);
        ctx.fillStyle = `rgba(200,220,255,${Math.random() * 0.4 + 0.05})`; ctx.fill();
    }

    const tex = new THREE.CanvasTexture(C);
    tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
    return tex;
}

/* ----- Sun Texture ------------------------------------------------------- */
function makeSunTex() {
    const S = 1024;
    const C = document.createElement('canvas'); C.width = C.height = S;
    const ctx = C.getContext('2d');

    // Vibrant radial gradient core
    const grad = ctx.createRadialGradient(S / 2, S / 2, S * 0.05, S / 2, S / 2, S / 2);
    grad.addColorStop(0, '#fffbe6');
    grad.addColorStop(0.15, '#ffe066');
    grad.addColorStop(0.35, '#ffcc00');
    grad.addColorStop(0.7, '#ff9900');
    grad.addColorStop(1, '#ff6600');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, S, S);

    // Animated plasma flares
    ctx.globalAlpha = 0.38;
    for (let i = 0; i < 80; i++) {
        const a = Math.random() * PI * 2, d = Math.random() * S * 0.42;
        const cx = S / 2 + Math.cos(a) * d, cy = S / 2 + Math.sin(a) * d;
        const cr = Math.random() * S * 0.07 + S * 0.02;
        const cg = ctx.createRadialGradient(cx, cy, 0, cx, cy, cr);
        cg.addColorStop(0, 'rgba(255,255,180,0.95)');
        cg.addColorStop(0.5, 'rgba(255,180,60,0.5)');
        cg.addColorStop(1, 'rgba(255,100,0,0)');
        ctx.fillStyle = cg;
        ctx.beginPath(); ctx.arc(cx, cy, cr, 0, PI * 2); ctx.fill();
    }
    // Sunspots
    ctx.globalAlpha = 0.22;
    for (let i = 0; i < 24; i++) {
        const a = Math.random() * PI * 2, d = Math.random() * S * 0.32;
        const cx = S / 2 + Math.cos(a) * d, cy = S / 2 + Math.sin(a) * d;
        const cr = Math.random() * S * 0.05 + S * 0.012;
        const sg = ctx.createRadialGradient(cx, cy, 0, cx, cy, cr);
        sg.addColorStop(0, 'rgba(60,15,0,0.95)');
        sg.addColorStop(0.5, 'rgba(100,30,0,0.6)');
        sg.addColorStop(1, 'rgba(160,50,0,0)');
        ctx.fillStyle = sg;
        ctx.beginPath(); ctx.arc(cx, cy, cr, 0, PI * 2); ctx.fill();
    }
    // Subtle surface turbulence
    ctx.globalAlpha = 0.12;
    for (let i = 0; i < 60; i++) {
        const cx = Math.random() * S, cy = Math.random() * S;
        const cr = Math.random() * S * 0.09 + S * 0.01;
        ctx.fillStyle = 'rgba(255,255,255,0.18)';
        ctx.beginPath(); ctx.arc(cx, cy, cr, 0, PI * 2); ctx.fill();
    }
    ctx.globalAlpha = 1;
    return new THREE.CanvasTexture(C);
}

/* ----- Planet Texture ---------------------------------------------------- */
function makePlanetTex(pd) {
    const S = 1024;
    const C = document.createElement('canvas'); C.width = C.height = S;
    const ctx = C.getContext('2d');
    const color = pd.color;
    const r = (color >> 16) & 0xff;
    const g = (color >> 8) & 0xff;
    const b = color & 0xff;
    const name = pd.name;

    // Base solid color
    ctx.fillStyle = `rgb(${r},${g},${b})`;
    ctx.fillRect(0, 0, S, S);


    if (name === 'Earth') {
        drawEarth(ctx, S, r, g, b);
    } else if (name === 'Jupiter') {
        drawJupiter(ctx, S, r, g, b);
    } else if (name === 'Saturn') {
        drawSaturn(ctx, S, r, g, b);
    } else if (name === 'Uranus' || name === 'Neptune') {
        drawIceGiant(ctx, S, r, g, b, name === 'Neptune');
    } else if (name === 'Mars') {
        drawMars(ctx, S, r, g, b);
    } else if (name === 'Venus') {
        drawVenus(ctx, S, r, g, b);
    } else if (name === 'Mercury') {
        drawMercury(ctx, S, r, g, b);
    }

    return new THREE.CanvasTexture(C);
}

function clamp(r, g, b) { return `rgb(${Math.min(r, 255)},${Math.min(g, 255)},${Math.min(b, 255)})`; }

function drawEarth(ctx, S, r, g, b) {
    // Ocean + continent patches
    ctx.globalAlpha = 0.7;
    const patches = [
        { x: 0.3, y: 0.4, w: 0.18, h: 0.28, col: 'rgba(34,120,40,0.9)' },   // Americas-like
        { x: 0.55, y: 0.35, w: 0.20, h: 0.30, col: 'rgba(34,140,50,0.85)' }, // Europe/Africa-like
        { x: 0.78, y: 0.40, w: 0.12, h: 0.20, col: 'rgba(40,130,55,0.8)' },  // Asia-like
    ];
    patches.forEach(({ x, y, w, h, col }) => {
        ctx.fillStyle = col;
        ctx.beginPath();
        ctx.ellipse(S * x, S * y, S * w * 0.5, S * h * 0.5, Math.random() * 0.5, 0, PI * 2);
        ctx.fill();
    });
    // Polar ice caps
    ctx.globalAlpha = 0.9;
    const icN = ctx.createRadialGradient(S / 2, 0, 0, S / 2, 0, S * 0.22);
    icN.addColorStop(0, 'rgba(240,245,255,1)');
    icN.addColorStop(1, 'rgba(200,230,255,0)');
    ctx.fillStyle = icN; ctx.fillRect(0, 0, S, S * 0.22);
    const icS = ctx.createRadialGradient(S / 2, S, 0, S / 2, S, S * 0.18);
    icS.addColorStop(0, 'rgba(240,245,255,1)');
    icS.addColorStop(1, 'rgba(200,230,255,0)');
    ctx.fillStyle = icS; ctx.fillRect(0, S * 0.82, S, S * 0.18);
    // Cloud wisps
    ctx.globalAlpha = 0.22;
    for (let i = 0; i < 12; i++) {
        const cx = Math.random() * S, cy = Math.random() * S, cw = S * (0.08 + Math.random() * 0.2);
        ctx.fillStyle = 'rgba(255,255,255,1)';
        ctx.beginPath(); ctx.ellipse(cx, cy, cw, cw * 0.18, Math.random() * PI, 0, PI * 2); ctx.fill();
    }
    ctx.globalAlpha = 1;
}

function drawJupiter(ctx, S, r, g, b) {
    const bands = [
        { y: 0.05, h: 0.06, col: `rgba(200,170,100,0.6)` },
        { y: 0.13, h: 0.08, col: `rgba(160,100,60,0.55)` },
        { y: 0.23, h: 0.07, col: `rgba(220,190,130,0.5)` },
        { y: 0.32, h: 0.09, col: `rgba(170,110,65,0.6)` },
        { y: 0.43, h: 0.06, col: `rgba(200,160,90,0.5)` },
        { y: 0.51, h: 0.10, col: `rgba(155,95,55,0.65)` }, // equatorial belt
        { y: 0.63, h: 0.07, col: `rgba(195,155,85,0.5)` },
        { y: 0.72, h: 0.08, col: `rgba(165,105,60,0.55)` },
        { y: 0.82, h: 0.06, col: `rgba(215,180,115,0.45)` },
        { y: 0.90, h: 0.08, col: `rgba(175,115,70,0.5)` },
    ];
    ctx.globalAlpha = 1;
    bands.forEach(({ y, h, col }) => {
        ctx.fillStyle = col;
        ctx.fillRect(0, S * y, S, S * h);
    });
    // Great Red Spot
    ctx.globalAlpha = 0.85;
    const grs = ctx.createRadialGradient(S * 0.6, S * 0.62, 0, S * 0.6, S * 0.62, S * 0.08);
    grs.addColorStop(0, 'rgba(180,60,30,0.95)');
    grs.addColorStop(0.5, 'rgba(160,80,50,0.7)');
    grs.addColorStop(1, 'rgba(140,70,40,0)');
    ctx.fillStyle = grs;
    ctx.beginPath(); ctx.ellipse(S * 0.6, S * 0.62, S * 0.1, S * 0.065, -0.2, 0, PI * 2); ctx.fill();
    ctx.globalAlpha = 1;
}

function drawSaturn(ctx, S, r, g, b) {
    // Smoother gradient bands for Saturn
    const bands = [
        { y: 0.0, h: 0.1, col: `rgba(210,185,140,0.8)` },
        { y: 0.1, h: 0.05, col: `rgba(180,150,110,0.7)` },
        { y: 0.15, h: 0.15, col: `rgba(220,195,150,0.85)` },
        { y: 0.3, h: 0.1, col: `rgba(190,165,120,0.75)` },
        { y: 0.4, h: 0.2, col: `rgba(230,205,160,0.9)` }, // Equatorial zone
        { y: 0.6, h: 0.1, col: `rgba(200,175,130,0.8)` },
        { y: 0.7, h: 0.15, col: `rgba(215,190,145,0.75)` },
        { y: 0.85, h: 0.05, col: `rgba(185,155,115,0.7)` },
        { y: 0.9, h: 0.1, col: `rgba(210,185,140,0.8)` },
    ];
    bands.forEach(({ y, h, col }) => {
        ctx.fillStyle = col;
        ctx.fillRect(0, S * y, S, S * h);
    });
    // Add subtle blending streaks
    ctx.globalAlpha = 0.2;
    for (let i = 0; i < 40; i++) {
        ctx.fillStyle = `rgba(255,255,255,0.3)`;
        ctx.fillRect(0, S * Math.random(), S, S * (0.01 + Math.random() * 0.02));
    }
    ctx.globalAlpha = 1;
}

function drawIceGiant(ctx, S, r, g, b, isNeptune) {
    // Smoother gradient for ice giants
    const grad = ctx.createLinearGradient(0, 0, 0, S);
    grad.addColorStop(0, `rgba(${Math.min(r + 20, 255)},${Math.min(g + 30, 255)},${Math.min(b + 40, 255)},0.8)`);
    grad.addColorStop(0.5, `rgba(${r},${g},${b},1)`);
    grad.addColorStop(1, `rgba(${Math.max(r - 20, 0)},${Math.max(g - 20, 0)},${Math.max(b - 10, 0)},0.8)`);
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, S, S);

    // Subtle horizontal streaks
    ctx.globalAlpha = 0.15;
    for (let i = 0; i < 20; i++) {
        const y = S * Math.random();
        ctx.fillStyle = Math.random() > 0.5 ? 'rgba(255,255,255,0.5)' : 'rgba(0,0,0,0.2)';
        ctx.fillRect(0, y, S, S * (0.01 + Math.random() * 0.02));
    }

    if (isNeptune) {
        // Great Dark Spot
        ctx.globalAlpha = 0.6;
        ctx.fillStyle = `rgba(${Math.max(r - 50, 0)},${Math.max(g - 50, 0)},${Math.max(b - 40, 0)},0.8)`;
        ctx.beginPath(); ctx.ellipse(S * 0.55, S * 0.42, S * 0.1, S * 0.065, 0.3, 0, PI * 2); ctx.fill();
    }
    ctx.globalAlpha = 1;
}

function drawMars(ctx, S, r, g, b) {
    ctx.globalAlpha = 0.5;
    // Darker polar regions + dust
    for (let i = 0; i < 80; i++) {
        const cx = Math.random() * S, cy = Math.random() * S;
        const cr = Math.random() * S * 0.04 + 2;
        ctx.fillStyle = i % 3 === 0
            ? `rgba(${Math.min(r + 20, 255)},${Math.max(g - 10, 0)},${Math.max(b - 10, 0)},${Math.random() * 0.3})`
            : `rgba(${Math.max(r - 30, 0)},${Math.max(g - 20, 0)},${Math.max(b - 10, 0)},${Math.random() * 0.25})`;
        ctx.beginPath(); ctx.arc(cx, cy, cr, 0, PI * 2); ctx.fill();
    }
    // Polar ice (south)
    ctx.globalAlpha = 0.8;
    const ice = ctx.createRadialGradient(S * 0.5, S * 0.92, 0, S * 0.5, S * 0.92, S * 0.14);
    ice.addColorStop(0, 'rgba(240,248,255,1)');
    ice.addColorStop(1, 'rgba(230,240,255,0)');
    ctx.fillStyle = ice; ctx.fillRect(0, S * 0.78, S, S * 0.22);
    // Olympus Mons hint
    ctx.globalAlpha = 0.3;
    ctx.fillStyle = `rgba(${Math.max(r - 20, 0)},${Math.max(g - 15, 0)},${Math.max(b - 5, 0)},0.6)`;
    ctx.beginPath(); ctx.ellipse(S * 0.35, S * 0.42, S * 0.09, S * 0.06, -0.3, 0, PI * 2); ctx.fill();
    ctx.globalAlpha = 1;
}

function drawVenus(ctx, S, r, g, b) {
    // Swirling cloud bands
    ctx.globalAlpha = 0.45;
    for (let i = 0; i < 10; i++) {
        const y = S * (i / 10) + Math.random() * S * 0.05;
        ctx.fillStyle = `rgba(${Math.min(r + 30, 255)},${Math.min(g + 20, 255)},${Math.max(b - 20, 0)},0.5)`;
        ctx.fillRect(0, y, S, S * 0.04);
    }
    ctx.globalAlpha = 1;
}

function drawMercury(ctx, S, r, g, b) {
    // Cratered surface
    ctx.globalAlpha = 0.55;
    for (let i = 0; i < 40; i++) {
        const cx = Math.random() * S, cy = Math.random() * S;
        const cr = Math.random() * S * 0.035 + 3;
        ctx.strokeStyle = `rgba(${Math.max(r - 50, 0)},${Math.max(g - 50, 0)},${Math.max(b - 50, 0)},0.5)`;
        ctx.lineWidth = 1.5;
        ctx.beginPath(); ctx.arc(cx, cy, cr, 0, PI * 2); ctx.stroke();
        // crater floor
        ctx.fillStyle = `rgba(${Math.max(r - 30, 0)},${Math.max(g - 30, 0)},${Math.max(b - 30, 0)},0.3)`;
        ctx.beginPath(); ctx.arc(cx, cy, cr * 0.6, 0, PI * 2); ctx.fill();
    }
    ctx.globalAlpha = 1;
}

/* ----- Moon Texture ------------------------------------------------------ */
function makeMoonTex() {
    const S = 512;
    const C = document.createElement('canvas'); C.width = C.height = S;
    const ctx = C.getContext('2d');
    ctx.fillStyle = '#b0b0b0';
    ctx.fillRect(0, 0, S, S);
    ctx.globalAlpha = 0.55;
    for (let i = 0; i < 25; i++) {
        const cx = Math.random() * S, cy = Math.random() * S, cr = Math.random() * S * 0.04 + 3;
        ctx.strokeStyle = `rgba(100,100,100,0.5)`; ctx.lineWidth = 1.5;
        ctx.beginPath(); ctx.arc(cx, cy, cr, 0, PI * 2); ctx.stroke();
        ctx.fillStyle = `rgba(90,90,90,0.3)`;
        ctx.beginPath(); ctx.arc(cx, cy, cr * 0.6, 0, PI * 2); ctx.fill();
    }
    ctx.globalAlpha = 1;
    return new THREE.CanvasTexture(C);
}

/* ----- Ring Texture ------------------------------------------------------ */
function makeRingTex(hexColor) {
    const W = 512, H = 64;
    const C = document.createElement('canvas'); C.width = W; C.height = H;
    const ctx = C.getContext('2d');
    const r = (hexColor >> 16) & 0xff, g = (hexColor >> 8) & 0xff, b = hexColor & 0xff;

    // Create detailed ring bands using a linear gradient
    const gr = ctx.createLinearGradient(0, 0, W, 0);
    gr.addColorStop(0, `rgba(${r},${g},${b},0)`);
    gr.addColorStop(0.1, `rgba(${Math.min(r + 60, 255)},${Math.min(g + 50, 255)},${Math.min(b + 30, 255)},0.2)`);
    gr.addColorStop(0.2, `rgba(${Math.min(r + 20, 255)},${Math.min(g + 15, 255)},${b},0.85)`); // Inner bright
    gr.addColorStop(0.35, `rgba(${Math.min(r + 50, 255)},${Math.min(g + 45, 255)},${Math.min(b + 25, 255)},0.95)`);
    gr.addColorStop(0.40, `rgba(${Math.max(r - 30, 0)},${Math.max(g - 30, 0)},${Math.max(b - 20, 0)},0.6)`);
    gr.addColorStop(0.5, `rgba(${r},${g},${b},0.9)`); // Cassini division gap starting
    gr.addColorStop(0.55, `rgba(${Math.max(r - 80, 0)},${Math.max(g - 80, 0)},${Math.max(b - 80, 0)},0.1)`); // Cassini division
    gr.addColorStop(0.6, `rgba(${Math.min(r + 35, 255)},${Math.min(g + 30, 255)},${Math.min(b + 15, 255)},0.88)`); // Outer A ring
    gr.addColorStop(0.75, `rgba(${r},${g},${b},0.7)`);
    gr.addColorStop(0.85, `rgba(${Math.max(r - 40, 0)},${Math.max(g - 40, 0)},${Math.max(b - 40, 0)},0.2)`); // Encke gap
    gr.addColorStop(0.9, `rgba(${Math.min(r + 20, 255)},${Math.min(g + 15, 255)},${b},0.5)`); // F ring
    gr.addColorStop(1, `rgba(${r},${g},${b},0)`);

    ctx.fillStyle = gr; ctx.fillRect(0, 0, W, H);
    return new THREE.CanvasTexture(C);
}

/* ═══════════════════════════════════════════════════════════════════════════
   ORBIT LINES
═══════════════════════════════════════════════════════════════════════════ */
function buildOrbitLine(body, parentPos, hexColor) {
    const pts = [];
    for (let i = 0; i <= ORBIT_SEGS; i++) {
        const angle = (i / ORBIT_SEGS) * PI * 2;
        const E = angle;
        const nu = 2 * Math.atan2(Math.sqrt(1 + body.e) * Math.sin(E / 2), Math.sqrt(1 - body.e) * Math.cos(E / 2));
        const rr = body.a * (1 - body.e * Math.cos(E));
        const xO = rr * Math.cos(nu), yO = rr * Math.sin(nu);
        const cO = Math.cos(body.ra), sO = Math.sin(body.ra);
        const ci = Math.cos(body.incl), si = Math.sin(body.incl);
        const px = (cO * xO - sO * ci * yO) * SCENE_SCALE + (parentPos ? parentPos.x : 0);
        const pz = (sO * xO + cO * ci * yO) * SCENE_SCALE + (parentPos ? parentPos.z : 0);
        const py = si * yO * SCENE_SCALE + (parentPos ? parentPos.y : 0);
        pts.push(new THREE.Vector3(px, py, pz));
    }
    const geo = new THREE.BufferGeometry().setFromPoints(pts);
    const mat = new THREE.LineBasicMaterial({ color: hexColor, transparent: true, opacity: 0.18 });
    return new THREE.Line(geo, mat);
}

/* ═══════════════════════════════════════════════════════════════════════════
   ATMOSPHERE GLOW (sprite halo)
═══════════════════════════════════════════════════════════════════════════ */
function makeAtmoTex(cssColor) {
    const S = 256;
    const C = document.createElement('canvas'); C.width = C.height = S;
    const ctx = C.getContext('2d');
    const gr = ctx.createRadialGradient(S / 2, S / 2, S * 0.28, S / 2, S / 2, S / 2);
    gr.addColorStop(0, cssColor.replace(')', ',0.0)').replace('rgba', 'rgba'));
    // Parse out color components
    const m = cssColor.match(/[\d.]+/g);
    const [cr, cg, cb, ca] = m.map(Number);
    const inner = `rgba(${cr},${cg},${cb},${(ca || 0.2) * 0.8})`;
    const outer = `rgba(${cr},${cg},${cb},0)`;
    const grr = ctx.createRadialGradient(S / 2, S / 2, S * 0.3, S / 2, S / 2, S / 2);
    grr.addColorStop(0, inner);
    grr.addColorStop(1, outer);
    ctx.fillStyle = grr;
    ctx.beginPath(); ctx.arc(S / 2, S / 2, S / 2, 0, PI * 2); ctx.fill();
    return new THREE.CanvasTexture(C);
}

/* ═══════════════════════════════════════════════════════════════════════════
   INIT
═══════════════════════════════════════════════════════════════════════════ */
function init() {
    // Renderer
    renderer = new THREE.WebGLRenderer({
        canvas: document.getElementById('canvas'),
        antialias: true,
        logarithmicDepthBuffer: true
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.0;

    scene = new THREE.Scene();

    // Starfield sphere
    const starGeo = new THREE.SphereGeometry(900, 80, 40);
    const starMat = new THREE.MeshBasicMaterial({ map: makeStarTex(), side: THREE.BackSide });
    scene.add(new THREE.Mesh(starGeo, starMat));

    // Camera
    camera = new THREE.PerspectiveCamera(55, window.innerWidth / window.innerHeight, 0.00001, 2000);
    camera.position.set(0, 80, 200);

    // OrbitControls
    controls = new THREE.OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.06;
    controls.minDistance = 0.001;
    controls.maxDistance = 900;
    controls.zoomSpeed = 1.0;
    controls.rotateSpeed = 0.6;
    controls.panSpeed = 0.8;

    // Lights
    scene.add(new THREE.AmbientLight(0x112255, 0.35));
    const sunLight = new THREE.PointLight(0xfff5e0, 2.8, 0, 1.4);
    scene.add(sunLight);

    buildSun();
    PLANETS_DATA.forEach((pd, idx) => buildPlanet(pd, idx));
    MOONS_DATA.forEach(md => buildMoon(md));

    window.addEventListener('resize', onResize);
    window.addEventListener('keydown', onKey);
    renderer.domElement.addEventListener('click', onClick);

    // Cache pause btn reference
    _pauseBtn = document.getElementById('btn-pause');

    animate();
}

/* ═══════════════════════════════════════════════════════════════════════════
   BUILD BODIES
═══════════════════════════════════════════════════════════════════════════ */
function buildSun() {
    const r = getVisualRadius(SUN_DATA.radius, 'sun');

    // Core mesh
    const geo = new THREE.SphereGeometry(r, 64, 32);
    const mat = new THREE.MeshStandardMaterial({
        map: makeSunTex(),
        emissive: new THREE.Color(0xff8800),
        emissiveIntensity: 1.6,
        roughness: 1, metalness: 0,
    });
    sunMesh = new THREE.Mesh(geo, mat);
    sunMesh.userData = { type: 'sun', data: SUN_DATA };
    scene.add(sunMesh);

    // Enhanced glow halo #1
    const gGeo = new THREE.SphereGeometry(r * 1.6, 32, 16);
    const gMat = new THREE.MeshBasicMaterial({ color: 0xffe066, transparent: true, opacity: 0.13, side: THREE.BackSide });
    sunGlow = new THREE.Mesh(gGeo, gMat);
    scene.add(sunGlow);

    // Richer outer corona #2
    const cGeo = new THREE.SphereGeometry(r * 2.4, 32, 16);
    const cMat = new THREE.MeshBasicMaterial({ color: 0xff9900, transparent: true, opacity: 0.07, side: THREE.BackSide });
    sunCorona = new THREE.Mesh(cGeo, cMat);
    scene.add(sunCorona);
}

function buildPlanet(pd, idx) {
    const r = getVisualRadius(pd.radius, 'planet');
    const geo = new THREE.SphereGeometry(r, 64, 32);
    const mat = new THREE.MeshStandardMaterial({
        map: makePlanetTex(pd),
        emissive: new THREE.Color(pd.emissive),
        emissiveIntensity: 0.06,
        roughness: 0.90,
        metalness: 0.03,
    });
    const mesh = new THREE.Mesh(geo, mat);
    mesh.castShadow = mesh.receiveShadow = true;

    const tiltPivot = new THREE.Group();
    tiltPivot.rotation.z = pd.tilt;
    tiltPivot.add(mesh);
    scene.add(tiltPivot);

    mesh.userData = { type: 'planet', data: pd, idx, spinAngle: Math.random() * PI * 2 };

    // Atmosphere glow
    if (pd.atmoColor) {
        const aGeo = new THREE.SphereGeometry(r * 1.16, 32, 16);
        const aMat = new THREE.MeshBasicMaterial({
            color: new THREE.Color().setStyle(pd.atmoColor.match(/rgba?\([\d,.\s]+\)/)?.[0] || '#ffffff'),
            transparent: true,
            opacity: 0.09,
            side: THREE.BackSide,
            depthWrite: false,
        });
        const atmo = new THREE.Mesh(aGeo, aMat);
        tiltPivot.add(atmo);
    }

    // Rings
    if (pd.rings) {
        const rGeo = new THREE.RingGeometry(r * pd.rIn, r * pd.rOut, 128, 4);
        const posArr = rGeo.attributes.position;
        const uvArr = rGeo.attributes.uv;
        const v3 = new THREE.Vector3();
        const rIn_w = r * pd.rIn, rOut_w = r * pd.rOut;
        for (let i = 0; i < posArr.count; i++) {
            v3.fromBufferAttribute(posArr, i);
            uvArr.setXY(i, (v3.length() - rIn_w) / (rOut_w - rIn_w), 0.5);
        }
        const rMat = new THREE.MeshBasicMaterial({ map: makeRingTex(pd.rColor), side: THREE.DoubleSide, transparent: true, opacity: 0.88, depthWrite: false });
        const ring = new THREE.Mesh(rGeo, rMat);
        ring.rotation.x = PI / 2;
        ring.renderOrder = 1;
        tiltPivot.add(ring);
    }

    planetMeshes.push({ mesh, tiltPivot, data: pd, idx });

    const ol = buildOrbitLine({ a: pd.a, e: pd.e, incl: pd.incl, ra: pd.ra }, null, pd.color);
    orbitLines.push(ol);
    scene.add(ol);
}

function buildMoon(md) {
    const r = getVisualRadius(md.radius, 'moon');
    const geo = new THREE.SphereGeometry(r, 24, 12);
    const mat = new THREE.MeshStandardMaterial({ map: makeMoonTex(), roughness: 0.95, metalness: 0 });
    const mesh = new THREE.Mesh(geo, mat);
    mesh.userData = { type: 'moon', data: md, spinAngle: Math.random() * PI * 2 };
    scene.add(mesh);
    moonMeshes.push({ mesh, data: md });
}

/* ═══════════════════════════════════════════════════════════════════════════
   LABELS
═══════════════════════════════════════════════════════════════════════════ */
const labelEls = {};
let labelsVisible = true;

function getLabel(name) {
    if (!labelEls[name]) {
        const el = document.createElement('div');
        el.className = 'planet-label';
        el.textContent = name;
        document.getElementById('labels').appendChild(el);
        labelEls[name] = el;
    }
    return labelEls[name];
}

function placeLabel(name, worldPos) {
    const el = getLabel(name);
    const ndc = worldPos.clone().project(camera);
    if (ndc.z > 1) { el.style.display = 'none'; return; }
    el.style.display = 'block';
    el.style.left = `${(ndc.x * 0.5 + 0.5) * window.innerWidth + 14}px`;
    el.style.top = `${(-ndc.y * 0.5 + 0.5) * window.innerHeight - 8}px`;
}

/* ═══════════════════════════════════════════════════════════════════════════
   ANIMATION LOOP
═══════════════════════════════════════════════════════════════════════════ */
let _raf;
function animate() {
    _raf = requestAnimationFrame(animate);
    if (!paused) simTime += simSpeed;

    // Planets
    planetMeshes.forEach(({ mesh, tiltPivot, data }) => {
        const pos = kepXYZ({ a: data.a, e: data.e, incl: data.incl, ra: data.ra, M0: data.M0 }, simTime, null);
        tiltPivot.position.copy(pos);
        mesh.userData.spinAngle += data.spin * simSpeed * 0.04;
        mesh.rotation.y = mesh.userData.spinAngle;
        if (labelsVisible) placeLabel(data.name, pos);
    });

    // Moons
    moonMeshes.forEach(({ mesh, data }) => {
        const parent = planetMeshes.find(p => p.idx === data.planet);
        const parentPos = parent ? parent.tiltPivot.position : null;
        const pos = kepXYZ({ a: data.a, e: data.e, incl: data.incl, ra: data.ra, M0: data.M0 }, simTime, parentPos);
        mesh.position.copy(pos);
    });

    // Sun animations
    const t = Date.now() * 0.001;
    sunMesh.rotation.y += 0.001;
    sunGlow.scale.setScalar(1 + 0.04 * Math.sin(t * 0.7));
    sunCorona.scale.setScalar(1 + 0.06 * Math.sin(t * 0.4 + 1.2));

    // Camera follow
    if (focusMesh) {
        const wp = new THREE.Vector3();
        focusMesh.getWorldPosition(wp);
        controls.target.lerp(wp, 0.05);
    }

    controls.update();
    renderer.render(scene, camera);
}

/* ═══════════════════════════════════════════════════════════════════════════
   RESIZE
═══════════════════════════════════════════════════════════════════════════ */
function onResize() {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
}

/* ═══════════════════════════════════════════════════════════════════════════
   KEYBOARD
═══════════════════════════════════════════════════════════════════════════ */
function onKey(e) {
    if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') return;
    switch (e.key.toLowerCase()) {
        case 'q': simSpeed = Math.min(simSpeed * 1.5, 800); break;
        case 'a': simSpeed = Math.max(simSpeed / 1.5, 0.005); break;
        case 'p': togglePauseInternal(); break;
        case 'escape': clearFocus(); break;
        case 'l': toggleLabels(); break;
        case 'o': toggleOrbits(); break;
    }
}

/* ═══════════════════════════════════════════════════════════════════════════
   RAYCASTER CLICK
═══════════════════════════════════════════════════════════════════════════ */
const raycaster = new THREE.Raycaster();
const mouse2 = new THREE.Vector2();

function onClick(e) {
    // Ignore clicks on UI elements
    if (e.target !== renderer.domElement) return;

    mouse2.x = (e.clientX / window.innerWidth) * 2 - 1;
    mouse2.y = (e.clientY / window.innerHeight) * -2 + 1;
    raycaster.setFromCamera(mouse2, camera);

    const targets = [sunMesh, ...planetMeshes.map(p => p.mesh)];
    const hits = raycaster.intersectObjects(targets, false);
    if (!hits.length) return;

    const obj = hits[0].object;
    const ud = obj.userData;
    focusMesh = obj;

    const iconColor = ud.type === 'sun' ? 0xffcc44 : ud.data.color;
    showPanel(ud.data, ud.type, iconColor);

    const wp = obj.getWorldPosition(new THREE.Vector3());
    const r = ud.type === 'sun'
        ? SUN_DATA.radius * SUN_SCALE * SCENE_SCALE * 5
        : ud.data.radius * PLANET_SCALE * SCENE_SCALE * 10;
    const dir = camera.position.clone().sub(wp).normalize();
    camera.position.copy(wp.clone().addScaledVector(dir, r));
    controls.target.copy(wp);
}

/* ═══════════════════════════════════════════════════════════════════════════
   INFO PANEL
═══════════════════════════════════════════════════════════════════════════ */
function showPanel(data, type, iconColor) {
    const icon = document.getElementById('info-icon');
    const hex = '#' + iconColor.toString(16).padStart(6, '0');
    const lr = Math.min(((iconColor >> 16) & 0xff) + 80, 255);
    const lg = Math.min(((iconColor >> 8) & 0xff) + 80, 255);
    const lb = Math.min((iconColor & 0xff) + 80, 255);
    icon.style.background = `radial-gradient(circle at 35% 35%, rgb(${lr},${lg},${lb}), ${hex})`;
    icon.style.boxShadow = `0 0 24px ${hex}60`;

    document.getElementById('info-name').textContent = data.name;
    document.getElementById('info-desc').textContent = data.desc || data.description || '';

    const tbl = document.getElementById('info-table');
    tbl.innerHTML = '';

    const rows = type === 'sun'
        ? [['Diameter', data.diameter], ['Surface Temp', data.surfTemp], ['Core Temp', data.coreTemp], ['Mass', data.mass]]
        : [['Distance', data.dist], ['Orbital Period', data.period], ['Moons', data.moons ?? '—'], ['Radius', `${(+data.radius).toLocaleString()} km`]];

    rows.forEach(([k, v]) => {
        const tr = document.createElement('tr');
        tr.innerHTML = `<td class="info-key">${k}</td><td class="info-val">${v}</td>`;
        tbl.appendChild(tr);
    });

    document.getElementById('info-panel').classList.add('visible');
}

function clearFocus() {
    focusMesh = null;
    document.getElementById('info-panel').classList.remove('visible');
}

/* ═══════════════════════════════════════════════════════════════════════════
   TOGGLE HELPERS
═══════════════════════════════════════════════════════════════════════════ */
let _labelsOn = true, _orbitsOn = true;

function toggleLabels() {
    _labelsOn = !_labelsOn;
    labelsVisible = _labelsOn;
    if (!_labelsOn) {
        Object.values(labelEls).forEach(el => el.style.display = 'none');
    }
}

function toggleOrbits() {
    _orbitsOn = !_orbitsOn;
    orbitLines.forEach(l => l.visible = _orbitsOn);
}

function togglePauseInternal() {
    paused = !paused;
    // Sync the HUD pause button icon+label
    if (_pauseBtn) {
        const icon = _pauseBtn.querySelector('#pause-icon');
        const label = _pauseBtn.querySelector('#pause-label');
        if (icon && label) {
            label.textContent = paused ? 'Resume' : 'Pause';
            icon.innerHTML = paused
                ? '<polygon points="5 3 19 12 5 21 5 3"/>'
                : '<rect x="6" y="4" width="4" height="16"/><rect x="14" y="4" width="4" height="16"/>';
        }
        _pauseBtn.classList.toggle('active', paused);
    }
}

/* ═══════════════════════════════════════════════════════════════════════════
   GLOBAL API (called from index.html)
═══════════════════════════════════════════════════════════════════════════ */
window.solarControls = {
    fasterOrbit: () => { simSpeed = Math.min(simSpeed * 1.5, 800); },
    slowerOrbit: () => { simSpeed = Math.max(simSpeed / 1.5, 0.005); },
    togglePause: togglePauseInternal,
    getSpeed: () => simSpeed,
    resetCamera: () => {
        clearFocus();
        camera.position.set(0, 80, 200);
        controls.target.set(0, 0, 0);
    },
    toggleLabels,
    toggleOrbits,
    nextPlanet: nextPlanet,
};

/* ─── Boot ─────────────────────────────────────────────────────────────── */
init();

// Next planet navigation, swipe/touch logic
let planetIndex = 0;
function nextPlanet() {
    planetIndex = (planetIndex + 1) % planetMeshes.length;
    focusPlanetByIndex(planetIndex);
}

function focusPlanetByIndex(idx) {
    const { mesh } = planetMeshes[idx];
    focusMesh = mesh;
    const ud = mesh.userData;
    const wp = mesh.getWorldPosition(new THREE.Vector3());
    // Match onClick zoom logic
    const r = ud.data.radius * PLANET_SCALE * SCENE_SCALE * 10;
    const dir = camera.position.clone().sub(wp).normalize();
    // Smooth transition
    const startPos = camera.position.clone();
    const endPos = wp.clone().addScaledVector(dir, r);
    let t = 0;
    function animateCamera() {
        t += 0.08;
        camera.position.lerpVectors(startPos, endPos, Math.min(t, 1));
        controls.target.lerp(wp, Math.min(t, 1));
        if (t < 1) {
            requestAnimationFrame(animateCamera);
        } else {
            camera.position.copy(endPos);
            controls.target.copy(wp);
        }
    }
    animateCamera();
    showPanel(ud.data, 'planet', ud.data.color);
}

// Touch and swipe navigation
let touchStartX = null;
renderer.domElement.addEventListener('touchstart', function(e) {
    if (e.touches.length === 1) {
        touchStartX = e.touches[0].clientX;
    }
});
renderer.domElement.addEventListener('touchend', function(e) {
    if (touchStartX !== null && e.changedTouches.length === 1) {
        const dx = e.changedTouches[0].clientX - touchStartX;
        if (Math.abs(dx) > 60) {
            if (dx < 0) {
                nextPlanet();
            } else {
                planetIndex = (planetIndex - 1 + planetMeshes.length) % planetMeshes.length;
                focusPlanetByIndex(planetIndex);
            }
        }
        touchStartX = null;
    }
});

// Button event
document.addEventListener('DOMContentLoaded', function () {
    const btnNext = document.getElementById('btn-next-planet');
    if (btnNext) {
        btnNext.addEventListener('click', nextPlanet);
    }
});
