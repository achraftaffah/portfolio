import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  OnDestroy,
  afterNextRender,
  computed,
  effect,
  inject,
  signal,
  viewChild,
} from '@angular/core';
import { ThemeService } from '@core/theme.service';

interface Vec3 {
  x: number;
  y: number;
  z: number;
}

interface Projected {
  x: number;
  y: number;
  z: number;
  scale: number;
}

interface SceneNode {
  id: string;
  label: string;
  detail: string;
  pos: Vec3;
  size: Vec3;
  tier: 0 | 1 | 2;
  accent?: boolean;
  /** Subtle horizontal LED/slot bars rendered on the top face. */
  bars: number;
}

interface SceneEdge {
  from: string;
  to: string;
  /** Offset factor to curve the 3D edge slightly outward/upward. */
  arc: number;
}

interface Packet {
  edgeIndex: number;
  t: number;
  speed: number;
  forward: boolean;
}

interface ThemePalette {
  bg: string;
  grid: string;
  tierFrame: string;
  shadow: string;
  edge: string;
  edgeActive: string;
  top: string;
  topHi: string;
  topAccent: string;
  topAccentHi: string;
  left: string;
  leftAccent: string;
  right: string;
  rightAccent: string;
  stroke: string;
  strokeAccent: string;
  bar: string;
  accent: string;
  accentSoft: string;
  label: string;
  labelMute: string;
  labelBg: string;
  labelBorder: string;
  dotOff: string;
}

const NODES: readonly SceneNode[] = [
  {
    id: 'gateway',
    label: 'API Gateway',
    detail: 'Spring Cloud Gateway · JWT · rate limiting',
    pos: { x: 0, y: 1.24, z: 0 },
    size: { x: 1.22, y: 0.24, z: 0.76 },
    tier: 0,
    accent: true,
    bars: 3,
  },
  {
    id: 'auth',
    label: 'Keycloak',
    detail: 'OAuth2 · OpenID Connect · RBAC',
    pos: { x: -1.62, y: 0.06, z: -0.35 },
    size: { x: 0.94, y: 0.24, z: 0.66 },
    tier: 1,
    bars: 2,
  },
  {
    id: 'core',
    label: 'Spring Boot',
    detail: 'Java 21 · transactional microservices',
    pos: { x: -0.06, y: 0.06, z: 0.36 },
    size: { x: 1.12, y: 0.28, z: 0.72 },
    tier: 1,
    accent: true,
    bars: 3,
  },
  {
    id: 'kafka',
    label: 'Kafka',
    detail: 'Event streaming · idempotent producers',
    pos: { x: 1.62, y: 0.06, z: -0.06 },
    size: { x: 0.96, y: 0.24, z: 0.68 },
    tier: 1,
    bars: 3,
  },
  {
    id: 'redis',
    label: 'Redis',
    detail: 'Low-latency cache · idempotency keys',
    pos: { x: -1.42, y: -1.2, z: 0.36 },
    size: { x: 0.88, y: 0.22, z: 0.62 },
    tier: 2,
    bars: 2,
  },
  {
    id: 'postgres',
    label: 'PostgreSQL',
    detail: 'ACID storage · tuned composite indexes',
    pos: { x: 0.2, y: -1.2, z: -0.26 },
    size: { x: 1.08, y: 0.3, z: 0.72 },
    tier: 2,
    accent: true,
    bars: 3,
  },
  {
    id: 'dicom',
    label: 'DICOM / PACS',
    detail: 'Clinical imaging interoperability',
    pos: { x: 1.54, y: -1.2, z: 0.56 },
    size: { x: 0.94, y: 0.22, z: 0.62 },
    tier: 2,
    bars: 2,
  },
];

const EDGES: readonly SceneEdge[] = [
  { from: 'gateway', to: 'auth', arc: 0.22 },
  { from: 'gateway', to: 'core', arc: 0.16 },
  { from: 'gateway', to: 'kafka', arc: 0.22 },
  { from: 'auth', to: 'core', arc: 0.14 },
  { from: 'core', to: 'kafka', arc: 0.18 },
  { from: 'core', to: 'redis', arc: 0.18 },
  { from: 'core', to: 'postgres', arc: 0.12 },
  { from: 'kafka', to: 'postgres', arc: 0.20 },
  { from: 'core', to: 'dicom', arc: 0.16 },
];

const INITIAL_PACKETS: readonly Packet[] = [
  { edgeIndex: 0, t: 0.28, speed: 0.42, forward: true },
  { edgeIndex: 1, t: 0.62, speed: 0.50, forward: true },
  { edgeIndex: 2, t: 0.15, speed: 0.40, forward: true },
  { edgeIndex: 3, t: 0.52, speed: 0.38, forward: true },
  { edgeIndex: 4, t: 0.34, speed: 0.46, forward: true },
  { edgeIndex: 5, t: 0.78, speed: 0.44, forward: false },
  { edgeIndex: 6, t: 0.48, speed: 0.48, forward: true },
  { edgeIndex: 7, t: 0.22, speed: 0.39, forward: true },
  { edgeIndex: 8, t: 0.68, speed: 0.36, forward: true },
  { edgeIndex: 1, t: 0.12, speed: 0.46, forward: false },
  { edgeIndex: 6, t: 0.88, speed: 0.42, forward: false },
];

const DARK_PALETTE: ThemePalette = {
  bg: '#0f1216',
  grid: 'rgba(255, 255, 255, 0.055)',
  tierFrame: 'rgba(255, 255, 255, 0.06)',
  shadow: 'rgba(0, 0, 0, 0.42)',
  edge: 'rgba(255, 255, 255, 0.16)',
  edgeActive: 'rgba(70, 207, 149, 0.82)',
  top: '#242b34',
  topHi: '#2c343f',
  topAccent: '#1b312a',
  topAccentHi: '#234137',
  left: '#181d24',
  leftAccent: '#13241e',
  right: '#12161b',
  rightAccent: '#0d1915',
  stroke: 'rgba(255, 255, 255, 0.14)',
  strokeAccent: 'rgba(70, 207, 149, 0.5)',
  bar: 'rgba(255, 255, 255, 0.16)',
  accent: '#46cf95',
  accentSoft: 'rgba(70, 207, 149, 0.24)',
  label: '#eef1f4',
  labelMute: '#8b95a1',
  labelBg: 'rgba(15, 18, 22, 0.88)',
  labelBorder: 'rgba(255, 255, 255, 0.12)',
  dotOff: 'rgba(255, 255, 255, 0.26)',
};

const LIGHT_PALETTE: ThemePalette = {
  bg: '#ffffff',
  grid: 'rgba(18, 21, 24, 0.07)',
  tierFrame: 'rgba(18, 21, 24, 0.09)',
  shadow: 'rgba(18, 21, 24, 0.11)',
  edge: 'rgba(18, 21, 24, 0.24)',
  edgeActive: 'rgba(13, 116, 74, 0.88)',
  top: '#f4f6f4',
  topHi: '#ffffff',
  topAccent: '#e2f3ea',
  topAccentHi: '#f0faf4',
  left: '#dce1dc',
  leftAccent: '#c1e3cf',
  right: '#c7cec7',
  rightAccent: '#a5d3ba',
  stroke: 'rgba(18, 21, 24, 0.2)',
  strokeAccent: 'rgba(13, 116, 74, 0.56)',
  bar: 'rgba(18, 21, 24, 0.18)',
  accent: '#0d744a',
  accentSoft: 'rgba(13, 116, 74, 0.22)',
  label: '#121518',
  labelMute: '#5d6770',
  labelBg: 'rgba(255, 255, 255, 0.96)',
  labelBorder: 'rgba(18, 21, 24, 0.16)',
  dotOff: 'rgba(18, 21, 24, 0.3)',
};

const BASE_YAW = -0.56;
const BASE_PITCH = 0.46;
const FLOOR_Y = -1.64;
const CAM_DIST = 7.9;

/**
 * Interactive 3D distributed-systems topology rendered on a HiDPI 2D canvas
 * with custom perspective projection, painter's depth sorting, live packet
 * flow, pointer tilt, and drag-to-orbit controls. Zero external 3D deps.
 */
@Component({
  selector: 'app-hero-scene',
  templateUrl: './hero-scene.html',
  styleUrl: './hero-scene.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HeroScene implements OnDestroy {
  private readonly theme = inject(ThemeService);
  private readonly canvasRef = viewChild.required<ElementRef<HTMLCanvasElement>>('canvas');

  protected readonly hovered = signal<SceneNode | null>(null);
  protected readonly dragging = signal(false);

  protected readonly statusTitle = computed(() => this.hovered()?.label ?? '3-tier microservices mesh');
  protected readonly statusDetail = computed(
    () => this.hovered()?.detail ?? 'Drag to orbit · hover a node',
  );

  private readonly nodeMap = new Map<string, SceneNode>(NODES.map((n) => [n.id, n]));
  private readonly packets: Packet[] = INITIAL_PACKETS.map((p) => ({ ...p }));

  private ctx: CanvasRenderingContext2D | null = null;
  private width = 0;
  private height = 0;
  private dpr = 1;
  private rafId: number | null = null;
  private resizeObserver: ResizeObserver | null = null;
  private lastTime = 0;
  private elapsed = 0;
  private reducedMotion = false;

  // Camera angles & interaction state
  private yaw = BASE_YAW;
  private pitch = BASE_PITCH;
  private dragYawOffset = 0;
  private dragPitchOffset = 0;
  private pointerX = 0;
  private pointerY = 0;
  private pointerInside = false;
  private lastPointerX = 0;
  private lastPointerY = 0;
  private screenNodes: { node: SceneNode; center: Projected; hitRadius: number }[] = [];

  private readonly onVisibility = (): void => {
    if (document.hidden) {
      this.stopLoop();
    } else if (!this.reducedMotion) {
      this.lastTime = 0;
      this.startLoop();
    }
  };

  constructor() {
    effect(() => {
      this.theme.isDark();
      this.renderFrame();
    });

    afterNextRender(() => {
      const canvas = this.canvasRef().nativeElement;
      this.ctx = canvas.getContext('2d');
      if (!this.ctx) return;

      this.reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      this.measure();
      this.renderFrame();

      this.resizeObserver = new ResizeObserver(() => {
        this.measure();
        this.renderFrame();
      });
      if (canvas.parentElement) {
        this.resizeObserver.observe(canvas.parentElement);
      }

      document.addEventListener('visibilitychange', this.onVisibility);
      if (!this.reducedMotion) {
        this.startLoop();
      }
    });
  }

  ngOnDestroy(): void {
    this.stopLoop();
    this.resizeObserver?.disconnect();
    document.removeEventListener('visibilitychange', this.onVisibility);
  }

  protected onPointerDown(event: PointerEvent): void {
    const canvas = this.canvasRef().nativeElement;
    canvas.setPointerCapture(event.pointerId);
    this.dragging.set(true);
    this.lastPointerX = event.clientX;
    this.lastPointerY = event.clientY;
  }

  protected onPointerMove(event: PointerEvent): void {
    const canvas = this.canvasRef().nativeElement;
    const rect = canvas.getBoundingClientRect();
    const lx = event.clientX - rect.left;
    const ly = event.clientY - rect.top;

    if (this.dragging()) {
      const dx = event.clientX - this.lastPointerX;
      const dy = event.clientY - this.lastPointerY;
      this.lastPointerX = event.clientX;
      this.lastPointerY = event.clientY;
      this.dragYawOffset += dx * 0.008;
      this.dragPitchOffset = clamp(this.dragPitchOffset + dy * 0.006, -0.34, 0.42);
      if (this.reducedMotion) this.renderFrame();
      return;
    }

    this.pointerInside = true;
    this.pointerX = (lx / Math.max(rect.width, 1) - 0.5) * 2;
    this.pointerY = (ly / Math.max(rect.height, 1) - 0.5) * 2;

    // Hit-test nodes from front to back
    let hit: SceneNode | null = null;
    for (let i = this.screenNodes.length - 1; i >= 0; i--) {
      const entry = this.screenNodes[i];
      const dist = Math.hypot(lx - entry.center.x, ly - entry.center.y);
      if (dist <= entry.hitRadius) {
        hit = entry.node;
        break;
      }
    }
    if (this.hovered()?.id !== hit?.id) {
      this.hovered.set(hit);
      if (this.reducedMotion) this.renderFrame();
    }
  }

  protected onPointerUp(event: PointerEvent): void {
    const canvas = this.canvasRef().nativeElement;
    if (canvas.hasPointerCapture(event.pointerId)) {
      canvas.releasePointerCapture(event.pointerId);
    }
    this.dragging.set(false);
  }

  protected onPointerLeave(): void {
    this.pointerInside = false;
    this.pointerX = 0;
    this.pointerY = 0;
    this.dragging.set(false);
    if (this.hovered() !== null) {
      this.hovered.set(null);
      if (this.reducedMotion) this.renderFrame();
    }
  }

  protected resetView(): void {
    this.dragYawOffset = 0;
    this.dragPitchOffset = 0;
    this.hovered.set(null);
    if (this.reducedMotion) this.renderFrame();
  }

  private measure(): void {
    const canvas = this.canvasRef().nativeElement;
    const parent = canvas.parentElement;
    if (!parent) return;
    const rect = parent.getBoundingClientRect();
    this.width = Math.max(1, Math.round(rect.width));
    this.height = Math.max(1, Math.round(rect.height));
    this.dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(this.width * this.dpr);
    canvas.height = Math.round(this.height * this.dpr);
  }

  private startLoop(): void {
    if (this.rafId !== null) return;
    const tick = (now: number): void => {
      if (this.lastTime === 0) this.lastTime = now;
      const dt = Math.min((now - this.lastTime) / 1000, 0.05);
      this.lastTime = now;
      this.elapsed += dt;

      // Update packet progress along each edge
      for (const packet of this.packets) {
        packet.t += packet.speed * dt;
        if (packet.t > 1) {
          packet.t -= 1;
        }
      }

      // Smooth damped camera tracking
      const idleSwing = this.dragging() ? 0 : Math.sin(this.elapsed * 0.28) * 0.14;
      const targetYaw = BASE_YAW + idleSwing + this.dragYawOffset + (this.pointerInside ? this.pointerX * 0.22 : 0);
      const targetPitch = clamp(
        BASE_PITCH + this.dragPitchOffset + (this.pointerInside ? this.pointerY * 0.12 : 0),
        0.18,
        0.92,
      );
      const damping = 1 - Math.exp(-6.5 * dt);
      this.yaw += (targetYaw - this.yaw) * damping;
      this.pitch += (targetPitch - this.pitch) * damping;

      this.renderFrame();
      this.rafId = requestAnimationFrame(tick);
    };
    this.rafId = requestAnimationFrame(tick);
  }

  private stopLoop(): void {
    if (this.rafId !== null) {
      cancelAnimationFrame(this.rafId);
      this.rafId = null;
    }
  }

  private project(v: Vec3): Projected {
    const cy = Math.cos(this.yaw);
    const sy = Math.sin(this.yaw);
    const cp = Math.cos(this.pitch);
    const sp = Math.sin(this.pitch);

    // Rotate around Y axis (yaw)
    const x1 = v.x * cy - v.z * sy;
    const z1 = v.x * sy + v.z * cy;
    // Rotate around X axis (pitch)
    const y2 = v.y * cp - z1 * sp;
    const z2 = v.y * sp + z1 * cp;

    const fov = Math.min(this.width, this.height) * 1.48;
    const depth = CAM_DIST - z2;
    const scale = fov / Math.max(depth, 1.5);
    return {
      x: this.width * 0.5 + x1 * scale,
      y: this.height * 0.49 - y2 * scale,
      z: z2,
      scale,
    };
  }

  private getEdgePoint(edge: SceneEdge, t: number): Vec3 {
    const a = this.nodeMap.get(edge.from)!;
    const b = this.nodeMap.get(edge.to)!;
    const start: Vec3 = {
      x: a.pos.x,
      y: a.pos.y - a.size.y * 0.2,
      z: a.pos.z,
    };
    const end: Vec3 = {
      x: b.pos.x,
      y: b.pos.y + b.size.y * 0.2,
      z: b.pos.z,
    };
    const mid: Vec3 = {
      x: (start.x + end.x) * 0.5,
      y: (start.y + end.y) * 0.5 + edge.arc,
      z: (start.z + end.z) * 0.5,
    };
    const u = 1 - t;
    return {
      x: u * u * start.x + 2 * u * t * mid.x + t * t * end.x,
      y: u * u * start.y + 2 * u * t * mid.y + t * t * end.y,
      z: u * u * start.z + 2 * u * t * mid.z + t * t * end.z,
    };
  }

  private isEdgeHighlighted(edge: SceneEdge, activeId: string | null): boolean {
    if (!activeId) return false;
    return edge.from === activeId || edge.to === activeId;
  }

  private renderFrame(): void {
    const ctx = this.ctx;
    if (!ctx || this.width <= 1 || this.height <= 1) return;

    const pal = this.theme.isDark() ? DARK_PALETTE : LIGHT_PALETTE;
    const activeId = this.hovered()?.id ?? null;

    ctx.save();
    ctx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
    ctx.fillStyle = pal.bg;
    ctx.fillRect(0, 0, this.width, this.height);

    // 1. Subtle architectural floor grid plane
    this.drawFloorGrid(ctx, pal);

    // 2. Soft cast ground shadows beneath every node
    for (const node of NODES) {
      this.drawNodeShadow(ctx, node, pal);
    }

    // 3. Subtle horizontal wireframe frames for each architecture tier
    this.drawTierFrame(ctx, 1.24, 0.96, 0.66, pal.tierFrame);
    this.drawTierFrame(ctx, 0.06, 2.28, 1.12, pal.tierFrame);
    this.drawTierFrame(ctx, -1.2, 2.16, 1.18, pal.tierFrame);

    // 4. Curved 3D edges between services
    for (const edge of EDGES) {
      const active = this.isEdgeHighlighted(edge, activeId);
      const dimmed = activeId !== null && !active;
      this.drawEdge(ctx, edge, pal, active, dimmed);
    }

    // 5. Flowing data packets (sorted behind/ahead subtly via draw order after edges)
    for (const packet of this.packets) {
      const edge = EDGES[packet.edgeIndex];
      const active = this.isEdgeHighlighted(edge, activeId);
      const dimmed = activeId !== null && !active;
      this.drawPacket(ctx, edge, packet, pal, active, dimmed);
    }

    // 6. Depth-sorted extruded 3D service prisms
    const sorted = NODES.map((node) => ({
      node,
      center: this.project(node.pos),
    })).sort((a, b) => a.center.z - b.center.z);

    this.screenNodes = [];
    for (const item of sorted) {
      const { node, center } = item;
      const connected =
        activeId === null ||
        node.id === activeId ||
        EDGES.some(
          (e) =>
            (e.from === activeId && e.to === node.id) || (e.to === activeId && e.from === node.id),
        );
      const isSelected = node.id === activeId;
      this.drawPrism(ctx, node, pal, isSelected, !connected);
      this.screenNodes.push({
        node,
        center,
        hitRadius: Math.max(node.size.x, node.size.z) * center.scale * 0.64,
      });
    }

    // 7. Crisp projected labels drawn on top so they stay legible
    for (const item of sorted) {
      const { node } = item;
      const connected =
        activeId === null ||
        node.id === activeId ||
        EDGES.some(
          (e) =>
            (e.from === activeId && e.to === node.id) || (e.to === activeId && e.from === node.id),
        );
      this.drawNodeLabel(ctx, node, pal, node.id === activeId, !connected);
    }

    ctx.restore();
  }

  private drawFloorGrid(ctx: CanvasRenderingContext2D, pal: ThemePalette): void {
    const extent = 2.45;
    const step = 0.6125;
    ctx.strokeStyle = pal.grid;
    ctx.lineWidth = 1;
    ctx.beginPath();
    for (let x = -extent; x <= extent + 0.001; x += step) {
      const a = this.project({ x, y: FLOOR_Y, z: -extent });
      const b = this.project({ x, y: FLOOR_Y, z: extent });
      ctx.moveTo(a.x, a.y);
      ctx.lineTo(b.x, b.y);
    }
    for (let z = -extent; z <= extent + 0.001; z += step) {
      const a = this.project({ x: -extent, y: FLOOR_Y, z });
      const b = this.project({ x: extent, y: FLOOR_Y, z });
      ctx.moveTo(a.x, a.y);
      ctx.lineTo(b.x, b.y);
    }
    ctx.stroke();
  }

  private drawTierFrame(
    ctx: CanvasRenderingContext2D,
    y: number,
    hw: number,
    hd: number,
    color: string,
  ): void {
    const p1 = this.project({ x: -hw, y, z: -hd });
    const p2 = this.project({ x: hw, y, z: -hd });
    const p3 = this.project({ x: hw, y, z: hd });
    const p4 = this.project({ x: -hw, y, z: hd });
    ctx.save();
    ctx.strokeStyle = color;
    ctx.lineWidth = 1;
    ctx.setLineDash([3, 5]);
    ctx.beginPath();
    ctx.moveTo(p1.x, p1.y);
    ctx.lineTo(p2.x, p2.y);
    ctx.lineTo(p3.x, p3.y);
    ctx.lineTo(p4.x, p4.y);
    ctx.closePath();
    ctx.stroke();
    ctx.restore();
  }

  private drawNodeShadow(ctx: CanvasRenderingContext2D, node: SceneNode, pal: ThemePalette): void {
    const p = this.project({ x: node.pos.x, y: FLOOR_Y, z: node.pos.z });
    const elev = node.pos.y - FLOOR_Y;
    const shrink = Math.max(0.55, 1 - elev * 0.1);
    const rx = node.size.x * 0.52 * p.scale * shrink;
    const ry = Math.max(6, node.size.z * 0.28 * p.scale * shrink);
    ctx.save();
    ctx.fillStyle = pal.shadow;
    ctx.globalAlpha = Math.max(0.32, 0.9 - elev * 0.18);
    ctx.beginPath();
    ctx.ellipse(p.x, p.y, rx, ry, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  private drawEdge(
    ctx: CanvasRenderingContext2D,
    edge: SceneEdge,
    pal: ThemePalette,
    active: boolean,
    dimmed: boolean,
  ): void {
    const steps = 20;
    ctx.save();
    ctx.beginPath();
    for (let i = 0; i <= steps; i++) {
      const pt = this.project(this.getEdgePoint(edge, i / steps));
      if (i === 0) ctx.moveTo(pt.x, pt.y);
      else ctx.lineTo(pt.x, pt.y);
    }
    ctx.strokeStyle = active ? pal.edgeActive : pal.edge;
    ctx.lineWidth = active ? 1.8 : 1.1;
    ctx.globalAlpha = dimmed ? 0.28 : 1;
    ctx.stroke();
    ctx.restore();
  }

  private drawPacket(
    ctx: CanvasRenderingContext2D,
    edge: SceneEdge,
    packet: Packet,
    pal: ThemePalette,
    active: boolean,
    dimmed: boolean,
  ): void {
    if (dimmed) return;
    const headT = packet.forward ? packet.t : 1 - packet.t;
    const tailLen = active ? 0.2 : 0.16;
    const tailT = clamp(packet.forward ? headT - tailLen : headT + tailLen, 0, 1);

    const head = this.project(this.getEdgePoint(edge, headT));
    const tail = this.project(this.getEdgePoint(edge, tailT));

    ctx.save();
    const grad = ctx.createLinearGradient(tail.x, tail.y, head.x, head.y);
    grad.addColorStop(0, 'transparent');
    grad.addColorStop(1, pal.accent);
    ctx.strokeStyle = grad;
    ctx.lineWidth = active ? 2.8 : 2.2;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(tail.x, tail.y);
    ctx.lineTo(head.x, head.y);
    ctx.stroke();

    // Soft halo + crisp head dot
    ctx.fillStyle = pal.accentSoft;
    ctx.beginPath();
    ctx.arc(head.x, head.y, active ? 6.2 : 4.8, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = pal.accent;
    ctx.beginPath();
    ctx.arc(head.x, head.y, active ? 2.8 : 2.3, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  private drawPrism(
    ctx: CanvasRenderingContext2D,
    node: SceneNode,
    pal: ThemePalette,
    isSelected: boolean,
    dimmed: boolean,
  ): void {
    const hw = node.size.x * 0.5;
    const hh = node.size.y * 0.5;
    const hd = node.size.z * 0.5;
    const floatBob = this.reducedMotion
      ? 0
      : Math.sin(this.elapsed * 0.9 + node.pos.x * 0.8 + node.tier * 1.1) * 0.025;
    const cx = node.pos.x;
    const cy = node.pos.y + floatBob;
    const cz = node.pos.z;

    const corners: Vec3[] = [
      { x: cx - hw, y: cy + hh, z: cz - hd }, // 0 top back-left
      { x: cx + hw, y: cy + hh, z: cz - hd }, // 1 top back-right
      { x: cx + hw, y: cy + hh, z: cz + hd }, // 2 top front-right
      { x: cx - hw, y: cy + hh, z: cz + hd }, // 3 top front-left
      { x: cx - hw, y: cy - hh, z: cz - hd }, // 4 bot back-left
      { x: cx + hw, y: cy - hh, z: cz - hd }, // 5 bot back-right
      { x: cx + hw, y: cy - hh, z: cz + hd }, // 6 bot front-right
      { x: cx - hw, y: cy - hh, z: cz + hd }, // 7 bot front-left
    ];
    const p = corners.map((c) => this.project(c));

    const accent = Boolean(node.accent) || isSelected;
    const sideFaces: { indices: [number, number, number, number]; fill: string }[] = [
      { indices: [3, 2, 6, 7], fill: accent ? pal.leftAccent : pal.left },
      { indices: [2, 1, 5, 6], fill: accent ? pal.rightAccent : pal.right },
      { indices: [1, 0, 4, 5], fill: accent ? pal.rightAccent : pal.right },
      { indices: [0, 3, 7, 4], fill: accent ? pal.leftAccent : pal.left },
    ];

    ctx.save();
    if (dimmed) ctx.globalAlpha = 0.42;

    // Draw only visible side faces (backface cull via 2D signed area)
    for (const face of sideFaces) {
      const [a, b, c, d] = face.indices.map((idx) => p[idx]);
      const cross = (b.x - a.x) * (c.y - a.y) - (b.y - a.y) * (c.x - a.x);
      if (cross <= 0) continue;

      ctx.beginPath();
      ctx.moveTo(a.x, a.y);
      ctx.lineTo(b.x, b.y);
      ctx.lineTo(c.x, c.y);
      ctx.lineTo(d.x, d.y);
      ctx.closePath();
      ctx.fillStyle = face.fill;
      ctx.fill();
      ctx.strokeStyle = accent ? pal.strokeAccent : pal.stroke;
      ctx.lineWidth = isSelected ? 1.4 : 1;
      ctx.stroke();
    }

    // Top face with subtle directional sheen gradient
    const topGrad = ctx.createLinearGradient(p[0].x, p[0].y, p[2].x, p[2].y);
    topGrad.addColorStop(0, accent ? pal.topAccentHi : pal.topHi);
    topGrad.addColorStop(1, accent ? pal.topAccent : pal.top);

    ctx.beginPath();
    ctx.moveTo(p[0].x, p[0].y);
    ctx.lineTo(p[1].x, p[1].y);
    ctx.lineTo(p[2].x, p[2].y);
    ctx.lineTo(p[3].x, p[3].y);
    ctx.closePath();
    ctx.fillStyle = topGrad;
    ctx.fill();
    ctx.strokeStyle = accent ? pal.strokeAccent : pal.stroke;
    ctx.lineWidth = isSelected ? 1.5 : 1;
    ctx.stroke();

    // Precision server-slot bars on the top face
    const barZStart = -hd * 0.44;
    const barStep = (hd * 0.88) / Math.max(node.bars, 1);
    ctx.strokeStyle = accent ? pal.strokeAccent : pal.bar;
    ctx.lineWidth = 1.6;
    ctx.lineCap = 'round';
    for (let i = 0; i < node.bars; i++) {
      const bz = cz + barZStart + i * barStep + barStep * 0.5;
      const b1 = this.project({ x: cx - hw * 0.62, y: cy + hh + 0.004, z: bz });
      const lenFactor = i === node.bars - 1 ? 0.1 : 0.42;
      const b2 = this.project({ x: cx + hw * lenFactor, y: cy + hh + 0.004, z: bz });
      ctx.beginPath();
      ctx.moveTo(b1.x, b1.y);
      ctx.lineTo(b2.x, b2.y);
      ctx.stroke();
    }

    // Tiny status LED on the top-right corner
    const led = this.project({ x: cx + hw * 0.66, y: cy + hh + 0.006, z: cz - hd * 0.56 });
    ctx.fillStyle = accent ? pal.accent : pal.dotOff;
    ctx.beginPath();
    ctx.arc(led.x, led.y, isSelected ? 3.2 : 2.3, 0, Math.PI * 2);
    ctx.fill();

    ctx.restore();
  }

  private drawNodeLabel(
    ctx: CanvasRenderingContext2D,
    node: SceneNode,
    pal: ThemePalette,
    isSelected: boolean,
    dimmed: boolean,
  ): void {
    const floatBob = this.reducedMotion
      ? 0
      : Math.sin(this.elapsed * 0.9 + node.pos.x * 0.8 + node.tier * 1.1) * 0.025;
    const anchor = this.project({
      x: node.pos.x,
      y: node.pos.y + node.size.y * 0.5 + floatBob + 0.25,
      z: node.pos.z,
    });

    ctx.save();
    if (dimmed) ctx.globalAlpha = 0.32;
    ctx.font = '500 10.5px "JetBrains Mono Variable", "JetBrains Mono", ui-monospace, monospace';
    const textW = ctx.measureText(node.label).width;
    const padX = 7;
    const boxW = textW + padX * 2;
    const boxH = 19;
    const bx = anchor.x - boxW * 0.5;
    const by = anchor.y - boxH * 0.5;

    ctx.fillStyle = pal.labelBg;
    ctx.strokeStyle = isSelected || node.accent ? pal.strokeAccent : pal.labelBorder;
    ctx.lineWidth = 1;
    roundRect(ctx, bx, by, boxW, boxH, 5);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = isSelected ? pal.accent : pal.label;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(node.label, anchor.x, anchor.y + 0.5);
    ctx.restore();
  }
}

function clamp(v: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, v));
}

function roundRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number,
): void {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + r);
  ctx.lineTo(x + w, y + h - r);
  ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  ctx.lineTo(x + r, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
}
