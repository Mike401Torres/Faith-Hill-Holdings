import { writeFile } from 'node:fs/promises';
import sharp from 'sharp';

// Geometric letterforms stay crisp without relying on installed fonts.
const letters = '<path d="M0 0h44v12H14v29h25v12H14v43H0z M57 0h14v40h27V0h14v96H98V53H71v43H57z M125 0h14v40h27V0h14v96h-14V53h-27v43h-14z"/>';
const mark = `<svg xmlns="http://www.w3.org/2000/svg" width="256" height="256" viewBox="0 0 256 256"><rect width="256" height="256" rx="32" fill="#102b25"/><g fill="#d6b56d" transform="translate(29 75) scale(1.1)">${letters}</g></svg>`;
await writeFile('public/brand/fhh-monogram.svg', mark);
for (const [file, size] of [['app/icon.png',512], ['app/apple-icon.png',180]]) {
  await sharp(Buffer.from(mark)).resize(size,size).png().toFile(file);
}
const sizes = [16,32,48];
const images = await Promise.all(sizes.map(size => sharp(Buffer.from(mark)).resize(size,size).png().toBuffer()));
const header = Buffer.alloc(6 + images.length * 16);
header.writeUInt16LE(1,2); header.writeUInt16LE(images.length,4);
let offset = header.length;
images.forEach((data,i) => {
  const pos = 6+i*16;
  header[pos]=sizes[i]; header[pos+1]=sizes[i];
  header.writeUInt16LE(1,pos+4); header.writeUInt16LE(32,pos+6);
  header.writeUInt32LE(data.length,pos+8); header.writeUInt32LE(offset,pos+12);
  offset += data.length;
});
await writeFile('app/favicon.ico',Buffer.concat([header,...images]));
const banner = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
<rect width="1200" height="630" fill="#102b25"/>
<rect x="28" y="28" width="1144" height="574" rx="2" fill="none" stroke="#d6b56d" stroke-opacity=".45"/>
<path d="M72 465h1056" stroke="#d6b56d" stroke-opacity=".4"/>
<g fill="#d6b56d" transform="translate(72 111) scale(1.25)">${letters}</g>
<text x="72" y="321" fill="#f7f3e9" font-family="Georgia, serif" font-size="61">Faith Hill Holdings LLC</text>
<text x="76" y="383" fill="#d6b56d" font-family="Arial, sans-serif" font-size="19" letter-spacing="3">ROOTED IN CENTRAL MAINE</text>
<text x="72" y="517" fill="#f7f3e9" font-family="Arial, sans-serif" font-size="23">Affordable housing · Commercial space · Local investment</text>
<text x="72" y="556" fill="#c0ccc4" font-family="Arial, sans-serif" font-size="20">Winslow &amp; Central Maine</text>
</svg>`;
await sharp(Buffer.from(banner)).png().toFile('public/brand/social-preview.png');
