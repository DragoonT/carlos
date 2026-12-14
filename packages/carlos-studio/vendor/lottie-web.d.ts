export interface LottieAnimation {
  isLoaded?: boolean;
  totalFrames?: number;
  frameRate?: number;
  addEventListener(event: string, cb: () => void): void;
  goToAndStop(frame: number, isFrame: boolean): void;
  destroy(): void;
}

export interface LottiePlayer {
  loadAnimation(options: {
    container: HTMLElement;
    renderer: string;
    loop: boolean;
    autoplay: boolean;
    animationData: unknown;
    rendererSettings?: { preserveAspectRatio?: string };
  }): LottieAnimation;
}

declare const lottie: LottiePlayer;
export default lottie;
