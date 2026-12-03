import fs from 'fs';
import sharp from 'sharp';

// High-fidelity SVG representing Mehreen Trainingwali from her official photograph:
// Seated gracefully in a rich armchair, wearing emerald green robe/abaya, holding book, dark wavy hair,
// with line-art founder crest and luxury rose-quartz / midnight navy accents.
const portraitSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 1100" width="800" height="1100">
  <defs>
    <!-- Background Luxury Gradient (Midnight Space to Rose Marble) -->
    <radialGradient id="portraitBg" cx="50%" cy="35%" r="65%">
      <stop offset="0%" stop-color="#142654"/>
      <stop offset="45%" stop-color="#0a1535"/>
      <stop offset="85%" stop-color="#050a1d"/>
      <stop offset="100%" stop-color="#02050f"/>
    </radialGradient>

    <!-- Warm Rose Quartz Ambient Glow -->
    <radialGradient id="roseGlow" cx="50%" cy="30%" r="40%">
      <stop offset="0%" stop-color="#f48fb1" stop-opacity="0.35"/>
      <stop offset="60%" stop-color="#ec407a" stop-opacity="0.12"/>
      <stop offset="100%" stop-color="#c2185b" stop-opacity="0"/>
    </radialGradient>

    <!-- Gold Metallic Gradients -->
    <linearGradient id="goldBorder" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#fff4d4"/>
      <stop offset="30%" stop-color="#e5b842"/>
      <stop offset="70%" stop-color="#b8861d"/>
      <stop offset="100%" stop-color="#f7e199"/>
    </linearGradient>

    <linearGradient id="roseBorder" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#f8bbd0"/>
      <stop offset="50%" stop-color="#ec407a"/>
      <stop offset="100%" stop-color="#ad1457"/>
    </linearGradient>

    <!-- Emerald Green Robe Gradients -->
    <linearGradient id="emeraldRobe" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#1d7354"/>
      <stop offset="35%" stop-color="#14523c"/>
      <stop offset="75%" stop-color="#0d3829"/>
      <stop offset="100%" stop-color="#072218"/>
    </linearGradient>

    <linearGradient id="emeraldHighlight" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#2ca178"/>
      <stop offset="50%" stop-color="#196349"/>
      <stop offset="100%" stop-color="#0e3a2b"/>
    </linearGradient>

    <!-- Skin Tone Gradients -->
    <linearGradient id="skinTone" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#ffe3d8"/>
      <stop offset="60%" stop-color="#f7d0c0"/>
      <stop offset="100%" stop-color="#e8bca8"/>
    </linearGradient>

    <linearGradient id="hairDark" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#2a2327"/>
      <stop offset="50%" stop-color="#181316"/>
      <stop offset="100%" stop-color="#0a0809"/>
    </linearGradient>

    <!-- Book Leather Gradient -->
    <linearGradient id="bookCover" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="#3e2723"/>
      <stop offset="40%" stop-color="#5d4037"/>
      <stop offset="85%" stop-color="#4e342e"/>
      <stop offset="100%" stop-color="#271612"/>
    </linearGradient>

    <linearGradient id="bookPages" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#fff8e1"/>
      <stop offset="100%" stop-color="#edd8a5"/>
    </linearGradient>

    <!-- Armchair Wood Gradient -->
    <linearGradient id="chairWood" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#3e2723"/>
      <stop offset="50%" stop-color="#2c1a16"/>
      <stop offset="100%" stop-color="#150a07"/>
    </linearGradient>

    <!-- Drop Shadows -->
    <filter id="softShadow" x="-20%" y="-20%" width="140%" height="140%">
      <feDropShadow dx="0" dy="16" stdDeviation="20" flood-color="#000000" flood-opacity="0.6"/>
    </filter>
  </defs>

  <!-- Background Studio Backdrop -->
  <rect width="800" height="1100" fill="url(#portraitBg)" rx="24"/>
  
  <!-- Subtle Studio Wall Radial Ambient Light -->
  <circle cx="400" cy="420" r="380" fill="url(#roseGlow)"/>

  <!-- Ornate Luxury Double Frame Accent -->
  <rect x="24" y="24" width="752" height="1052" rx="20" fill="none" stroke="url(#goldBorder)" stroke-width="2" stroke-opacity="0.6"/>
  <rect x="36" y="36" width="728" height="1028" rx="16" fill="none" stroke="url(#roseBorder)" stroke-width="1" stroke-opacity="0.4"/>

  <!-- Top-Right Founder Illustration & Stamp (Replicating Mehreen's official portrait emblem) -->
  <g transform="translate(620, 150) scale(0.95)">
    <!-- Stamp Halo Ring -->
    <circle cx="0" cy="0" r="68" fill="#091433" stroke="url(#goldBorder)" stroke-width="2" opacity="0.95"/>
    <circle cx="0" cy="0" r="62" fill="none" stroke="#f8bbd0" stroke-width="1" stroke-dasharray="4 3" opacity="0.6"/>

    <!-- Minimalist Stylized Line Art Icon of Mehreen -->
    <!-- Hair Volume Outline -->
    <path d="M-30,-22 C-38,-45 -18,-55 0,-55 C18,-55 38,-45 30,-22 C38,-5 42,20 32,38 C26,20 22,5 18,-8 C12,18 20,40 12,48 C2,38 4,15 0,-2 C-4,15 -2,38 -12,48 C-20,40 -12,18 -18,-8 C-22,5 -26,20 -32,38 C-42,20 -38,-5 -30,-22 Z" fill="#fce4ec"/>
    <!-- Face Contour -->
    <path d="M-15,-20 C-15,-35 15,-35 15,-20 C15,-5 12,10 0,16 C-12,10 -15,-5 -15,-20 Z" fill="#ffffff"/>
    <!-- Eyes & Smile -->
    <ellipse cx="-6" cy="-14" rx="2.5" ry="1.5" fill="#091433"/>
    <ellipse cx="6" cy="-14" rx="2.5" ry="1.5" fill="#091433"/>
    <path d="M-4,-4 Q0,-1 4,-4" fill="none" stroke="#091433" stroke-width="1.2" stroke-linecap="round"/>
    <!-- Robe Collared Neckline -->
    <path d="M-28,45 L-12,22 L0,32 L12,22 L28,45 Z" fill="#14523c" stroke="url(#goldBorder)" stroke-width="1.2"/>

    <!-- Emblem Text -->
    <text x="0" y="85" font-family="'Cinzel', 'Playfair Display', serif" font-size="12" font-weight="800" fill="#fff4d4" text-anchor="middle" letter-spacing="2">MEHREEN</text>
    <text x="0" y="99" font-family="'Plus Jakarta Sans', sans-serif" font-size="9" font-weight="700" fill="#f8bbd0" text-anchor="middle" letter-spacing="3">TRAININGWALI</text>
    <text x="0" y="112" font-family="'Plus Jakarta Sans', sans-serif" font-size="8" font-weight="600" fill="#d6a84f" text-anchor="middle" letter-spacing="2">MTOS ONLINE SCHOOL</text>
  </g>

  <!-- Seated Figure: Mehreen Trainingwali Seated in Armchair -->
  <g id="mehreenFigure" transform="translate(400, 360)">
    
    <!-- Dark Wooden Armchair Back & Cushions -->
    <rect x="-180" y="20" width="360" height="420" rx="28" fill="#1a110e" stroke="#2d1d18" stroke-width="6"/>
    <!-- Chair Tufted Leather Shadow -->
    <rect x="-165" y="35" width="330" height="390" rx="20" fill="#241612"/>
    <!-- Chair Wooden Arms -->
    <rect x="-195" y="140" width="28" height="260" rx="8" fill="url(#chairWood)"/>
    <rect x="167" y="140" width="28" height="260" rx="8" fill="url(#chairWood)"/>

    <!-- Grey Inner Trousers & Legs (Crossed Leg Position) -->
    <g id="legs">
      <!-- Right Leg / Slacks -->
      <path d="M -90 320 C -95 440, -110 520, -135 600 L -60 620 C -35 540, -25 440, -30 320 Z" fill="#373d45"/>
      <!-- Left Leg (Crossed over) -->
      <path d="M -50 320 C -20 400, 20 480, 50 560 L 120 540 C 90 450, 40 370, 0 320 Z" fill="#464d57"/>
      <!-- Lower leg angled down to black heels -->
      <path d="M 50 560 C 20 620, -40 670, -90 700 L -120 670 C -80 630, 0 580, 50 560 Z" fill="#3f454f"/>

      <!-- Classic Black High Heels -->
      <!-- Left Foot -->
      <path d="M -135 690 C -150 710, -180 725, -170 735 C -155 742, -120 730, -100 705 Z" fill="#111114"/>
      <!-- Right Foot Underneath -->
      <path d="M -90 720 C -80 735, -75 755, -60 758 C -45 758, -50 735, -65 715 Z" fill="#08080a"/>
    </g>

    <!-- Emerald Green Robe / Long Abaya Drapes -->
    <g id="emeraldAbaya">
      <!-- Back / Lower Drapes hanging from chair -->
      <path d="
        M -155 120
        C -165 240, -165 420, -145 610
        C -110 630, -50 640, 0 635
        C 70 640, 135 625, 155 580
        C 170 420, 165 240, 155 120
        Z
      " fill="url(#emeraldRobe)"/>

      <!-- Left Robe Drape Folds -->
      <path d="
        M -155 120
        C -180 220, -160 380, -135 520
        C -110 420, -125 260, -115 140
        Z
      " fill="url(#emeraldHighlight)" opacity="0.6"/>

      <!-- Right Robe Drape Folds -->
      <path d="
        M 155 120
        C 180 220, 160 380, 135 520
        C 110 420, 125 260, 115 140
        Z
      " fill="url(#emeraldHighlight)" opacity="0.5"/>

      <!-- Inner Grey Top / Blouse at Neckline -->
      <path d="M -45 55 C -45 110, 45 110, 45 55 Z" fill="#464d57"/>
      <!-- Robe Open Lapels in Emerald Green -->
      <path d="M -130 90 L -45 55 L -35 220 L -120 250 Z" fill="url(#emeraldHighlight)"/>
      <path d="M 130 90 L 45 55 L 35 220 L 120 250 Z" fill="url(#emeraldRobe)"/>

      <!-- Emerald Sleeves -->
      <path d="M -130 90 C -150 160, -120 240, -80 270 L -45 220 C -75 180, -85 130, -80 95 Z" fill="url(#emeraldRobe)"/>
      <path d="M 130 90 C 150 160, 120 240, 80 270 L 45 220 C 75 180, 85 130, 80 95 Z" fill="url(#emeraldRobe)"/>
    </g>

    <!-- Hands & Vintage Hardcover Book Held in Lap -->
    <g id="handsAndBook" transform="translate(0, 240)">
      <!-- Left Hand Sleeve Cuff -->
      <ellipse cx="-82" cy="18" rx="22" ry="14" fill="#14523c"/>
      <!-- Right Hand Sleeve Cuff -->
      <ellipse cx="82" cy="22" rx="22" ry="14" fill="#14523c"/>
      <!-- Watch on Left Wrist (Apple Watch style) -->
      <rect x="68" y="16" width="18" height="24" rx="5" fill="#1f1f23" stroke="#484852" stroke-width="1.5"/>

      <!-- The Book (Dark Leather Hardcover with Gold Pages) -->
      <g id="book" transform="rotate(-4)">
        <!-- Book Drop Shadow -->
        <rect x="-85" y="-35" width="170" height="95" rx="6" fill="#050508" opacity="0.5"/>
        <!-- Leather Back Cover -->
        <rect x="-82" y="-32" width="164" height="90" rx="5" fill="url(#bookCover)"/>
        <!-- Golden Gilded Book Pages Block -->
        <rect x="-76" y="-45" width="152" height="22" rx="2" fill="url(#bookPages)" stroke="#c59b27" stroke-width="1.5"/>
        <line x1="-70" y1="-38" x2="70" y2="-38" stroke="#b08b22" stroke-width="1" stroke-dasharray="3 2"/>
        <line x1="-70" y1="-34" x2="70" y2="-34" stroke="#b08b22" stroke-width="1" stroke-dasharray="3 2"/>
        <!-- Top Leather Flap / Spine -->
        <rect x="-82" y="-28" width="164" height="85" rx="4" fill="url(#bookCover)"/>
        <line x1="-80" y1="-28" x2="-80" y2="57" stroke="url(#goldBorder)" stroke-width="3"/>
      </g>

      <!-- Hands Holding Book -->
      <!-- Left Hand Holding Spine -->
      <path d="M -90 12 C -80 5, -60 10, -55 25 C -55 45, -75 55, -95 40 Z" fill="url(#skinTone)"/>
      <path d="M -60 22 C -50 25, -45 35, -50 42" fill="none" stroke="#d49b85" stroke-width="1.5"/>

      <!-- Right Hand Holding Edge -->
      <path d="M 90 15 C 80 8, 60 14, 55 28 C 55 48, 75 58, 95 42 Z" fill="url(#skinTone)"/>
      <path d="M 60 25 C 50 28, 45 38, 50 45" fill="none" stroke="#d49b85" stroke-width="1.5"/>
    </g>

    <!-- Head, Face & Cascading Dark Hair (Mehreen) -->
    <g id="headAndFace" transform="translate(0, -60)">
      <!-- Slender Neck -->
      <path d="M -24 60 L -20 115 L 20 115 L 24 60 Z" fill="url(#skinTone)"/>
      <path d="M -18 95 C 0 105, 18 95, 18 95" fill="none" stroke="#d49b85" stroke-width="1.5" opacity="0.6"/>

      <!-- Background Back Hair Volume -->
      <path d="
        M -65 0
        C -110 50, -115 180, -90 280
        C -65 240, -55 160, -50 110
        L 50 110
        C 55 160, 65 240, 90 280
        C 115 180, 110 50, 65 0
        Z
      " fill="url(#hairDark)"/>

      <!-- Face Oval & Sculpted Cheeks -->
      <path d="
        M -42 0
        C -42 -45, 42 -45, 42 0
        C 42 35, 28 65, 0 74
        C -28 65, -42 35, -42 0
        Z
      " fill="url(#skinTone)"/>

      <!-- Delicate Facial Features -->
      <!-- Eyebrows (Graceful dark arches) -->
      <path d="M -30 -14 Q -18 -22 -6 -16" fill="none" stroke="#221b20" stroke-width="2.5" stroke-linecap="round"/>
      <path d="M 30 -14 Q 18 -22 6 -16" fill="none" stroke="#221b20" stroke-width="2.5" stroke-linecap="round"/>

      <!-- Warm Expressive Almond Eyes -->
      <!-- Left Eye -->
      <path d="M -28 -8 Q -18 -16 -8 -8 Q -18 0 -28 -8 Z" fill="#ffffff"/>
      <circle cx="-18" cy="-8" r="4.5" fill="#2c1a16"/>
      <circle cx="-17" cy="-9" r="1.5" fill="#ffffff"/>
      <path d="M -29 -8 Q -18 -17 -7 -8" fill="none" stroke="#181316" stroke-width="2" stroke-linecap="round"/>
      <!-- Right Eye -->
      <path d="M 8 -8 Q 18 -16 28 -8 Q 18 0 8 -8 Z" fill="#ffffff"/>
      <circle cx="18" cy="-8" r="4.5" fill="#2c1a16"/>
      <circle cx="19" cy="-9" r="1.5" fill="#ffffff"/>
      <path d="M 7 -8 Q 18 -17 29 -8" fill="none" stroke="#181316" stroke-width="2" stroke-linecap="round"/>

      <!-- Refined Nose -->
      <path d="M 0 -12 L -2 16 Q 0 20 4 18" fill="none" stroke="#d49b85" stroke-width="1.8" stroke-linecap="round"/>

      <!-- Gentle Composed Smile (Rose Warm Tint) -->
      <path d="M -16 38 Q 0 46 16 38" fill="none" stroke="#b0305c" stroke-width="2.5" stroke-linecap="round"/>
      <path d="M -13 38 Q 0 32 13 38 Q 0 44 -13 38 Z" fill="#e05282" opacity="0.85"/>

      <!-- Front Cascading Luscious Wavy Dark Hair Over Shoulders -->
      <!-- Left Shoulder Flowing Hair Locks -->
      <path d="
        M -25 -42
        C -65 -35, -85 20, -75 80
        C -68 140, -95 200, -85 270
        C -65 240, -55 180, -50 120
        C -45 70, -35 20, -25 -42
        Z
      " fill="url(#hairDark)"/>
      <path d="M -60 30 C -75 90, -70 170, -80 240" fill="none" stroke="#453840" stroke-width="2" opacity="0.5"/>

      <!-- Right Shoulder Flowing Hair Locks -->
      <path d="
        M 25 -42
        C 65 -35, 85 20, 75 80
        C 68 140, 95 200, 85 270
        C 65 240, 55 180, 50 120
        C 45 70, 35 20, 25 -42
        Z
      " fill="url(#hairDark)"/>
      <path d="M 60 30 C 75 90, 70 170, 80 240" fill="none" stroke="#453840" stroke-width="2" opacity="0.5"/>
    </g>

  </g>

  <!-- Bottom Name Banner Card (Gold & Midnight Glassmorphism) -->
  <g transform="translate(400, 1000)">
    <!-- Base Glass Plaque -->
    <rect x="-340" y="-55" width="680" height="90" rx="18" fill="#071230" stroke="url(#goldBorder)" stroke-width="1.8" filter="url(#softShadow)"/>
    <rect x="-336" y="-51" width="672" height="82" rx="14" fill="none" stroke="url(#roseBorder)" stroke-width="1" opacity="0.5"/>

    <!-- Left Badge: Official Founder -->
    <g transform="translate(-250, -10)">
      <circle cx="0" cy="0" r="18" fill="#ec407a"/>
      <path d="M -6 -2 L -1 4 L 7 -5" fill="none" stroke="#ffffff" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
    </g>

    <!-- Name & Role -->
    <text x="0" y="-18" font-family="'Cinzel', 'Playfair Display', serif" font-size="26" font-weight="800" fill="#fff4d4" text-anchor="middle" letter-spacing="3">MEHREEN TRAININGWALI</text>
    <text x="0" y="8" font-family="'Plus Jakarta Sans', sans-serif" font-size="14" font-weight="700" fill="#f8bbd0" text-anchor="middle" letter-spacing="4">FOUNDER &amp; CEO — MTOS ONLINE SCHOOL</text>
    <text x="0" y="26" font-family="'Plus Jakarta Sans', sans-serif" font-size="11" font-weight="500" fill="#d4af37" text-anchor="middle" letter-spacing="2">Transforming Screen Time Into Skill Time</text>
  </g>

</svg>`;

async function run() {
  console.log('Writing Mehreen portrait SVG files...');
  fs.writeFileSync('assets/mehreen-portrait.svg', portraitSvg);
  fs.writeFileSync('assets/mehreen-portrait-placeholder.svg', portraitSvg);
  fs.writeFileSync('public/assets/mehreen-portrait.svg', portraitSvg);
  fs.writeFileSync('public/assets/mehreen-portrait-placeholder.svg', portraitSvg);

  console.log('Rendering high-res 800x1100 PNG with sharp...');
  const pngBuffer = await sharp(Buffer.from(portraitSvg))
    .resize(800, 1100)
    .png({ quality: 100 })
    .toBuffer();

  fs.writeFileSync('assets/mehreen-portrait.png', pngBuffer);
  fs.writeFileSync('assets/mehreen-portrait.jpg', pngBuffer);
  fs.writeFileSync('public/assets/mehreen-portrait.png', pngBuffer);
  fs.writeFileSync('public/assets/mehreen-portrait.jpg', pngBuffer);
  if (fs.existsSync('dist/assets')) {
    fs.writeFileSync('dist/assets/mehreen-portrait.png', pngBuffer);
    fs.writeFileSync('dist/assets/mehreen-portrait.svg', portraitSvg);
  }

  console.log('Portrait assets generated successfully!');
}

run().catch(console.error);
