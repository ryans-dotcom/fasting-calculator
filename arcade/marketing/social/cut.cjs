// Joins filmed takes into one clean vertical 720x1280 video for X: gameplay only.
//   node cut.cjs <takes folder> <output folder> [game]
const { execFileSync } = require('child_process'), fs = require('fs'), path = require('path')
const [film, out, only] = process.argv.slice(2); fs.mkdirSync(out, { recursive: true })
for (const c of JSON.parse(fs.readFileSync(path.join(__dirname, 'clips.json'))).filter((c) => !only || c.slug === only)) {
  const n = c.cuts.length, v = path.join(out, `${c.slug}.mp4`)
  const g = c.cuts.map(([, a, b, speed = 1], i) => `[${i}]trim=${a}:${b},setpts=(PTS-STARTPTS)/${speed},fps=30,scale=720:1280,setsar=1[c${i}]`).join(';') + `;${c.cuts.map((_, i) => `[c${i}]`).join('')}concat=n=${n},format=yuv420p[v]`
  execFileSync('ffmpeg', ['-y', '-loglevel', 'error', ...c.cuts.flatMap(([f]) => ['-i', path.join(film, f + '.mp4')]), '-f', 'lavfi', '-i', 'anullsrc=r=44100:cl=stereo', '-filter_complex', g, '-map', '[v]', '-map', `${n}:a`, '-c:v', 'libx264', '-profile:v', 'high', '-crf', '18', '-preset', 'slow', '-r', '30', '-c:a', 'aac', '-shortest', '-movflags', '+faststart', v], { stdio: 'inherit' })
  console.log(c.slug, execFileSync('ffprobe', ['-v', 'error', '-show_entries', 'stream=width,height,codec_name:format=duration,size', '-of', 'csv=p=0', v]).toString().trim().replace(/\n/g, ' '))
}
