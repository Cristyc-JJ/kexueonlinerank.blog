import { DemoTelemetryEngine, type DemoTelemetryFrame } from './demo-telemetry';

function drawWaveform(canvas: HTMLCanvasElement | null, points: number[]) {
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  const w = canvas.width;
  const h = canvas.height;
  ctx.clearRect(0, 0, w, h);

  ctx.strokeStyle = 'rgba(234, 88, 12, 0.1)';
  ctx.lineWidth = 1;
  for (let i = 1; i <= 3; i++) {
    const y = (h / 4) * i;
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(w, y);
    ctx.stroke();
  }

  const stepX = w / Math.max(1, points.length - 1);
  const grad = ctx.createLinearGradient(0, 0, 0, h);
  grad.addColorStop(0, 'rgba(249, 115, 22, 0.28)');
  grad.addColorStop(1, 'rgba(249, 115, 22, 0.0)');

  ctx.beginPath();
  points.forEach((pt, idx) => {
    const x = idx * stepX;
    const y = h - (pt / 100) * (h - 24) - 12;
    if (idx === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  });

  ctx.save();
  ctx.lineTo(w, h);
  ctx.lineTo(0, h);
  ctx.closePath();
  ctx.fillStyle = grad;
  ctx.fill();
  ctx.restore();

  ctx.beginPath();
  points.forEach((pt, idx) => {
    const x = idx * stepX;
    const y = h - (pt / 100) * (h - 24) - 12;
    if (idx === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  });
  ctx.strokeStyle = '#ea580c';
  ctx.lineWidth = 3;
  ctx.stroke();

  const lastX = (points.length - 1) * stepX;
  const lastY = h - (points[points.length - 1] / 100) * (h - 24) - 12;
  ctx.beginPath();
  ctx.arc(lastX, lastY, 5, 0, Math.PI * 2);
  ctx.fillStyle = '#ea580c';
  ctx.fill();
}

export function initCockpitDashboard() {
  const heroValueEl = document.getElementById('hero-gauge-value');
  const heroNeedleEl = document.getElementById('hero-gauge-needle') as HTMLElement | null;
  const heroArcEl = document.getElementById('hero-gauge-arc') as SVGCircleElement | null;
  const heroLatencyEl = document.getElementById('hero-demo-latency');
  const heroLoadEl = document.getElementById('hero-demo-load');
  const heroSlider = document.getElementById('hero-demo-slider') as HTMLInputElement | null;

  const centerMbpsEl = document.getElementById('center-demo-mbps');
  const centerLatencyEl = document.getElementById('center-demo-latency');
  const centerJitterEl = document.getElementById('center-demo-jitter');
  const centerLoadArc = document.getElementById('center-load-arc') as SVGCircleElement | null;
  const centerLoadText = document.getElementById('center-load-text');
  const waveCanvas = document.getElementById('demo-wave-canvas') as HTMLCanvasElement | null;

  const pauseBtn = document.getElementById('demo-pause-btn');
  const reduceMotionBtn = document.getElementById('demo-reduce-motion-btn');

  const ARC_LEN = 754;

  // 实时模式下移除慢速 CSS transition，由 60fps RAF 直接驱动
  if (heroNeedleEl) heroNeedleEl.style.transition = 'none';
  if (heroArcEl) heroArcEl.style.transition = 'none';

  function applyFrame(frame: DemoTelemetryFrame) {
    const ratio = Math.max(0, Math.min(1, frame.throughputMbps / 1000));

    // 外环指针旋转：-125deg 到 +125deg
    if (heroNeedleEl) {
      const deg = -125 + ratio * 250;
      heroNeedleEl.style.transform = `rotate(${deg}deg)`;
    }
    if (heroArcEl) {
      const dash = 565 * ratio;
      heroArcEl.style.strokeDashoffset = String(ARC_LEN - dash);
    }
    if (centerLoadArc) {
      const ringLen = 283;
      centerLoadArc.style.strokeDashoffset = String(ringLen - ringLen * (frame.loadPct / 100));
    }

    frame.channels.forEach((ch) => {
      const bar = document.getElementById(`race-bar-${ch.id}`) as HTMLElement | null;
      const val = document.getElementById(`race-val-${ch.id}`);
      if (bar) bar.style.width = `${ch.pct}%`;
      if (val && frame.updateNumbers) val.textContent = `${ch.mbps} Mbps`;
    });

    if (frame.updateNumbers) {
      if (heroValueEl) heroValueEl.textContent = String(frame.throughputMbps);
      if (centerMbpsEl) centerMbpsEl.textContent = `${frame.throughputMbps} Mbps`;
      if (heroLatencyEl) heroLatencyEl.textContent = `${frame.latencyMs} ms`;
      if (heroLoadEl) heroLoadEl.textContent = `${frame.loadPct}%`;
      if (centerLatencyEl) centerLatencyEl.textContent = `${frame.latencyMs} ms`;
      if (centerJitterEl) centerJitterEl.textContent = `${frame.jitterMs} ms`;
      if (centerLoadText) centerLoadText.textContent = `${frame.loadPct}%`;
      if (heroSlider && document.activeElement !== heroSlider) {
        heroSlider.value = String(frame.throughputMbps);
      }
      drawWaveform(waveCanvas, frame.wavePoints);
    }
  }

  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const engine = new DemoTelemetryEngine(applyFrame);
  drawWaveform(waveCanvas, [66, 72, 70, 76, 81, 79, 85, 88, 84, 90, 87, 86]);
  engine.start();
  if (prefersReduced) {
    engine.setPaused(true);
    document.body.classList.add('motion-paused');
  }

  heroSlider?.addEventListener('input', () => {
    engine.setPaused(true);
    if (pauseBtn) pauseBtn.textContent = '恢复演示';
    engine.emitManualScale(Number(heroSlider.value));
  });

  pauseBtn?.addEventListener('click', () => {
    const next = !engine.isPaused();
    engine.setPaused(next);
    pauseBtn.textContent = next ? '恢复演示' : '暂停演示';
    document.body.classList.toggle('motion-paused', next);
  });

  reduceMotionBtn?.addEventListener('click', () => {
    const paused = document.body.classList.toggle('motion-paused');
    engine.setPaused(paused);
    if (pauseBtn) pauseBtn.textContent = paused ? '恢复演示' : '暂停演示';
    reduceMotionBtn.textContent = paused ? '恢复动效' : '减少动态效果';
  });

  const heroSection = document.getElementById('cockpit-hero');
  const tiltPods = document.querySelectorAll<HTMLElement>('.pod-tilt');
  if (heroSection && tiltPods.length > 0 && !prefersReduced) {
    heroSection.addEventListener('mousemove', (e) => {
      if (window.innerWidth < 1024 || document.body.classList.contains('motion-paused')) return;
      const rect = heroSection.getBoundingClientRect();
      const nx = (e.clientX - rect.left) / rect.width - 0.5;
      const ny = (e.clientY - rect.top) / rect.height - 0.5;
      tiltPods.forEach((pod) => {
        pod.style.transform = `perspective(1000px) rotateY(${nx * 4}deg) rotateX(${-ny * 3.5}deg)`;
      });
    });
    heroSection.addEventListener('mouseleave', () => {
      tiltPods.forEach((pod) => {
        pod.style.transform = 'perspective(1000px) rotateY(0deg) rotateX(0deg)';
      });
    });
  }

  window.addEventListener('pagehide', () => engine.stop(), { once: true });
}
