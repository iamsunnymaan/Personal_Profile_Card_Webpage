const profileBtn = document.querySelector('.profile');
const overlay = document.getElementById('overlay');
const closeBtn = document.getElementById('cardClose');
const downloadBtn = document.getElementById('downloadId');
const card = document.querySelector('.card');
const flipBtn = document.getElementById('flipBtn');
const themeToggle = document.getElementById('themeToggle');
const themeCaption = document.getElementById('themeCaption');

// Persist the visitor's theme preference between page loads.
const savedTheme = localStorage.getItem('avefold-theme');
const initialTheme = savedTheme === 'dark' ? 'dark' : 'light';
document.documentElement.dataset.theme = initialTheme;

function updateThemeButton() {
  const dark = document.documentElement.dataset.theme === 'dark';
  themeToggle.querySelector('.theme-thumb').textContent = dark ? '\u263E' : '\u2600';
  themeCaption.textContent = dark ? 'Dark mode' : 'Day mode';
  themeToggle.setAttribute('aria-label', dark ? 'Switch to light mode' : 'Switch to dark mode');
  themeToggle.title = dark ? 'Switch to light mode' : 'Switch to dark mode';
}

updateThemeButton();

themeToggle.addEventListener('click', () => {
  const nextTheme = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
  document.documentElement.dataset.theme = nextTheme;
  localStorage.setItem('avefold-theme', nextTheme);
  updateThemeButton();
});

// QR code on the back of the card (encodes the employee verification details)
document.getElementById('qrBox').innerHTML = makeQrSvg('AVEFOLD-EMPLOYEE|AF-2048|Sunny Maan|Active', '#043927');

// Flip the card between front and back
flipBtn.addEventListener('click', () => {
  const turn = (from, to, ms) =>
    card.animate(
      [{ transform: `perspective(900px) rotateY(${from}deg)` }, { transform: `perspective(900px) rotateY(${to}deg)` }],
      { duration: ms, easing: 'ease-in-out' }
    ).finished;
  flipBtn.disabled = true;
  turn(0, 90, 160)
    .then(() => {
      card.classList.toggle('is-back');
      return turn(-90, 0, 160);
    })
    .finally(() => { flipBtn.disabled = false; });
});

// keep the back exactly as tall as the front
function syncCardHeight() {
  if (card.classList.contains('is-back')) return;
  card.style.setProperty('--card-h', card.querySelector('.card-front').offsetHeight + 'px');
}
window.addEventListener('resize', () => { if (!overlay.hidden) syncCardHeight(); });

function openCard() {
  overlay.hidden = false;
  syncCardHeight();
  document.body.style.overflow = 'hidden';
  closeBtn.focus();
}

function closeCard() {
  overlay.hidden = true;
  card.classList.remove('is-back');
  document.body.style.overflow = '';
  profileBtn.focus();
}

profileBtn.addEventListener('click', (e) => {
  e.preventDefault();
  openCard();
});

closeBtn.addEventListener('click', closeCard);

overlay.addEventListener('click', (e) => {
  if (e.target === overlay) closeCard();
});

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && !overlay.hidden) closeCard();
});

// ---------- ID card download (PDF: front + back) ----------
const FONT = 'Arial, Helvetica, sans-serif';
const SCALE = 2; // render at 2x so the PDF stays sharp

function loadImage(src) {
  const img = new Image();
  img.src = src;
  return img.decode().then(() => img);
}

function newCanvas(W, H) {
  const canvas = document.createElement('canvas');
  canvas.width = W * SCALE;
  canvas.height = H * SCALE;
  const ctx = canvas.getContext('2d');
  ctx.scale(SCALE, SCALE);
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(0, 0, W, H);
  return { canvas, ctx };
}

// logo drawn with 'screen' so the black background of the logo file disappears on the green header
function drawLogo(ctx, logo, W, y, h) {
  const w = (logo.naturalWidth / logo.naturalHeight) * h;
  ctx.globalCompositeOperation = 'screen';
  ctx.drawImage(logo, (W - w) / 2, y, w, h);
  ctx.globalCompositeOperation = 'source-over';
}

function drawFront(logo, info) {
  const W = 400;
  const H = 430;
  const { canvas, ctx } = newCanvas(W, H);
  const cx = W / 2;

  ctx.fillStyle = '#043927';
  ctx.fillRect(0, 0, W, 90);
  drawLogo(ctx, logo, W, 23, 44);

  // circular avatar
  const cy = 170;
  const grad = ctx.createLinearGradient(cx - 55, cy - 55, cx + 55, cy + 55);
  grad.addColorStop(0, '#6fdad0');
  grad.addColorStop(1, '#1f9d7a');
  ctx.fillStyle = grad;
  ctx.beginPath();
  ctx.arc(cx, cy, 55, 0, Math.PI * 2);
  ctx.fill();
  ctx.save();
  ctx.beginPath();
  ctx.arc(cx, cy, 55, 0, Math.PI * 2);
  ctx.clip();
  ctx.fillStyle = '#043927';
  ctx.beginPath();
  ctx.arc(cx, cy - 12, 18, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.ellipse(cx, cy + 50, 38, 34, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // name and job title
  ctx.textAlign = 'center';
  ctx.textBaseline = 'alphabetic';
  ctx.fillStyle = '#043927';
  ctx.font = `bold 26px ${FONT}`;
  ctx.fillText(info.name, cx, 260);
  ctx.fillStyle = '#555555';
  ctx.font = `18px ${FONT}`;
  ctx.fillText(info.job, cx, 292);

  // skills
  ctx.font = `bold 14px ${FONT}`;
  const gap = 10;
  const widths = info.skills.map((s) => ctx.measureText(s).width + 28);
  let x = cx - (widths.reduce((a, b) => a + b, 0) + gap * (info.skills.length - 1)) / 2;
  info.skills.forEach((s, i) => {
    ctx.fillStyle = '#d9efe3';
    ctx.beginPath();
    ctx.roundRect(x, 318, widths[i], 30, 15);
    ctx.fill();
    ctx.fillStyle = '#043927';
    ctx.textBaseline = 'middle';
    ctx.fillText(s, x + widths[i] / 2, 334);
    x += widths[i] + gap;
  });

  // footer
  ctx.textBaseline = 'middle';
  ctx.fillStyle = '#043927';
  ctx.fillRect(0, H - 50, W, 50);
  ctx.fillStyle = '#ffffff';
  ctx.font = `14px ${FONT}`;
  ctx.fillText('AveFold  \u2022  Employee ID Card', cx, H - 25);
  return { canvas, W, H };
}

function drawBack(logo, qrImg, info) {
  const W = 400;
  const H = 430;
  const { canvas, ctx } = newCanvas(W, H);
  const cx = W / 2;

  // header
  ctx.fillStyle = '#043927';
  ctx.fillRect(0, 0, W, 80);
  drawLogo(ctx, logo, W, 10, 34);
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillStyle = '#6fdad0';
  ctx.font = `bold 13px ${FONT}`;
  if ('letterSpacing' in ctx) ctx.letterSpacing = '2px';
  ctx.fillText('EMPLOYEE VERIFICATION', cx, 62);
  if ('letterSpacing' in ctx) ctx.letterSpacing = '0px';

  // QR code in a rounded frame
  const q = 120;
  const qx = cx - q / 2;
  const qy = 98;
  ctx.fillStyle = '#ffffff';
  ctx.strokeStyle = '#bfe3d0';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.roundRect(qx - 6, qy - 6, q + 12, q + 12, 12);
  ctx.fill();
  ctx.stroke();
  ctx.imageSmoothingEnabled = false;
  ctx.drawImage(qrImg, qx, qy, q, q);
  ctx.imageSmoothingEnabled = true;

  ctx.fillStyle = '#666666';
  ctx.font = `13px ${FONT}`;
  ctx.fillText('Scan to verify this employee', cx, qy + q + 26);

  // details, two columns
  const colX = [32, 152, 272];
  const top = 282;
  const rowH = 42;
  ctx.textAlign = 'left';
  info.details.forEach((d, i) => {
    const x = colX[i % 3];
    const y = top + Math.floor(i / 3) * rowH;
    ctx.fillStyle = '#777777';
    ctx.font = `10px ${FONT}`;
    if ('letterSpacing' in ctx) ctx.letterSpacing = '1px';
    ctx.fillText(d.label.toUpperCase(), x, y);
    if ('letterSpacing' in ctx) ctx.letterSpacing = '0px';
    ctx.fillStyle = d.label === 'Status' ? '#1f9d7a' : '#043927';
    ctx.font = `bold 15px ${FONT}`;
    ctx.fillText(d.value, x, y + 19);
  });

  // message strip (wrapped to fit)
  ctx.fillStyle = '#f4f8f5';
  ctx.fillRect(0, H - 56, W, 56);
  ctx.fillStyle = '#4d6b5c';
  ctx.font = `italic 12px ${FONT}`;
  ctx.textAlign = 'center';
  const words = info.backMessage.split(' ');
  const lines = [];
  let line = '';
  words.forEach((w) => {
    const test = line ? line + ' ' + w : w;
    if (ctx.measureText(test).width > W - 60 && line) { lines.push(line); line = w; } else { line = test; }
  });
  lines.push(line);
  lines.forEach((l, i) => ctx.fillText(l, cx, H - 28 + (i - (lines.length - 1) / 2) * 16));
  return { canvas, W, H };
}

// Build a simple PDF (one JPEG image per page) without any library
function buildPdf(pages) {
  const enc = new TextEncoder();
  const chunks = [];
  const offsets = [];
  let length = 0;
  const push = (data) => {
    const bytes = typeof data === 'string' ? enc.encode(data) : data;
    chunks.push(bytes);
    length += bytes.length;
  };
  const startObj = (n) => { offsets[n] = length; push(`${n} 0 obj\n`); };

  const kids = pages.map((_, i) => `${3 + i * 3} 0 R`).join(' ');
  push('%PDF-1.4\n');
  startObj(1); push('<< /Type /Catalog /Pages 2 0 R >>\nendobj\n');
  startObj(2); push(`<< /Type /Pages /Kids [${kids}] /Count ${pages.length} >>\nendobj\n`);

  pages.forEach((p, i) => {
    const pageN = 3 + i * 3;
    const contentN = pageN + 1;
    const imageN = pageN + 2;
    const w = p.width;
    const h = p.height;
    startObj(pageN);
    push(`<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${w} ${h}] /Resources << /XObject << /Im0 ${imageN} 0 R >> >> /Contents ${contentN} 0 R >>\nendobj\n`);
    const content = `q ${w} 0 0 ${h} 0 0 cm /Im0 Do Q`;
    startObj(contentN);
    push(`<< /Length ${content.length} >>\nstream\n${content}\nendstream\nendobj\n`);
    startObj(imageN);
    push(`<< /Type /XObject /Subtype /Image /Width ${p.pxWidth} /Height ${p.pxHeight} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${p.jpeg.length} >>\nstream\n`);
    push(p.jpeg);
    push('\nendstream\nendobj\n');
  });

  const count = 2 + pages.length * 3;
  const xrefAt = length;
  push(`xref\n0 ${count + 1}\n0000000000 65535 f \n`);
  for (let n = 1; n <= count; n++) push(String(offsets[n]).padStart(10, '0') + ' 00000 n \n');
  push(`trailer\n<< /Size ${count + 1} /Root 1 0 R >>\nstartxref\n${xrefAt}\n%%EOF`);

  const out = new Uint8Array(length);
  let pos = 0;
  chunks.forEach((c) => { out.set(c, pos); pos += c.length; });
  return out;
}

function jpegBytes(canvas) {
  const b64 = canvas.toDataURL('image/jpeg', 0.95).split(',')[1];
  const bin = atob(b64);
  const bytes = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
  return bytes;
}

downloadBtn.addEventListener('click', async () => {
  const info = {
    name: document.getElementById('cardName').textContent,
    job: document.querySelector('.card-job').textContent,
    skills: [...document.querySelectorAll('.card-skills li')].map((li) => li.textContent),
    details: [...document.querySelectorAll('.details > div')].map((d) => ({
      label: d.querySelector('dt').textContent,
      value: d.querySelector('dd').textContent,
    })),
    backMessage: document.querySelector('.back-message').textContent.trim(),
  };

  const svg = document.querySelector('#qrBox svg').outerHTML;
  const [logo, qrImg] = await Promise.all([
    loadImage(LOGO_DATA),
    loadImage('data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg)),
  ]);

  const faces = [drawFront(logo, info), drawBack(logo, qrImg, info)];
  const pdf = buildPdf(
    faces.map((f) => ({
      width: Math.round(f.W * 0.75), // page size in PDF points
      height: Math.round(f.H * 0.75),
      pxWidth: f.canvas.width,
      pxHeight: f.canvas.height,
      jpeg: jpegBytes(f.canvas),
    }))
  );

  const link = document.createElement('a');
  link.download = info.name.replace(/\s+/g, '-').toLowerCase() + '-id-card.pdf';
  link.href = URL.createObjectURL(new Blob([pdf], { type: 'application/pdf' }));
  link.click();
  setTimeout(() => URL.revokeObjectURL(link.href), 5000);
});
