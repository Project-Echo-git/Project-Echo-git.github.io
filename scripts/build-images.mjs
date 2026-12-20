// Turns every picture in media/ into WebP files in several widths, and writes
// src/generated/images.json so the site knows each picture's size.
// Runs automatically before `npm start`, `npm test` and `npm run build`.
import {mkdir, readdir, rm, stat, writeFile} from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const SOURCE = 'media';
const OUTPUT = 'static/img/gen';
const MANIFEST = 'src/generated/images.json';
const PHOTO_WIDTHS = [480, 960, 1440, 1920, 2880, 3840];
const LOGO_WIDTHS = [240, 480];
const TEAM_WIDTHS = [200, 400];

const files = (await readdir(SOURCE, {recursive: true}))
  .filter((file) => /\.(jpe?g|png|webp)$/i.test(file))
  .map((file) => file.split(path.sep).join('/'))
  .sort();

async function isFresh(output, source) {
  try {
    return (await stat(output)).mtimeMs >= (await stat(source)).mtimeMs;
  } catch {
    return false;
  }
}

async function convert(file) {
  const source = path.join(SOURCE, file);
  const folder = file.split('/')[0];
  const isLogo = folder === 'partners' || folder === 'logos';
  const isPortrait = folder === 'team';

  const {autoOrient} = await sharp(source).metadata();
  let {width, height} = autoOrient;
  if (isPortrait) width = height = Math.min(width, height);

  const wanted = isPortrait ? TEAM_WIDTHS : isLogo ? LOGO_WIDTHS : PHOTO_WIDTHS;
  const widths = wanted.filter((w) => w < width);
  if (widths.length < wanted.length) widths.push(width);

  await mkdir(path.join(OUTPUT, path.dirname(file)), {recursive: true});
  await Promise.all(
    widths.map(async (w) => {
      const output = path.join(OUTPUT, `${file}-${w}.webp`);
      if (await isFresh(output, source)) return;
      let image = sharp(source).rotate();
      image = isPortrait
        ? image.resize(w, w, {fit: 'cover', position: 'attention'})
        : image.resize(w);
      await image.webp(isLogo ? {quality: 92} : {quality: 78}).toFile(output);
    }),
  );
  return [file, {width, height, widths}];
}

// Start clean when asked, so pictures removed from media/ do not linger.
if (process.argv.includes('--clean')) await rm(OUTPUT, {recursive: true, force: true});

const manifest = Object.fromEntries(await Promise.all(files.map(convert)));
await sharp(path.join(SOURCE, 'hero/echo-2-wide.jpg'))
  .resize(1200, 630, {fit: 'cover', position: 'right'})
  .jpeg({quality: 82})
  .toFile(path.join(OUTPUT, 'social-card.jpg'));

await mkdir(path.dirname(MANIFEST), {recursive: true});
await writeFile(MANIFEST, JSON.stringify(manifest, null, 2) + '\n');
console.log(`Prepared ${files.length} pictures.`);
