/**
 * @file Decoding a sound in the page, for the waveform and the player. The decode context is
 * throwaway; the samples belong to the returned buffer.
 */

/**
 * @param {Blob} blob
 * @returns {Promise<AudioBuffer>}
 */
export const decodeBlob = async (blob) => {
  const Context = globalThis.OfflineAudioContext;
  const context = new Context(1, 1, 48000);
  return await context.decodeAudioData(await blob.arrayBuffer());
};
