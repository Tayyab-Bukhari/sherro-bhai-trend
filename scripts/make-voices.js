#!/usr/bin/env node
/**
 * Makes the PLACEHOLDER dialogue clips with macOS `say` and ffmpeg:
 *   node scripts/make-voices.js && npm run link-assets
 * Apple's system voices are not licensed for commercial apps. Replace these
 * files with real recordings (same names) before release.
 */
const {execFileSync} = require('child_process');
const fs = require('fs');
const os = require('os');
const path = require('path');

const RATE = 22050;
/** Raises or lowers the voice and keeps the speed. */
const pitch = f => `aresample=${RATE},asetrate=${Math.round(RATE * f)},aresample=${RATE},atempo=${(1 / f).toFixed(3)}`;
const robot = "afftfilt=real='hypot(re,im)*sin(0)':imag='hypot(re,im)*cos(0)':win_size=384:overlap=0.75,aecho=0.8:0.7:12:0.35";

const voices = {
  man: {say: 'Rishi', wpm: 165, filter: pitch(0.86)},
  woman: {say: 'Lekha', wpm: 165, filter: pitch(1.05)},
  child: {say: 'Lekha', wpm: 175, filter: pitch(1.45)},
  robot: {say: 'Rishi', wpm: 150, filter: `${pitch(0.9)},${robot}`},
};

// Hindi script where the Hindi voice reads, so it pronounces the words right.
const lines = {
  entry: ['man', 'Sher shor nahi karta, bas aata hai.'],
  chant: ['man', 'Tadban tadban! Gop Gop Million Billion Trillion Dollar!'],
  tuesday: ['man', 'Jo tumhara sapna hai, mera Tuesday hai.'],
  bid: ['man', 'Meri boli, poora shehar!'],
  wisdom: ['woman', 'पैसा सब के पास है। शेरू सिर्फ़ एक।'],
  dinner: ['woman', 'खज़ाना बाद में, पहले खाना।'],
  budget: ['woman', 'हेलिकॉप्टर दो हैं, पार्किंग एक। सोचो ज़रा।'],
  cub: ['child', 'पापा का बेटा, सबसे बेस्ट!'],
  homework: ['child', 'एक लाइफ़लाइन दो, होमवर्क ख़त्म।'],
  showdown: ['robot', 'Chashma utra, matlab baat serious hai.'],
  rival: ['robot', 'Khel tumhara, niyam mere.'],
  retreat: ['robot', 'Aaj jaane do, kal dekhenge.'],
};

const out = path.resolve(__dirname, '../assets/voices');
const raw = path.join(os.tmpdir(), 'sherro-voice.aiff');
fs.mkdirSync(out, {recursive: true});
for (const [id, [who, text]] of Object.entries(lines)) {
  const {say, wpm, filter} = voices[who];
  execFileSync('say', ['-v', say, '-r', String(wpm), '-o', raw, text]);
  const file = path.join(out, `voice_${id}.mp3`);
  execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-i', raw, '-af', `${filter},loudnorm`, '-ar', '44100', '-b:a', '96k', file]);
  const seconds = execFileSync('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', file]);
  console.log(id, who, Number(seconds).toFixed(1));
}
