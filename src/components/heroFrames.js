// Keep the compressed WebPs for repeat visits, but decode only a moving window.
export const frameUrl = index => `/frames/hero-tour-${String(index).padStart(3, '0')}.webp?v=2`

export function createFrameCache(stops, requestPaint) {
  const controller = new AbortController()
  const blobs = new Map()
  const decoded = new Map()
  const fetching = new Set()
  const decoding = new Set()
  const failures = new Map()
  const last = stops.at(-1)
  let wanted = []
  let preload = []
  let previousShot = -1

  async function download(index) {
    fetching.add(index)
    try {
      const response = await fetch(frameUrl(index), { signal: controller.signal })
      if (!response.ok) throw new Error(response.statusText)
      blobs.set(index, await response.blob())
    } catch {
      failures.set(index, (failures.get(index) || 0) + 1)
    } finally {
      fetching.delete(index)
      pump()
    }
  }

  async function decode(index) {
    decoding.add(index)
    try {
      const bitmap = await createImageBitmap(blobs.get(index))
      if (controller.signal.aborted || !wanted.includes(index)) {
        bitmap.close()
        return
      }
      decoded.set(index, bitmap)
      requestPaint()
    } catch {
      blobs.delete(index)
      failures.set(index, (failures.get(index) || 0) + 1)
    } finally {
      decoding.delete(index)
      pump()
    }
  }

  function pump() {
    if (controller.signal.aborted) return
    for (const index of wanted) {
      if (decoding.size >= 3) break
      if (blobs.has(index) && !decoded.has(index) && !decoding.has(index)) decode(index)
    }
    for (const queue of [wanted, preload]) {
      for (const index of queue) {
        if (fetching.size >= 6) return
        if (!blobs.has(index) && !fetching.has(index) && !(failures.get(index) >= 2)) download(index)
      }
    }
  }

  function prepare(frame, direction) {
    const shot = stops.findLastIndex(stop => stop <= frame)
    const next = stops[shot + 1] ?? last
    const previous = stops[shot - 1] ?? 0
    if (shot !== previousShot) {
      previousShot = shot
      // Load the upcoming frames in playback order before filling the reverse path.
      preload = []
      // Spread the first downloads across the shot so fast scrolling has coverage.
      for (let i = frame + 3; i <= next; i += 3) preload.push(i)
      for (let i = frame + 1; i <= next; i++) preload.push(i)
      for (let i = frame - 1; i >= previous; i--) preload.push(i)
    }
    const priority = [frame, frame + direction, frame + 2 * direction, stops[shot], next, previous]
    // Prioritize adjacent frames for immediate changes of direction.
    priority.splice(1, 0, frame - direction)
    // Decode the rapid bonnet movement while either adjacent label is on screen.
    if (frame >= 115 && frame <= 164) {
      for (let i = 133; i <= 146; i++) priority.push(i)
    }
    for (let offset = 1; offset <= 14; offset++) {
      priority.push(frame + offset * direction)
      if (offset <= 7) priority.push(frame - offset * direction)
    }
    wanted = [...new Set(priority.filter(i => i >= 0 && i <= last))]
    for (const [index, bitmap] of decoded) {
      if (wanted.includes(index)) continue
      bitmap.close()
      decoded.delete(index)
    }
    pump()
  }

  function sample(position, painted) {
    if (decoded.has(position)) return { index: position, image: decoded.get(position) }
    // Late decodes must never overshoot the playhead and then jump back.
    let best = painted
    for (const index of decoded.keys()) {
      if (index < Math.min(painted, position) || index > Math.max(painted, position)) continue
      if (Math.abs(position - index) < Math.abs(position - best)) best = index
    }
    return { index: best, image: decoded.get(best) }
  }

  function dispose() {
    controller.abort()
    for (const bitmap of decoded.values()) bitmap.close()
    decoded.clear()
    blobs.clear()
  }

  return { prepare, sample, dispose }
}
