// Penjahit Bayangan — entry for make.fun "Cerita Pendek Terbaik untuk Animasi AI".
// Writes one short story (964 chars) to entry.txt in the harness output dir.
import { writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const story = `Di kota tempat bayangan bisa robek, Nara menjahit bayangan orang-orang yang patah hati — dengan benang emas, di bawah lampu minyak, sementara bayangan pasiennya gemetar di dinding. Bayangannya sendiri robek sejak lama; ia menyematnya dengan peniti dan tidak pernah menyentuhnya. Suatu malam datang lelaki tua membawa bayangan yang robek tepat di dada, berdenyut seperti luka, dan dua cangkir teh — satu untuk dirinya, satu ia letakkan di lantai tempat bayangannya jatuh. Nara mulai menjahit, tapi jarumnya patah dua. "Bayangan ini menolak," bisiknya. Lelaki tua itu mengangguk: "Di situ istriku dulu bersandar setiap sore." Nara tidak menutup robeknya. Ia membordir tepinya dengan benang emas menjadi jendela kecil, lengkap dengan tirai. Setiap sore, cahaya lewat jendela di bayangannya membentuk siluet perempuan yang melambai, dan lelaki tua itu selalu melambai balik. Malam itu, untuk pertama kali, Nara melepas peniti bayangannya — dan mulai membordir tepinya.`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), story, "utf8");
