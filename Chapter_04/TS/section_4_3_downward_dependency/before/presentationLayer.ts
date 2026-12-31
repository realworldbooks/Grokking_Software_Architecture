/**
 * A fake UI layer class to illustrate the bad dependency.
 */
class PresentationLayer {
  static instance = new PresentationLayer();

  updateStatusLabel(text: string) {
    console.log(`[UI UPDATE]: ${text}`);
  }
}

export default PresentationLayer;
