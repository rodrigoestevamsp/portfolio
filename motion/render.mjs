// Render a motion scene to MP4, frame by frame, with headless Chrome (DevTools protocol) + ffmpeg.
// Usage: bun motion/render.mjs <scene dir> <out basename> [fps=30] [seconds=scene DURATION]
// Needs Chrome started with --remote-debugging-port=9333 --allow-file-access-from-files.
// Output: <out>.mp4 (scene's window.SIZE, default 2560x1440), <out>-mobile.mp4 (half width) and <out>-poster.jpg, next to <out>.
import { mkdirSync, rmSync, existsSync } from 'fs'
import { resolve, dirname, basename } from 'path'

const [sceneDir, outBase, fpsArg, secArg] = process.argv.slice(2)
const fps = +(fpsArg || 30)
const scene = 'file://' + resolve(sceneDir, 'scene.html')
const frames = resolve(import.meta.dir, 'build', basename(resolve(outBase)))
rmSync(frames, { recursive: true, force: true }); mkdirSync(frames, { recursive: true })
mkdirSync(dirname(resolve(outBase)), { recursive: true })

// Own tab per render, so several scenes can render at the same time
const tab = await (await fetch('http://127.0.0.1:9333/json/new?about:blank', { method: 'PUT' })).json()
const ws = new WebSocket(tab.webSocketDebuggerUrl)
await new Promise(r => (ws.onopen = r))
let id = 0; const pending = new Map()
ws.onmessage = e => { const m = JSON.parse(e.data); pending.get(m.id)?.(m); pending.delete(m.id) }
const send = (method, params = {}) => new Promise(r => { pending.set(++id, r); ws.send(JSON.stringify({ id, method, params })) })
const ev = async expr => (await send('Runtime.evaluate', { expression: expr, awaitPromise: true, returnByValue: true })).result?.result?.value

await send('Emulation.setDeviceMetricsOverride', { width: 2560, height: 1440, deviceScaleFactor: 1, mobile: false })
await send('Page.navigate', { url: scene })
await Bun.sleep(1500)
await ev('window.ready')
const size = (await ev('window.SIZE')) || { w: 2560, h: 1440 }
await send('Emulation.setDeviceMetricsOverride', { width: size.w, height: size.h, deviceScaleFactor: 1, mobile: false })
const seconds = +(secArg || await ev('window.DURATION'))
const total = Math.round(seconds * fps)
const posterAt = await ev('window.POSTER')                            // seconds; default: first frame
console.log(`rendering ${total} frames @ ${fps}fps`)
for (let f = 0; f < total; f++) {
  await ev(`setTime(${f / fps})`)
  await ev('new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r)))')
  const shot = await send('Page.captureScreenshot', { format: 'png', optimizeForSpeed: true })
  await Bun.write(`${frames}/${String(f).padStart(5, '0')}.png`, Buffer.from(shot.result.data, 'base64'))
  if (f % 60 === 0) console.log(f)
}
ws.close()
await fetch(`http://127.0.0.1:9333/json/close/${tab.id}`)

const ff = (...a) => { const p = Bun.spawnSync(['ffmpeg', '-y', '-loglevel', 'error', ...a]); if (p.exitCode) throw new Error(p.stderr.toString()) }
const input = ['-framerate', String(fps), '-i', `${frames}/%05d.png`]
// BT.709 matrix with the sRGB curve, and say so in the file: untagged video shows the wrong colours in browsers
const bt709 = 'scale=out_color_matrix=bt709:out_range=tv'
const h264 = ['-colorspace', 'bt709', '-color_primaries', 'bt709', '-color_trc', 'iec61966-2-1', '-color_range', 'tv', '-c:v', 'libx264', '-preset', 'slow', '-pix_fmt', 'yuv420p', '-movflags', '+faststart', '-an']
ff(...input, '-vf', bt709, ...h264, '-crf', '22', '-tune', 'animation', `${outBase}.mp4`)
ff(...input, '-vf', `scale=${Math.round(size.w / 2 / 2) * 2}:-2:flags=lanczos:out_color_matrix=bt709:out_range=tv`, ...h264, '-crf', '24', `${outBase}-mobile.mp4`)
const poster = Math.round((posterAt || 0) * fps)
ff('-i', `${frames}/${String(poster).padStart(5, '0')}.png`, '-q:v', '3', `${outBase}-poster.jpg`)
console.log('done', outBase)
