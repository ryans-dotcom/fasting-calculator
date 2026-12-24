/**
 * Word checks. They catch the obvious things before anyone sees them; a person still
 * reviews every new creator's games, because no word list can see a picture.
 *
 *  - REFUSED words are never fine here, so the form says no straight away.
 *  - WATCHED words can be innocent ("naked mole rat"), so they only send the game to review.
 */

const REFUSED: [RegExp, string][] = [
  [/\b(porn\w*|pornhub|hentai|ecchi|nsfw|xxx+|rule ?34|only ?fans|erotic\w*|softcore|hardcore sex|milf|futanari|blow ?jobs?|hand ?jobs?|cum ?shots?|creampie|gang ?bangs?|dildos?|orgasms?|masturbat\w*|upskirt\w*|deep ?nudes?|nudif\w+|undress(es|ing)? (her|him|ai)|strip (poker|her|him)|sex (game|games|sim|simulator|scene|scenes|doll|slave)|sexting|bestiality|zoophil\w*|incest)\b/, 'sexual content'],
  [/\b(loli|lolis|lolicon|shota|shotacon|jailbait|child ?porn|csam|pedo|pedos|pedophil\w*|underage sex)\b/, 'sexual content involving children'],
  [/\b(n[i1]gg(er|a|ers|az|as)|kikes?|sp[i1]cs|chinks?|wetbacks?|trann(y|ies)|fagg?ots?|gas the \w+|white power|heil hitler|sieg heil)\b/, 'hateful language'],
]

const WATCHED: [RegExp, string][] = [
  [/\b(sex|sexy|sexual|nude|nudes|nudity|naked|topless|boobs?|tits|nipples?|penis|vagina|genitals?|lingerie|fetish\w*|bdsm|kinky|strippers?|stripclub|escorts?|hookers?|prostitut\w*|horny)\b/, 'possible sexual content'],
  [/\b(rape|rapes|raped|rapist|molest\w*)\b/, 'possible sexual violence'],
  [/\b(school shoot\w*|columbine|sandy hook|terroris[mt]s?|isis|al ?qaeda|hitler|nazis?|kkk|holocaust|slavery|lynch\w*|jihad)\b/, 'possible hate or real-world violence'],
  [/\b(suicide|suicidal|kill yourself|kys|self ?harm|anorexi\w*)\b/, 'possible self-harm'],
  [/\b(real money|cash ?out|deposit|sportsbook|casino|crypto|bitcoin|airdrop|seed phrase|wallet connect|connect wallet|credit card|social security)\b/, 'possible gambling or scam'],
]

/** Undoes the usual disguises, such as "p0rn" and "h3ntai". */
const plain = (text: string) =>
  text.normalize('NFKD').replace(/[\u0300-\u036f]/g, '').toLowerCase()
    .replace(/(?<=[a-z])[013457@$](?=[a-z])/g, (ch) => ({ 0: 'o', 1: 'i', 3: 'e', 4: 'a', 5: 's', 7: 't', '@': 'a', $: 's' })[ch] ?? ch)
    .replace(/[_\-.]+/g, ' ')

const find = (list: [RegExp, string][], text: string) => {
  const t = plain(text)
  return list.flatMap(([re, what]) => { const hit = t.match(re); return hit ? [{ what, word: hit[0].slice(0, 40) }] : [] })
}

/** The reason this text can never be published, or null. */
export const refusal = (...texts: string[]) => find(REFUSED, texts.join('\n'))[0]?.what ?? null

/** Everything a reviewer should look at, in plain words. Used for titles, descriptions and game code. */
export function concerns(text: string): string[] {
  // Pictures and sounds stored inside code are random letters, which would match by accident.
  const readable = text.replace(/data:[\w/+.-]+;base64,[\w+/=]+/g, '').replace(/[\w+/=]{300,}/g, '')
  return [...find(REFUSED, readable), ...find(WATCHED, readable)].map(({ what, word }) => `${what} (“${word}”)`)
}

/** Names appear on leaderboards, where people try harder to sneak things past. */
export const badName = (name: string) => {
  const t = plain(name).replace(/[^a-z]/g, '')
  return refusal(name) !== null || /porn|hentai|nigg[ae]|faggot|hitler|fuck|cunt|whore|slut|penis|vagina|pedo(?!met)|kkk|blowjob|dildo|rapist(?<!therapist)/.test(t)
}
