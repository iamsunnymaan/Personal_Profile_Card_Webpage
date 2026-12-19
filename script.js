const profileBtn = document.querySelector('.profile');
const overlay = document.getElementById('overlay');
const closeBtn = document.getElementById('cardClose');
const downloadBtn = document.getElementById('downloadId');

function openCard() {
  overlay.hidden = false;
  document.body.style.overflow = 'hidden';
  closeBtn.focus();
}

function closeCard() {
  overlay.hidden = true;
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

// Draw the ID card on a canvas and download it as a PNG
downloadBtn.addEventListener('click', () => {
  const name = document.getElementById('cardName').textContent;
  const job = document.querySelector('.card-job').textContent;
  const skills = [...document.querySelectorAll('.card-skills li')].map((li) => li.textContent);
  const connections = [...document.querySelectorAll('#connList li')].map((li) => li.textContent);

  const W = 400;
  const H = 640;
  const canvas = document.createElement('canvas');
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext('2d');
  const font = 'Arial, Helvetica, sans-serif';

  // background and header
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(0, 0, W, H);
  ctx.fillStyle = '#043927';
  ctx.fillRect(0, 0, W, 90);

  // logo mark + company name
  ctx.fillStyle = '#6fdad0';
  ctx.beginPath();
  ctx.arc(50, 45, 20, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#043927';
  ctx.font = `bold 22px ${font}`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('A', 50, 46);
  ctx.fillStyle = '#ffffff';
  ctx.font = `bold 26px ${font}`;
  ctx.textAlign = 'left';
  ctx.fillText('AveFold', 84, 46);

  // circular avatar
  const cx = W / 2;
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
  ctx.fillStyle = '#043927';
  ctx.font = `bold 26px ${font}`;
  ctx.fillText(name, cx, 260);
  ctx.fillStyle = '#555555';
  ctx.font = `18px ${font}`;
  ctx.fillText(job, cx, 292);

  // skills
  ctx.font = `bold 14px ${font}`;
  const gap = 10;
  const widths = skills.map((s) => ctx.measureText(s).width + 28);
  let x = cx - (widths.reduce((a, b) => a + b, 0) + gap * (skills.length - 1)) / 2;
  skills.forEach((s, i) => {
    ctx.fillStyle = '#d9efe3';
    ctx.beginPath();
    ctx.roundRect(x, 318, widths[i], 30, 15);
    ctx.fill();
    ctx.fillStyle = '#043927';
    ctx.fillText(s, x + widths[i] / 2, 334);
    x += widths[i] + gap;
  });

  // connections
  ctx.textAlign = 'left';
  ctx.fillStyle = '#043927';
  ctx.font = `bold 16px ${font}`;
  ctx.fillText('Connections', 40, 400);
  ctx.fillStyle = '#333333';
  ctx.font = `15px ${font}`;
  connections.forEach((c, i) => ctx.fillText('• ' + c, 40, 432 + i * 28));

  // footer
  ctx.fillStyle = '#043927';
  ctx.fillRect(0, H - 50, W, 50);
  ctx.fillStyle = '#ffffff';
  ctx.font = `14px ${font}`;
  ctx.textAlign = 'center';
  ctx.fillText('AveFold  •  Employee ID Card', cx, H - 25);

  const link = document.createElement('a');
  link.download = name.replace(/\s+/g, '-').toLowerCase() + '-id-card.png';
  link.href = canvas.toDataURL('image/png');
  link.click();
});
