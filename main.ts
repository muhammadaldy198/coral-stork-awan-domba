// Coral-stork entry: one short animated story, written to the output file.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Krem si berkaki tiga membawa bunyi penuntun pulang di perutnya.
const story = `Penggembala Awan-Domba

Nara (10) menggiring dua belas awan-domba dari atap bertongkat bambu berujung sendok. Satu tersangkut cerobong, hujan hanya di dapur tetangga. Kawanan harus tiba di sawah neneknya sebelum bel sekolah, atau padinya layu semusim.

Krem, domba terkecil berkaki tiga pemberian nenek, menelan loncengnya. Tiap melompat perutnya berbunyi ting; kawanan ikut melompat. Langit pasar menghitam, lapak ditutup daun pisang.

Nara memanjat tali jemuran meraih Krem, tapi angin mendorong kawanan ke menara jam. Jarum panjang menusuk perut awan terbesar—plop! Hujan es sekelereng menghantam genteng.

Nara mengikat syalnya jadi parasut Krem, meniup sendok tongkatnya seperti peluit. Ting-ting dari perut Krem menjawab. Kawanan berbalik mengikuti bunyi itu, turun ke sawah kering belakang sekolah.

Di pematang nenek melambai bercaping. Krem mendarat di pangkuan Nara, memuntahkan loncengnya. Sebelas domba mencair jadi hujan hangat; Krem sekecil kapas tertidur, tetap berkaki tiga.`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), story + "\n", "utf8");
console.log(`wrote ${story.length} characters to ${join(outDir, "entry.txt")}`);
