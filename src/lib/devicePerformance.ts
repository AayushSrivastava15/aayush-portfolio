export interface PerformanceProfile {
  isLowSpec: boolean;
  isLowNetwork: boolean;
  isReducedMotion: boolean;
  maxDpr: number;
  particleCount: number;
  targetFps: number;
  skipPreloader: boolean;
}

interface NetworkInformationLike {
  saveData?: boolean;
  effectiveType?: string;
}

interface NavigatorWithHints extends Navigator {
  deviceMemory?: number;
  connection?: NetworkInformationLike;
  mozConnection?: NetworkInformationLike;
  webkitConnection?: NetworkInformationLike;
}

export function detectPerformanceProfile(): PerformanceProfile {
  if (typeof window === 'undefined' || typeof navigator === 'undefined') {
    return {
      isLowSpec: false,
      isLowNetwork: false,
      isReducedMotion: false,
      maxDpr: 2,
      particleCount: 8200,
      targetFps: 60,
      skipPreloader: false,
    };
  }

  const nav = navigator as NavigatorWithHints;
  const connection = nav.connection ?? nav.mozConnection ?? nav.webkitConnection;
  const isMobile = window.innerWidth < 768;

  const isReducedMotion =
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const saveData = Boolean(connection?.saveData);
  const effectiveType = connection?.effectiveType?.toLowerCase() ?? '';
  const isLowNetwork =
    saveData || effectiveType === 'slow-2g' || effectiveType === '2g';

  const cores = typeof nav.hardwareConcurrency === 'number' ? nav.hardwareConcurrency : undefined;
  const memory = typeof nav.deviceMemory === 'number' ? nav.deviceMemory : undefined;

  const isLowSpec =
    (cores !== undefined && cores <= 2) || (memory !== undefined && memory <= 4);

  const maxDpr = isLowSpec ? 1 : isMobile ? 1.5 : 2;
  const particleCount = isLowSpec
    ? isMobile
      ? 1800
      : 2600
    : isMobile
      ? 3200
      : 8200;
  const targetFps = isLowSpec ? 30 : 60;
  const skipPreloader = isReducedMotion || isLowNetwork;

  return {
    isLowSpec,
    isLowNetwork,
    isReducedMotion,
    maxDpr,
    particleCount,
    targetFps,
    skipPreloader,
  };
}

export function isSoftwareWebGL(gl: WebGLRenderingContext): boolean {
  try {
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const renderer = ext
      ? String(gl.getParameter(ext.UNMASKED_RENDERER_WEBGL) ?? '')
      : String(gl.getParameter(gl.RENDERER) ?? '');
    const normalized = renderer.toLowerCase();
    return (
      normalized.includes('swiftshader') ||
      normalized.includes('llvmpipe') ||
      normalized.includes('software') ||
      normalized.includes('microsoft basic render') ||
      normalized.includes('warp')
    );
  } catch {
    return false;
  }
}
