// Records frames of a scene for an animated preview: node clip.cjs scene level start frames WxH dir
const { spawnSync } = require('child_process');
const [scene, level, start, frames, size, dir] = process.argv.slice(2);
process.env.CLIP_FRAMES = frames; process.env.CLIP_DIR = dir;
process.exit(spawnSync(process.execPath, [require('path').join(__dirname, 'shots.cjs'), `${scene}:${level}:${start}:${size}:${dir}/last.png`], { stdio: 'inherit', env: process.env }).status);
