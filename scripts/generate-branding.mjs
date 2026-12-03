import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

const projectRoot = process.cwd();

const SRC_LOGO =
  process.env.PD_LOGO_SRC ||
  path.join(projectRoot, 'public', 'branding', 'original', 'pd-logo-original.png');
const SRC_SIG =
  process.env.PD_SIG_SRC ||
  path.join(projectRoot, 'public', 'branding', 'original', 'pd-signature-original.png');

const brandingDir = path.join(projectRoot, 'public', 'branding');
const origDir = path.join(brandingDir, 'original');
const ogDir = path.join(projectRoot, 'public', 'og');
fs.mkdirSync(origDir, { recursive: true });
fs.mkdirSync(ogDir, { recursive: true });

if (!fs.existsSync(SRC_LOGO) || !fs.existsSync(SRC_SIG)) {
  console.error('Original branding files missing in public/branding/original/.');
  process.exit(1);
}

/**
 * Recolor a monochrome PNG (either transparent-background or dark-ink-on-light-background)
 * to a target RGB color while preserving exact proportions and smooth anti-aliasing.
 */
async function recolorAndTrim(inputPath, rgb, outPath, padding = 12) {
  const { data, info } = await sharp(inputPath)
    .ensureAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });

  // Sample top-left corner to detect opaque background vs transparent background
  const cornerAlpha = data[3];
  const cornerLum = 0.299 * data[0] + 0.587 * data[1] + 0.114 * data[2];
  const hasOpaqueLightBg = cornerAlpha > 240 && cornerLum > 200;

  const out = Buffer.alloc(data.length);
  for (let i = 0; i < data.length; i += 4) {
    let a = data[i + 3];
    if (hasOpaqueLightBg) {
      const lum = 0.299 * data[i] + 0.587 * data[i + 1] + 0.114 * data[i + 2];
      // Map white (255) -> 0 alpha, dark ink (<= 180) -> high alpha smoothly
      const rawAlpha = Math.max(0, Math.min(255, Math.round(((245 - lum) / 200) * 255)));
      a = Math.round((rawAlpha * a) / 255);
    }
    out[i] = rgb.r;
    out[i + 1] = rgb.g;
    out[i + 2] = rgb.b;
    out[i + 3] = a;
  }

  const trimmed = await sharp(out, {
    raw: { width: info.width, height: info.height, channels: 4 },
  })
    .trim()
    .png()
    .toBuffer({ resolveWithObject: true });

  await sharp({
    create: {
      width: trimmed.info.width + padding * 2,
      height: trimmed.info.height + padding * 2,
      channels: 4,
      background: { r: 0, g: 0, b: 0, alpha: 0 },
    },
  })
    .composite([{ input: trimmed.data, top: padding, left: padding }])
    .png()
    .toFile(outPath);

  console.log(`[branding] Generated ${path.relative(projectRoot, outPath)} (${trimmed.info.width + padding * 2}x${trimmed.info.height + padding * 2})`);
}

async function generateFaviconSuite() {
  const lightLogoPath = path.join(brandingDir, 'pd-logo-light.png');
  const trimmedMeta = await sharp(lightLogoPath).metadata();
  const logoW = trimmedMeta.width || 512;
  const logoH = trimmedMeta.height || 512;

  async function renderIcon(size, outPath, rounded = true) {
    const radius = rounded ? Math.round(size * 0.22) : 0;
    const borderW = Math.max(1, Math.round(size * 0.025));
    const bgSvg = Buffer.from(`
      <svg width="${size}" height="${size}" viewBox="0 0 ${size} ${size}" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#081320"/>
            <stop offset="100%" stop-color="#14243B"/>
          </linearGradient>
          <linearGradient id="ring" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#29C7B8" stop-opacity="0.7"/>
            <stop offset="100%" stop-color="#D4B574" stop-opacity="0.7"/>
          </linearGradient>
        </defs>
        <rect x="0" y="0" width="${size}" height="${size}" rx="${radius}" fill="url(#bg)"/>
        <rect x="${borderW / 2}" y="${borderW / 2}" width="${size - borderW}" height="${size - borderW}" rx="${Math.max(0, radius - 1)}" fill="none" stroke="url(#ring)" stroke-width="${borderW}"/>
      </svg>
    `);

    const targetBox = Math.round(size * 0.68);
    const scale = Math.min(targetBox / logoW, targetBox / logoH);
    const resizedW = Math.max(1, Math.round(logoW * scale));
    const resizedH = Math.max(1, Math.round(logoH * scale));
    const resizedLogo = await sharp(lightLogoPath)
      .resize(resizedW, resizedH, { fit: 'inside' })
      .png()
      .toBuffer();

    await sharp(bgSvg)
      .composite([
        {
          input: resizedLogo,
          left: Math.round((size - resizedW) / 2),
          top: Math.round((size - resizedH) / 2),
        },
      ])
      .png()
      .toFile(outPath);
  }

  const fav16 = path.join(projectRoot, 'public', 'favicon-16x16.png');
  const fav32 = path.join(projectRoot, 'public', 'favicon-32x32.png');
  await renderIcon(16, fav16, true);
  await renderIcon(32, fav32, true);
  await renderIcon(180, path.join(projectRoot, 'public', 'apple-touch-icon.png'), true);
  await renderIcon(192, path.join(projectRoot, 'public', 'icon-192.png'), true);
  await renderIcon(512, path.join(projectRoot, 'public', 'icon-512.png'), true);

  // Build valid multi-image ICO from 16x16 and 32x32 PNGs
  const png16 = fs.readFileSync(fav16);
  const png32 = fs.readFileSync(fav32);
  const icoHeader = Buffer.alloc(6);
  icoHeader.writeUInt16LE(0, 0); // reserved
  icoHeader.writeUInt16LE(1, 2); // type = 1 (icon)
  icoHeader.writeUInt16LE(2, 4); // count = 2

  const dir1 = Buffer.alloc(16);
  dir1.writeUInt8(16, 0);
  dir1.writeUInt8(16, 1);
  dir1.writeUInt8(0, 2);
  dir1.writeUInt8(0, 3);
  dir1.writeUInt16LE(1, 4);
  dir1.writeUInt16LE(32, 6);
  dir1.writeUInt32LE(png16.length, 8);
  dir1.writeUInt32LE(6 + 32, 12);

  const dir2 = Buffer.alloc(16);
  dir2.writeUInt8(32, 0);
  dir2.writeUInt8(32, 1);
  dir2.writeUInt8(0, 2);
  dir2.writeUInt8(0, 3);
  dir2.writeUInt16LE(1, 4);
  dir2.writeUInt16LE(32, 6);
  dir2.writeUInt32LE(png32.length, 8);
  dir2.writeUInt32LE(6 + 32 + png16.length, 12);

  const icoBuffer = Buffer.concat([icoHeader, dir1, dir2, png16, png32]);
  fs.writeFileSync(path.join(projectRoot, 'public', 'favicon.ico'), icoBuffer);
  console.log('[branding] Generated favicon suite (favicon.ico, 16, 32, 180, 192, 512)');
}

async function generateOgImage() {
  const lightLogo = await sharp(path.join(brandingDir, 'pd-logo-light.png'))
    .resize(132, 132, { fit: 'inside' })
    .png()
    .toBuffer();
  const lightSig = await sharp(path.join(brandingDir, 'pd-signature-light.png'))
    .resize(300, 96, { fit: 'inside' })
    .png()
    .toBuffer();

  const svg = Buffer.from(`
    <svg width="1200" height="630" viewBox="0 0 1200 630" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="ogBg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#081320"/>
          <stop offset="55%" stop-color="#0E1D31"/>
          <stop offset="100%" stop-color="#14243B"/>
        </linearGradient>
        <radialGradient id="tealGlow" cx="0.82" cy="0.22" r="0.45">
          <stop offset="0%" stop-color="#29C7B8" stop-opacity="0.22"/>
          <stop offset="100%" stop-color="#29C7B8" stop-opacity="0"/>
        </radialGradient>
        <radialGradient id="goldGlow" cx="0.18" cy="0.85" r="0.4">
          <stop offset="0%" stop-color="#D4B574" stop-opacity="0.16"/>
          <stop offset="100%" stop-color="#D4B574" stop-opacity="0"/>
        </radialGradient>
      </defs>
      <rect width="1200" height="630" fill="url(#ogBg)"/>
      <rect width="1200" height="630" fill="url(#tealGlow)"/>
      <rect width="1200" height="630" fill="url(#goldGlow)"/>
      <rect x="44" y="44" width="1112" height="542" rx="28" fill="none" stroke="#29C7B8" stroke-opacity="0.24" stroke-width="1.5"/>
      <line x1="96" y1="220" x2="1104" y2="220" stroke="#94A3B8" stroke-opacity="0.18" stroke-width="1"/>
      <text x="260" y="138" font-family="Segoe UI, Arial, sans-serif" font-size="22" font-weight="600" letter-spacing="4" fill="#29C7B8">PRASANNADASARI.COM</text>
      <text x="260" y="182" font-family="Segoe UI, Arial, sans-serif" font-size="18" fill="#94A3B8" letter-spacing="2">AUTHOR · STRATEGIST · CREATOR · INNOVATOR</text>
      <text x="96" y="328" font-family="Segoe UI, Arial, sans-serif" font-size="56" font-weight="700" fill="#F5F7FA">Prasanna Dasari</text>
      <text x="96" y="390" font-family="Georgia, serif" font-size="30" font-style="italic" fill="#D4B574">Ideas into knowledge. Knowledge into impact.</text>
      <text x="96" y="518" font-family="Segoe UI, Arial, sans-serif" font-size="18" fill="#94A3B8">PD Knowledge Library · PD Publications · PD Innovation Lab</text>
    </svg>
  `);

  await sharp(svg)
    .composite([
      { input: lightLogo, left: 96, top: 82 },
      { input: lightSig, left: 804, top: 455 },
    ])
    .png()
    .toFile(path.join(ogDir, 'og-default.png'));
  console.log('[branding] Generated public/og/og-default.png (1200x630)');
}

await recolorAndTrim(SRC_LOGO, { r: 245, g: 247, b: 250 }, path.join(brandingDir, 'pd-logo-light.png'), 10);
await recolorAndTrim(SRC_LOGO, { r: 8, g: 19, b: 32 }, path.join(brandingDir, 'pd-logo-dark.png'), 10);
await recolorAndTrim(SRC_SIG, { r: 245, g: 247, b: 250 }, path.join(brandingDir, 'pd-signature-light.png'), 10);
await recolorAndTrim(SRC_SIG, { r: 8, g: 19, b: 32 }, path.join(brandingDir, 'pd-signature-dark.png'), 10);

await generateFaviconSuite();
await generateOgImage();
