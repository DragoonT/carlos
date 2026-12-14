/** The slice of `onnxruntime-web` the inpainting job imports; its package exports hide the bundled types from TypeScript. */
declare module "onnxruntime-web" {
  interface OrtSession {
    inputNames?: string[];
    outputNames?: string[];
    inputMetadata?: Record<string, { dimensions?: number[]; shape?: number[] }>;
    run(feeds: Record<string, unknown>): Promise<Record<string, { data: ArrayLike<number> }>>;
  }

  export const env: { wasm: { wasmPaths: string; numThreads: number } };
  export const InferenceSession: {
    create(model: Uint8Array, options?: { executionProviders?: string[] }): Promise<OrtSession>;
  };
  export const Tensor: new (type: string, data: Float32Array, dims: number[]) => unknown;
}
