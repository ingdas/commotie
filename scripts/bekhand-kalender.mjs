// Haalt de publieke voorstellingen uit Bekhand (het beheerplatform van Commotie) en schrijft data/voorstellingen.js.
// Voorstellingen toevoegen of aanpassen doe je dus in Bekhand (optreden → blok "Website"), niet meer in dit bestand.
// Gebruik: node scripts/bekhand-kalender.mjs   (BEKHAND_URL overschrijft de bron)
import { readFile, writeFile } from 'node:fs/promises';

const BRON = process.env.BEKHAND_URL || 'https://start.klanke.be/bekhand/website/voorstellingen.json';
const DOEL = new URL('../data/voorstellingen.js', import.meta.url);

const res = await fetch(BRON, { signal: AbortSignal.timeout(30000) });
if (!res.ok) throw new Error(`Bekhand antwoordt ${res.status}; kalender niet aangepast.`);
const lijst = await res.json();

// Veiligheidsnet: bij een lege of vreemde lijst de bestaande kalender niet overschrijven.
if (!Array.isArray(lijst) || lijst.length === 0) throw new Error('Lege lijst van Bekhand; kalender niet aangepast.');
for (const v of lijst) {
  if (typeof v.id !== 'string' || !/^[a-z0-9-]+$/.test(v.id)) throw new Error('Ongeldige id: ' + JSON.stringify(v.id));
  if (typeof v.titel !== 'string' || !v.titel) throw new Error('Voorstelling zonder titel: ' + v.id);
  if (!/^\d{4}-\d{2}-\d{2}$/.test(v.datum || '')) throw new Error('Ongeldige datum: ' + v.id);
  if (v.tijd && !/^\d{2}:\d{2}$/.test(v.tijd)) throw new Error('Ongeldig uur: ' + v.id);
  for (const k of ['titel', 'locatie', 'stad', 'adres', 'duur']) if (/[<>]/.test(v[k] || '')) throw new Error(`HTML in ${k}: ${v.id}`);
  if ((v.tekst || []).some((p) => /[<>]/.test(p))) throw new Error('HTML in tekst: ' + v.id);
  for (const k of ['tickets', 'afbeelding']) if (v[k] && !/^(https:\/\/|images\/)/.test(v[k])) throw new Error(`Ongeldige ${k}: ${v.id}`);
}

const inhoud = '// Dit bestand wordt automatisch bijgewerkt vanuit Bekhand (zie scripts/bekhand-kalender.mjs).\n'
  + '// Aanpassingen hier worden overschreven: pas de voorstelling aan in Bekhand.\n'
  + 'const VOORSTELLINGEN = ' + JSON.stringify(lijst, null, 2) + ';\n';
const oud = await readFile(DOEL, 'utf8').catch(() => '');
if (oud === inhoud) {
  console.log('Kalender ongewijzigd.');
} else {
  await writeFile(DOEL, inhoud);
  console.log(`Kalender bijgewerkt: ${lijst.length} voorstellingen.`);
}
