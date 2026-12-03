import fs from 'fs';
import sharp from 'sharp';

// Build the SVG code representing Mehreen Trainingwali Online School (MTOS) logo
const svgContent = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1024 1024" width="1024" height="1024">
  <defs>
    <!-- Background Radial Gradient (Soft Blush to Warm Pearl) -->
    <radialGradient id="badgeBg" cx="50%" cy="45%" r="55%">
      <stop offset="0%" stop-color="#fff8fa"/>
      <stop offset="60%" stop-color="#fef0f5"/>
      <stop offset="90%" stop-color="#fce4ed"/>
      <stop offset="100%" stop-color="#fad4e2"/>
    </radialGradient>

    <!-- Outer Ring Pink Gradient -->
    <linearGradient id="pinkRing" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#f48fb1"/>
      <stop offset="25%" stop-color="#ec407a"/>
      <stop offset="70%" stop-color="#d81b60"/>
      <stop offset="100%" stop-color="#f06292"/>
    </linearGradient>

    <!-- Midnight Navy Metallic Gradient for M, T, S & Text -->
    <linearGradient id="navyMetallic" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#162955"/>
      <stop offset="45%" stop-color="#0b173b"/>
      <stop offset="100%" stop-color="#050a1d"/>
    </linearGradient>

    <linearGradient id="navyBevel" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#2c4c8f"/>
      <stop offset="35%" stop-color="#142654"/>
      <stop offset="75%" stop-color="#091330"/>
      <stop offset="100%" stop-color="#030714"/>
    </linearGradient>

    <!-- Gold Metallic Gradients -->
    <linearGradient id="goldBright" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#fff3d1"/>
      <stop offset="30%" stop-color="#f3cb65"/>
      <stop offset="70%" stop-color="#cb962c"/>
      <stop offset="100%" stop-color="#f7df8d"/>
    </linearGradient>

    <linearGradient id="goldDark" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#e8bd4b"/>
      <stop offset="100%" stop-color="#9a6e1a"/>
    </linearGradient>

    <!-- Vibrant Pink Gradient for Mortarboard & Silhouette -->
    <linearGradient id="pinkGrad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#ff7ea8"/>
      <stop offset="40%" stop-color="#f06292"/>
      <stop offset="80%" stop-color="#e91e63"/>
      <stop offset="100%" stop-color="#c2185b"/>
    </linearGradient>

    <linearGradient id="pinkSoftGrad" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="#f8bbd0"/>
      <stop offset="50%" stop-color="#f06292"/>
      <stop offset="100%" stop-color="#ec407a"/>
    </linearGradient>

    <!-- Drop Shadows -->
    <filter id="badgeShadow" x="-10%" y="-10%" width="120%" height="120%">
      <feDropShadow dx="0" dy="16" stdDeviation="22" flood-color="#5c1d33" flood-opacity="0.18"/>
    </filter>

    <filter id="letterShadow" x="-20%" y="-20%" width="140%" height="140%">
      <feDropShadow dx="3" dy="6" stdDeviation="4" flood-color="#000000" flood-opacity="0.25"/>
    </filter>

    <filter id="goldGlow" x="-20%" y="-20%" width="140%" height="140%">
      <feDropShadow dx="1" dy="3" stdDeviation="3" flood-color="#80550c" flood-opacity="0.3"/>
    </filter>
  </defs>

  <!-- 
       1. MAIN EMBLEM CIRCLE & BORDER
       -->
  <!-- Outer Badge Drop Shadow & Rim -->
  <circle cx="512" cy="512" r="490" fill="url(#pinkRing)" filter="url(#badgeShadow)" />
  <circle cx="512" cy="512" r="474" fill="#ffffff" opacity="0.6"/>
  <circle cx="512" cy="512" r="470" fill="url(#badgeBg)" />

  <!-- Subtle Inner Ring Accent -->
  <circle cx="512" cy="512" r="462" fill="none" stroke="#f8bbd0" stroke-width="2" opacity="0.65"/>
  <circle cx="512" cy="512" r="454" fill="none" stroke="#f48fb1" stroke-width="1" opacity="0.35"/>

  <!-- 
       2. TOP GRADUATION CAP (MORTARBOARD) & TASSEL
       -->
  <g id="graduationCap" transform="translate(540, 205)">
    <!-- Skullcap Base -->
    <path d="M -85 10 C -85 55, 85 55, 85 10 Z" fill="#ad1457" filter="url(#letterShadow)"/>
    <path d="M -80 12 C -80 48, 80 48, 80 12 Z" fill="#d81b60"/>
    <path d="M -82 12 C -40 28, 40 28, 82 12" fill="none" stroke="url(#goldBright)" stroke-width="3"/>

    <!-- Diamond Mortarboard Top with Beveled Facets -->
    <!-- Lower shadow facet -->
    <polygon points="0,-95 -185,-20 0,65 185,-15" fill="#c2185b" filter="url(#letterShadow)"/>
    <!-- Main Top Polygon -->
    <polygon points="0,-100 -185,-25 0,55 185,-20" fill="url(#pinkGrad)"/>

    <!-- Mortarboard Edging in Gold -->
    <polyline points="-185,-25 0,55 185,-20" fill="none" stroke="url(#goldBright)" stroke-width="3" stroke-linecap="round"/>
    <polyline points="-185,-25 0,-100 185,-20" fill="none" stroke="#fce4ec" stroke-width="1.5" opacity="0.7"/>

    <!-- Center Button -->
    <ellipse cx="0" cy="-25" rx="14" ry="9" fill="url(#goldDark)"/>
    <ellipse cx="0" cy="-27" rx="11" ry="7" fill="url(#goldBright)"/>

    <!-- Golden Tassel String hanging to the right -->
    <path d="M 0 -26 Q 90 -24, 165 0 Q 185 8, 185 45 L 185 95" 
          fill="none" stroke="url(#goldDark)" stroke-width="4.5" stroke-linecap="round"/>
    <path d="M 0 -27 Q 90 -25, 165 -1 Q 184 7, 184 45 L 184 95" 
          fill="none" stroke="url(#goldBright)" stroke-width="2.5" stroke-linecap="round"/>

    <!-- Golden Tassel Bell / Ring -->
    <rect x="175" y="95" width="20" height="12" rx="4" fill="url(#goldBright)" filter="url(#goldGlow)"/>
    <!-- Tassel Fringe Threads -->
    <path d="M 174 107 C 172 150, 175 165, 172 170 
             M 178 107 C 177 152, 179 167, 178 172 
             M 182 107 C 182 155, 183 170, 182 175 
             M 186 107 C 187 154, 188 170, 188 175 
             M 191 107 C 193 151, 194 167, 194 171 
             M 195 107 C 198 148, 199 163, 199 168" 
          stroke="url(#goldBright)" stroke-width="3" stroke-linecap="round"/>
  </g>

  <!-- 
       3. THREE FLOATING GOLDEN STARS (UPPER RIGHT)
       -->
  <g id="floatingStars">
    <!-- Star 1 (Small, Bottom-left) -->
    <g transform="translate(770, 275) scale(1.1)" filter="url(#goldGlow)">
      <polygon points="0,-16 4.7,-4.9 16.3,-4.9 7,-0.3 10.6,12.3 0,5.6 -10.6,12.3 -7,-0.3 -16.3,-4.9 -4.7,-4.9" fill="url(#goldBright)"/>
      <polygon points="0,-16 4.7,-4.9 0,0 -4.7,-4.9" fill="#fff9e6" opacity="0.6"/>
    </g>

    <!-- Star 2 (Medium, Middle) -->
    <g transform="translate(805, 240) scale(1.35)" filter="url(#goldGlow)">
      <polygon points="0,-16 4.7,-4.9 16.3,-4.9 7,-0.3 10.6,12.3 0,5.6 -10.6,12.3 -7,-0.3 -16.3,-4.9 -4.7,-4.9" fill="url(#goldBright)"/>
      <polygon points="0,-16 4.7,-4.9 0,0 -4.7,-4.9" fill="#fff9e6" opacity="0.6"/>
    </g>

    <!-- Star 3 (Large, Top-right) -->
    <g transform="translate(850, 205) scale(1.75)" filter="url(#goldGlow)">
      <polygon points="0,-16 4.7,-4.9 16.3,-4.9 7,-0.3 10.6,12.3 0,5.6 -10.6,12.3 -7,-0.3 -16.3,-4.9 -4.7,-4.9" fill="url(#goldBright)"/>
      <polygon points="0,-16 4.7,-4.9 0,0 -4.7,-4.9" fill="#ffffff" opacity="0.75"/>
    </g>
  </g>

  <!-- 
       4. ACRONYM MTOS
       -->
  <g id="mtosAcronym" filter="url(#letterShadow)">
    
    <!-- LETTER M (NAVY METALLIC) -->
    <g id="letterM">
      <!-- Left Stem Serifs & Main Pillar -->
      <path d="
        M 102 300 L 155 300 L 155 315 L 140 315 L 140 500 L 158 500 L 158 515 L 95 515 L 95 500 L 115 500 L 115 315 L 102 315 Z
        M 115 300 L 165 300 L 235 480 L 305 300 L 355 300 L 355 315 L 340 315 L 340 500 L 360 500 L 360 515 L 290 515 L 290 500 L 310 500 L 310 338 L 248 515 L 222 515 L 150 338 L 150 500 L 170 500 L 170 515 L 102 515 Z
      " fill="url(#navyMetallic)"/>
      <!-- 3D Bevel Highlights on M -->
      <path d="M 115 300 L 165 300 L 235 480 L 228 480 L 158 315 L 115 315 Z" fill="url(#navyBevel)" opacity="0.85"/>
      <path d="M 235 480 L 305 300 L 315 300 L 248 515 Z" fill="#2d498a" opacity="0.5"/>
    </g>

    <!-- LETTER T (NAVY METALLIC) -->
    <g id="letterT">
      <path d="
        M 288 300 L 452 300 L 452 342 L 434 342 C 434 322, 428 318, 388 318 L 388 500 L 412 500 L 412 515 L 328 515 L 328 500 L 352 500 L 352 318 C 312 318, 306 322, 306 342 L 288 342 Z
      " fill="url(#navyMetallic)"/>
      <!-- Bevel Accent on T -->
      <path d="M 288 300 L 452 300 L 452 308 L 288 308 Z" fill="#2d498a" opacity="0.6"/>
      <path d="M 352 318 L 365 318 L 365 500 L 352 500 Z" fill="#2d498a" opacity="0.7"/>
    </g>

    <!-- LETTER O (WOMAN SILHOUETTE & HAIR) -->
    <!-- The centerpiece of MTOS: Elegant female face profile in soft pink/white surrounded by flowing rose-pink hair locks -->
    <g id="letterO" transform="translate(470, 275)">
      
      <!-- Outer Curving Hair Mass Forming Letter O Frame -->
      <!-- Back hair volume and outer sweeping locks -->
      <path d="
        M 130 18
        C 70 18, 0 85, 0 160
        C 0 220, 45 285, 115 285
        C 145 285, 185 270, 215 240
        C 210 248, 190 268, 160 278
        C 115 288, 48 275, 20 215
        C 5 180, 10 120, 50 65
        C 80 25, 120 18, 155 18
        C 185 18, 215 32, 235 60
        C 220 38, 180 18, 130 18 Z
      " fill="url(#pinkGrad)"/>

      <!-- Front Left Hair Strand Wave -->
      <path d="
        M 75 45
        C 30 90, 25 170, 55 225
        C 75 260, 115 280, 155 275
        C 130 268, 95 245, 80 210
        C 62 165, 68 105, 105 60
        C 118 45, 135 35, 150 30
        C 120 28, 92 35, 75 45 Z
      " fill="url(#pinkSoftGrad)" opacity="0.95"/>

      <!-- Main Central Hair Swoosh & Dimensional Layers -->
      <path d="
        M 125 18
        C 175 18, 220 55, 232 105
        C 242 145, 225 195, 185 240
        C 165 262, 142 278, 115 282
        C 138 272, 160 255, 175 230
        C 200 190, 205 145, 190 105
        C 178 72, 150 42, 115 30
        C 105 26, 92 24, 80 24
        C 95 20, 110 18, 125 18 Z
      " fill="url(#pinkGrad)"/>

      <!-- Inner Silhouette of Face & Neck (Blush / Negative Space Facing Right) -->
      <!-- Profile contour: forehead, refined nose, lips, chin, throat -->
      <path d="
        M 172 65
        C 182 82, 192 100, 190 115
        C 188 122, 194 125, 198 127
        C 203 130, 201 135, 195 137
        C 190 139, 188 143, 194 147
        C 198 150, 195 156, 190 157
        C 185 158, 185 164, 192 168
        C 196 172, 193 178, 186 182
        C 178 187, 172 195, 170 205
        C 168 215, 172 230, 178 245
        C 152 235, 142 215, 145 195
        C 148 178, 158 165, 162 148
        C 166 130, 155 110, 152 95
        C 150 82, 158 72, 172 65 Z
      " fill="#fff5f8" filter="url(#badgeShadow)"/>

      <!-- Subtle Soft Face Contour Shading -->
      <path d="
        M 172 65
        C 182 82, 192 100, 190 115
        C 188 122, 194 125, 198 127
        C 203 130, 201 135, 195 137
        C 190 139, 188 143, 194 147
        C 198 150, 195 156, 190 157
        C 185 158, 185 164, 192 168
        C 196 172, 193 178, 186 182
        C 178 187, 172 195, 170 205
        C 168 215, 172 230, 178 245
        C 165 240, 158 225, 158 210
        C 158 190, 175 180, 175 168
        C 175 155, 168 145, 168 135
        C 168 115, 178 100, 170 80 Z
      " fill="#fde8ef" opacity="0.8"/>

      <!-- Hair lock sweeping down the front of face -->
      <path d="
        M 148 24
        C 172 45, 185 75, 175 115
        C 168 145, 148 172, 138 205
        C 132 225, 135 245, 145 262
        C 125 245, 120 220, 125 198
        C 132 168, 152 142, 158 115
        C 162 88, 152 62, 135 42
        C 130 35, 138 28, 148 24 Z
      " fill="url(#pinkGrad)"/>

      <!-- Delicate Highlights on Hair Ribbons -->
      <path d="M 50 100 C 45 150, 65 200, 105 240" fill="none" stroke="#ffffff" stroke-width="2.5" opacity="0.45" stroke-linecap="round"/>
      <path d="M 125 35 C 160 55, 175 90, 170 130" fill="none" stroke="#ffffff" stroke-width="2" opacity="0.5" stroke-linecap="round"/>
      <path d="M 210 242 C 190 262, 165 275, 135 280" fill="none" stroke="#ffffff" stroke-width="2" opacity="0.6" stroke-linecap="round"/>
    </g>

    <!-- LETTER S (NAVY METALLIC) -->
    <g id="letterS">
      <path d="
        M 865 355
        C 865 315, 835 295, 785 295
        C 735 295, 705 320, 705 358
        C 705 390, 725 412, 770 428
        L 802 440
        C 845 455, 868 475, 868 510
        C 868 565, 815 595, 755 595
        C 692 595, 650 562, 645 505
        L 668 505
        C 672 545, 705 575, 755 575
        C 802 575, 842 548, 842 508
        C 842 472, 820 452, 775 435
        L 742 422
        C 702 408, 680 388, 680 355
        C 680 305, 730 275, 785 275
        C 838 275, 878 305, 885 355 Z
      " transform="translate(48, -15)" fill="url(#navyMetallic)"/>

      <!-- Bevel Highlights on S -->
      <path d="
        M 810 260
        C 860 260, 905 290, 912 340
        L 892 340
        C 885 300, 855 280, 810 280 Z
      " fill="#2d498a" opacity="0.6"/>
      <path d="
        M 780 560
        C 828 560, 868 532, 868 492
        L 888 492
        C 888 550, 838 580, 780 580 Z
      " fill="#2d498a" opacity="0.6"/>
    </g>

  </g>

  <!-- 
       5. SPREADING OPEN BOOK (PINK & NAVY WITH GOLD ACCENTS)
       -->
  <g id="openBook" transform="translate(512, 605)">
    <!-- Bottom Dark Spine & Navy Shadow -->
    <path d="
      M 0 35
      C 120 30, 260 5, 305 -18
      L 305 -5
      C 255 18, 120 45, 0 52
      C -120 45, -255 18, -305 -5
      L -305 -18
      C -260 5, -120 30, 0 35 Z
    " fill="#0b173b" filter="url(#letterShadow)"/>

    <!-- Open Book Navy Pages Foundation -->
    <path d="
      M 0 28
      C 110 24, 240 2, 290 -16
      C 230 -2, 110 18, 0 20
      C -110 18, -230 -2, -290 -16
      C -240 2, -110 24, 0 28 Z
    " fill="#142654"/>

    <!-- Middle Rose Pink Page Wings -->
    <path d="
      M 0 20
      C 100 15, 220 -8, 270 -26
      C 210 -10, 100 8, 0 10
      C -100 8, -210 -10, -270 -26
      C -220 -8, -100 15, 0 20 Z
    " fill="#d81b60"/>

    <!-- Top Spreading Curved Pages (Vibrant Pink with White Ribbons) -->
    <path d="
      M 0 10
      C 95 6, 205 -18, 255 -36
      C 195 -20, 95 -2, 0 0
      C -95 -2, -195 -20, -255 -36
      C -205 -18, -95 6, 0 10 Z
    " fill="url(#pinkGrad)"/>

    <path d="
      M 0 0
      C 85 -5, 185 -30, 235 -46
      C 175 -32, 85 -14, 0 -12
      C -85 -14, -175 -32, -235 -46
      C -185 -30, -85 -5, 0 0 Z
    " fill="url(#pinkSoftGrad)"/>

    <!-- Delicate Curved Gold Divider Lines between Book Wings -->
    <path d="M 0 35 C 130 28, 280 2, 335 -24" fill="none" stroke="url(#goldBright)" stroke-width="3" stroke-linecap="round"/>
    <path d="M 0 35 C -130 28, -280 2, -335 -24" fill="none" stroke="url(#goldBright)" stroke-width="3" stroke-linecap="round"/>

    <!-- Center Spine Ridge -->
    <path d="M 0 -12 L 0 48" stroke="url(#goldBright)" stroke-width="4" stroke-linecap="round"/>
  </g>

  <!-- 
       6. SCHOOL NAME & TYPOGRAPHY
       -->
  <!-- MEHREEN TRAININGWALI (Crisp Bold Midnight Navy Roman Serif) -->
  <text x="512" y="700" 
        font-family="'Cinzel', 'Playfair Display', 'Times New Roman', serif" 
        font-size="54" 
        font-weight="800" 
        letter-spacing="5" 
        fill="url(#navyMetallic)" 
        text-anchor="middle"
        filter="url(#letterShadow)">MEHREEN TRAININGWALI</text>

  <!-- ONLINE SCHOOL (Rose Pink Tracked Caps) -->
  <g transform="translate(512, 756)">
    <!-- Left Pink Dash -->
    <line x1="-280" y1="-10" x2="-215" y2="-10" stroke="#e91e63" stroke-width="3.5" stroke-linecap="round"/>
    
    <!-- Text -->
    <text x="0" y="0" 
          font-family="'Plus Jakarta Sans', 'Montserrat', sans-serif" 
          font-size="34" 
          font-weight="700" 
          letter-spacing="12" 
          fill="#d81b60" 
          text-anchor="middle">ONLINE SCHOOL</text>

    <!-- Right Pink Dash -->
    <line x1="215" y1="-10" x2="280" y2="-10" stroke="#e91e63" stroke-width="3.5" stroke-linecap="round"/>
  </g>

  <!-- 
       7. GOLDEN FLOURISH DIVIDER
       -->
  <g id="goldFlourish" transform="translate(512, 794)">
    <!-- Left Tapered Gold Line -->
    <path d="M -300 0 L -30 0" stroke="url(#goldBright)" stroke-width="2.5" stroke-linecap="round"/>
    <circle cx="-300" cy="0" r="3" fill="url(#goldDark)"/>

    <!-- Center Diamond Star -->
    <g transform="scale(1.2)" filter="url(#goldGlow)">
      <polygon points="0,-12 4,-3 14,0 4,3 0,12 -4,3 -14,0 -4,-3" fill="url(#goldBright)"/>
      <circle cx="0" cy="0" r="2" fill="#ffffff"/>
    </g>

    <!-- Right Tapered Gold Line -->
    <path d="M 30 0 L 300 0" stroke="url(#goldBright)" stroke-width="2.5" stroke-linecap="round"/>
    <circle cx="300" cy="0" r="3" fill="url(#goldDark)"/>
  </g>

  <!-- 
       8. MOTTO: Inspiring Minds. Building Futures.
       -->
  <g transform="translate(512, 842)">
    <!-- Left Gold Dot -->
    <circle cx="-255" cy="-8" r="4.5" fill="url(#goldDark)"/>
    <circle cx="-255" cy="-8" r="2.5" fill="url(#goldBright)"/>

    <!-- Motto Text in Italic Serif -->
    <text x="0" y="0" 
          font-family="'Playfair Display', 'Georgia', serif" 
          font-style="italic" 
          font-size="28" 
          font-weight="700" 
          letter-spacing="1.5" 
          fill="#0c1940" 
          text-anchor="middle">Inspiring Minds. Building Futures.</text>

    <!-- Right Gold Dot -->
    <circle cx="255" cy="-8" r="4.5" fill="url(#goldDark)"/>
    <circle cx="255" cy="-8" r="2.5" fill="url(#goldBright)"/>
  </g>

</svg>`;

async function run() {
  console.log('Writing SVG files...');
  fs.writeFileSync('assets/mtos-logo.svg', svgContent);
  fs.writeFileSync('public/assets/mtos-logo.svg', svgContent);
  fs.writeFileSync('mtos-logo.svg', svgContent);
  if (fs.existsSync('dist/assets')) {
    fs.writeFileSync('dist/assets/mtos-logo.svg', svgContent);
  }

  console.log('Rendering high-res 1024x1024 PNG with sharp...');
  const pngBuffer = await sharp(Buffer.from(svgContent))
    .resize(1024, 1024)
    .png({ quality: 100 })
    .toBuffer();

  fs.writeFileSync('assets/mtos-logo.png', pngBuffer);
  fs.writeFileSync('public/assets/mtos-logo.png', pngBuffer);
  fs.writeFileSync('mtos-logo.png', pngBuffer);
  if (fs.existsSync('dist/assets')) {
    fs.writeFileSync('dist/assets/mtos-logo.png', pngBuffer);
  }

  console.log('All MTOS logo files generated successfully!');
}

run().catch(console.error);
