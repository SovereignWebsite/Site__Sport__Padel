/* Find players in a video frame, on this device: MediaPipe's pose landmarker (Google, Apache-2.0), loaded
   from the studio's media vault (see vault.js) only when a coach asks. Nothing about the video is sent anywhere. */
(function () {
  'use strict';
  let ready = null;
  function load(onProgress) {
    if (ready) return ready;
    ready = (async () => {
      const v = await Padel.vault.open('/studio/data/media-vault.json');
      const sizes = v.manifest.files; const total = ['models/mediapipe/vision_bundle.mjs', 'models/mediapipe/wasm/vision_wasm_internal.js', 'models/mediapipe/wasm/vision_wasm_internal.wasm', 'models/mediapipe/pose_landmarker_lite.task'].reduce((n, p) => n + sizes[p].size, 0);
      const got = {}; const prog = (p) => (d) => { got[p] = d; if (onProgress) onProgress(Object.values(got).reduce((a, b) => a + b, 0), total); };
      const [bundle, loader, wasm, model] = await Promise.all([
        v.url('models/mediapipe/vision_bundle.mjs', 'text/javascript', prog('b')),
        v.url('models/mediapipe/wasm/vision_wasm_internal.js', 'text/javascript', prog('l')),
        v.url('models/mediapipe/wasm/vision_wasm_internal.wasm', 'application/wasm', prog('w')),
        v.get('models/mediapipe/pose_landmarker_lite.task', prog('m'))]);
      const mp = await import(bundle);
      const fileset = { wasmLoaderPath: loader, wasmBinaryPath: wasm };
      const make = (delegate) => mp.PoseLandmarker.createFromOptions(fileset, { baseOptions: { modelAssetBuffer: model, delegate }, runningMode: 'IMAGE', numPoses: 4, minPoseDetectionConfidence: 0.3, minPosePresenceConfidence: 0.3 });
      try { return await make('GPU'); } catch (e) { return make('CPU'); }
    })();
    ready.catch(() => { ready = null; });
    return ready;
  }
  // Poses in a frame: each with its 33 landmarks (0..1 of the frame) and its feet (between the heels).
  // Players in a match video are small, so with a region (the mapped court, [x0, y0, x1, y1] in 0..1) the frame is cut
  // into overlapping tiles, each enlarged before the model sees it, and the poses found are put back in frame terms.
  const tileCanvas = document.createElement('canvas'); const tctx = tileCanvas.getContext('2d', { willReadFrequently: true });
  function fromResult(r, ox, oy, sx, sy) {
    return (r.landmarks || []).map((l) => { const L = l.map((p) => [ox + p.x * sx, oy + p.y * sy, p.visibility || 0]); return { landmarks: L, feet: [(L[29][0] + L[30][0]) / 2, Math.max(L[29][1], L[30][1])] }; });
  }
  async function detect(source, region) {
    const lm = await load();
    if (!region) return fromResult(lm.detect(source), 0, 0, 1, 1);
    const W = source.videoWidth || source.width, H = source.videoHeight || source.height;
    const [x0, y0, x1, y1] = region, cols = Math.max(2, Math.round(((x1 - x0) * W) / 330)), rows = Math.max(2, Math.round(((y1 - y0) * H) / 260)), ov = 0.3;
    const tw = (x1 - x0) / (cols - (cols - 1) * ov), th = (y1 - y0) / (rows - (rows - 1) * ov);
    let all = [];
    for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) {
      const tx = x0 + c * tw * (1 - ov), ty = y0 + r * th * (1 - ov);
      const pw = tw * W, ph = th * H, k = Math.min(4, 512 / Math.max(pw, ph)) || 1;
      tileCanvas.width = Math.round(pw * k); tileCanvas.height = Math.round(ph * k);
      tctx.drawImage(source, tx * W, ty * H, pw, ph, 0, 0, tileCanvas.width, tileCanvas.height);
      all = all.concat(fromResult(lm.detect(tileCanvas), tx, ty, tw, th));
    }
    // the same person seen in two tiles: keep one (feet closer than 4% of the frame)
    const out = [];
    for (const p of all) if (!out.some((q) => Math.hypot(q.feet[0] - p.feet[0], (q.feet[1] - p.feet[1]) * (H / W)) < 0.04)) out.push(p);
    return out;
  }
  // The skeleton's bones, by landmark index.
  const BONES = [[11, 12], [11, 13], [13, 15], [12, 14], [14, 16], [11, 23], [12, 24], [23, 24], [23, 25], [25, 27], [24, 26], [26, 28], [27, 29], [28, 30], [0, 11], [0, 12]];
  window.Padel.pose = { load, detect, BONES };
})();
