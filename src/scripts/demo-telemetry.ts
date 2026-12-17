/**
 * 模拟演示遥测引擎（连续 60fps 平滑实时动效，仅用于视觉交互演示，严禁作为真实机场测速或购买依据）
 */
export interface DemoTelemetryFrame {
  throughputMbps: number;
  latencyMs: number;
  loadPct: number;
  jitterMs: number;
  channels: {
    id: string;
    label: string;
    mbps: number;
    pct: number;
  }[];
  wavePoints: number[];
  updateNumbers: boolean;
}

export class DemoTelemetryEngine {
  private rafId: number | null = null;
  private paused = false;
  private startTime = 0;
  private lastNumberTick = 0;
  private waveBuffer: number[] = [66, 72, 70, 76, 81, 79, 85, 88, 84, 90, 87, 86];
  private onUpdate: (frame: DemoTelemetryFrame) => void;

  constructor(onUpdate: (frame: DemoTelemetryFrame) => void) {
    this.onUpdate = onUpdate;
  }

  start() {
    this.stop();
    this.startTime = performance.now();
    this.lastNumberTick = 0;

    const tick = (now: number) => {
      if (!this.paused) {
        const t = (now - this.startTime) / 1000;
        const shouldUpdateNumbers = now - this.lastNumberTick >= 450;

        // 连续平滑双谐波曲线（非随机跳变）
        const baseWave = 850 + Math.sin(t * 0.85) * 95 + Math.cos(t * 1.45) * 35;
        const mbps = Math.round(Math.max(120, Math.min(990, baseWave)));
        const ratio = mbps / 1000;
        const latency = Math.round(32 - ratio * 14);
        const load = Math.round(ratio * 100);
        const jitter = Number((2.6 - ratio * 1.5).toFixed(1));

        if (shouldUpdateNumbers) {
          this.lastNumberTick = now;
          this.waveBuffer = [...this.waveBuffer.slice(1), Math.round(ratio * 96)];
        }

        const chA = Math.min(100, Math.round(ratio * 100));
        const chB = Math.min(100, Math.round(ratio * 84 + Math.sin(t * 1.1) * 3));
        const chC = Math.min(100, Math.round(ratio * 73 + Math.cos(t * 0.9) * 3));
        const chD = Math.min(100, Math.round(ratio * 62 + Math.sin(t * 1.3) * 2.5));

        this.onUpdate({
          throughputMbps: mbps,
          latencyMs: latency,
          loadPct: load,
          jitterMs: jitter,
          channels: [
            { id: 'A', label: '演示通道 A', mbps: chA * 10, pct: chA },
            { id: 'B', label: '演示通道 B', mbps: chB * 10, pct: chB },
            { id: 'C', label: '演示通道 C', mbps: chC * 10, pct: chC },
            { id: 'D', label: '演示通道 D', mbps: chD * 10, pct: chD },
          ],
          wavePoints: this.waveBuffer,
          updateNumbers: shouldUpdateNumbers,
        });
      }
      this.rafId = requestAnimationFrame(tick);
    };

    this.rafId = requestAnimationFrame(tick);
  }

  setPaused(paused: boolean) {
    this.paused = paused;
  }

  isPaused(): boolean {
    return this.paused;
  }

  emitManualScale(mbps: number) {
    const ratio = Math.max(0.1, Math.min(1, mbps / 1000));
    const latency = Math.round(45 - ratio * 26);
    const load = Math.round(ratio * 100);
    this.onUpdate({
      throughputMbps: mbps,
      latencyMs: latency,
      loadPct: load,
      jitterMs: Number((3.2 - ratio * 2.0).toFixed(1)),
      channels: [
        { id: 'A', label: '演示通道 A', mbps: Math.round(mbps), pct: Math.round(ratio * 100) },
        { id: 'B', label: '演示通道 B', mbps: Math.round(mbps * 0.84), pct: Math.round(ratio * 84) },
        { id: 'C', label: '演示通道 C', mbps: Math.round(mbps * 0.72), pct: Math.round(ratio * 72) },
        { id: 'D', label: '演示通道 D', mbps: Math.round(mbps * 0.61), pct: Math.round(ratio * 61) },
      ],
      wavePoints: this.waveBuffer.map((v) => Math.max(12, Math.round(v * ratio))),
      updateNumbers: true,
    });
  }

  stop() {
    if (this.rafId !== null) {
      cancelAnimationFrame(this.rafId);
      this.rafId = null;
    }
  }
}
