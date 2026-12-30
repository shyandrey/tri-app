import test from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs/promises'
import {createHash} from 'node:crypto'
import {createServer} from 'vite'
import {buildStandings, parseFreshTop10, fixtureUrl, liveFixtureUrl, serialize} from './prepare-t100-standings.mjs'

const approved = JSON.parse(await fs.readFile(fixtureUrl, 'utf8'))
const registry = Object.fromEntries(await Promise.all(approved.tables.map(async t => [t.file, JSON.parse(await fs.readFile(`src/data/officialStandings/t100/${t.file}`, 'utf8'))])))
const live = JSON.parse(await fs.readFile(liveFixtureUrl, 'utf8'))
const historicalDubai = buildStandings(approved,live)
const norm = s => s.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase().replace(/[^a-z0-9]/g, '')

test('six tables, sixty exact approved rows, ranks/order/ties and provenance preserved', () => {
  assert.equal(Object.keys(registry).length, 6)
  assert.equal(Object.values(registry).flatMap(t => t.rows).length, 60)
  for (const t of approved.tables) {
    const got = t.seasonYear===2026 ? buildStandings(approved)[t.file] : registry[t.file]
    assert.deepEqual(got.rows.map(r => [r.officialRank, r.athleteName, r.nationality, r.nationalityNormalized, r.officialPoints, r.athleteId]), t.rows)
    assert.equal(new Set(got.rows.map(r => r.athleteId)).size, 10)
    assert.deepEqual(got.rows.map(r => r.officialRank), [1,2,3,4,5,6,7,8,9,10])
    assert.equal(got.seasonStatus, t.seasonYear === 2026 ? 'LIVE' : 'HISTORICAL_FINAL_PENDING_CONFIRMATION')
    assert.equal(got.provenance.candidateSha256, t.candidateSha256)
    assert.equal(got.coverage, 'TOP_10_ONLY')
    for (const r of got.rows) {
      assert.equal(r.sourceUrl, t.sourceUrl)
      assert.equal(r.sourceObservedAt, null)
      assert.equal(r.verifiedAt, t.verifiedAt)
      assert.equal(r.provenance.screenshotSha256, t.sourceScreenshot.sha256)
      assert.equal(r.provenance.screenshotPath, t.sourceScreenshot.file)
      assert.deepEqual(r.provenance.ownerApprovedCorrection, t.corrections[String(r.officialRank)])
    }
  }
})

test('offline deterministic replay exactly reproduces checked-in registry without input mutation', async () => {
  const original = serialize(approved)
  const first = buildStandings(approved,live), second = buildStandings(approved,live)
  assert.deepEqual(first, second)
  assert.equal(serialize(approved), original)
  for (const [file, value] of Object.entries(first)) {
    if(file.startsWith('2026')) assert.equal(createHash('sha256').update(serialize(value)).digest('hex'), file.includes('men')&&!file.includes('women')?'832aaf6c24a60ade8b49ce507cdb5ccfd59c565dc5808732eb3376311bbc8d84':'8567e7263f3f0bdba8fc43b080b9323e902950ebb55da1841dcbbb1f7001ed8f')
    else assert.equal(serialize(value),await fs.readFile(`src/data/officialStandings/t100/${file}`,'utf8'))
  }
})

test('sixty identities match current catalog, approved PTO URLs, nationality and gender', async () => {
  const mappings = JSON.parse(await fs.readFile('src/data/athletes/ptoProfileMappings.json', 'utf8')).mappings
  const server = await createServer({server: {middlewareMode: true, hmr: false, watch: null}, appType: 'custom', logLevel: 'silent'})
  try {
    const d = await server.ssrLoadModule('/src/sports/data.ts')
    assert.equal(new Set(d.athletes.map(a => a.id)).size, 1170)
    assert.equal(d.linkedRaceResults.length, 4676)
    const seenNames = new Map()
    for (const t of Object.values(registry)) for (const r of t.rows) {
      const athlete = d.athletes.find(a => a.id === r.athleteId)
      const mapping = mappings.find(m => m.id === r.athleteId)
      assert.ok(athlete && mapping)
      assert.equal(norm(athlete.nameEn), norm(r.athleteName))
      assert.equal(norm(mapping.name), norm(r.athleteName))
      assert.equal(mapping.approvedBy, 'owner')
      assert.equal(athlete.countryCode, r.nationalityNormalized)
      assert.equal(athlete.gender, t.gender)
      assert.ok(d.linkedRaceResults.some(x => x.athleteId === r.athleteId))
      if (seenNames.has(r.athleteName)) assert.equal(seenNames.get(r.athleteName), r.athleteId)
      seenNames.set(r.athleteName, r.athleteId)
    }
  } finally {await server.close()}
})

test('regressions: corrected athletes, points, closed rows and ties', () => {
  const a = registry['2024-men.json'].rows, b = registry['2025-men.json'].rows
  assert.deepEqual([a[5].athleteId,a[5].officialPoints], [22,90])
  assert.deepEqual([b[6].athleteId,b[7].athleteId,b[7].officialPoints,b[8].athleteId,b[9].athleteId,b[9].officialPoints], [13,9,106,12,16,90])
  assert.deepEqual(b.slice(0,2).map(r => [r.athleteId,r.officialPoints]), [[3,195],[4,150]])
  assert.deepEqual(a.slice(7,9).map(r => [r.officialRank,r.officialPoints]), [[8,83],[9,83]])
  assert.equal(historicalDubai['2026-men.json'].rows[5].athleteId, 4)
})

for (const [label, mutate] of [
  ['duplicate table', x => {x.tables[1] = structuredClone(x.tables[0])}],
  ['duplicate athlete', x => {x.tables[0].rows[1][5] = x.tables[0].rows[0][5]}],
  ['invalid rank', x => {x.tables[0].rows[0][0] = 2}],
  ['invented FINAL', x => {x.tables[0].seasonStatus = 'FINAL'}],
  ['cross-season conflict', x => {x.tables[2].rows[5][1] = 'Wrong Name'}],
]) test(`rejects ${label}`, () => {const x = structuredClone(approved); mutate(x); assert.throws(() => buildStandings(x))})

test('live TOP10 exactly matches official HTML ranks, names, points, flags and profile links',async()=>{
 for(const t of live.tables){
  const html=await fs.readFile(t.snapshot,'utf8')
  assert.equal(createHash('sha256').update(html).digest('hex'),t.snapshotSha256)
  assert.ok(html.includes('<h1>2026 Standings</h1>'))
  const cards=html.split('<div class="trow">').slice(1,11)
  assert.equal(cards.length,10)
  for(const [i,card] of cards.entries()){
   const r=t.rows[i]
   assert.equal(Number(card.match(/class="ranking-number">(\d+)</)[1]),r.officialRank)
   assert.equal(Number(card.match(/class="points">(\d+)</)[1]),r.officialPoints)
   const name=card.match(/<div class="name">([\s\S]*?)<\/a>/)[1]
   assert.ok(name.includes('flag-icon-'+r.nationalityNormalized.toLowerCase()))
   assert.ok(name.includes('href="'+r.athleteSourceUrl.replace('https://stats.protriathletes.org','')+'"'))
   const text=name.slice(name.indexOf('<a ')).replace(/<[^>]+>/g,' ').replace(/\s+/g,' ').trim()
   assert.equal(text,r.athleteName)
  }
  assert.deepEqual(historicalDubai[t.file].rows.map(({officialRank,athleteName,nationality,nationalityNormalized,officialPoints,athleteSourceUrl,athleteId})=>({officialRank,athleteName,nationality,nationalityNormalized,officialPoints,athleteSourceUrl,athleteId})),t.rows)
 }
 assert.deepEqual(historicalDubai['2026-women.json'].rows.slice(7,9).map(r=>[r.officialRank,r.officialPoints]),[[8,41],[9,41]])
})
// Immutable pre-import integrity bundle at 0d534ecd; full runtime prefix is protected in test-qatar-2026-import.
const historicalHashes = {
  "src/data/athletes/athleteBiographies.json": "10a5347b64e56e3dafbba8e9e84b8ad29476bb014b98699282b2323e9f4f53d2",
  "src/data/athletes/athleteLocalization.json": "5d6a3aec60c3503ec8bd02565eb9535477e74dfadc68b76d8b97db24a5a079df",
  "src/data/athletes/athletePhotoEvidence.json": "059916cbebd0983a99a721bf673ff74622c46b92f5526857156ed524290630bd",
  "src/data/athletes/athletePhotos.generated.ts": "e0b764a2a97fdecc5aca4df0b89ba2f57da4175967d4a0c207ffd1490d9cc048",
  "src/data/athletes/biographies.ts": "f2b4fa40b7d406d3005d589b25b23a8d3a33ed3b6ea96cf021ece775821fd9be",
  "src/data/athletes/countryEnrichment.json": "4b6dd9235d98754dc6fbc8201e2d162d15f1446b9c7ab2918f5e1b7cb8b9e986",
  "src/data/athletes/createAthlete.ts": "b1275ed5d8836ccb39416b8d65ded789ab6b4ae4dbdc5f068bb58cff721b5180",
  "src/data/athletes/index.ts": "2fb9d855b78760941ac56aaf8ea5dbd03ebdbd90af13dd4d9d3e9e6de1c6ccda",
  "src/data/athletes/localization.ts": "6d3023c2b351b9d62a40b1d1aa347a06a15e4473bf4c4d3735ef285298c7670a",
  "src/data/athletes/men.ts": "6ace3aa5e62402d8e12ef03887e82a9014d5607c5229c0847fbba87ed6689fc7",
  "src/data/athletes/photoReview.ts": "d421ebd5111014b3b992af305dfd791c1f7d065ac484a8732e1e5173f87fa5c0",
  "src/data/athletes/ptoProfileEnrichment.json": "ac2b1a60ff7e0bd2c9c74b67b2a658d765552d6ec93ea3726d6060c8d85744c2",
  "src/data/athletes/ptoProfileEnrichment.ts": "3b5d223dbdb159faee0b7c35a27b56d4573ded86b890a9fa734f7e3ed49fbeff",
  "src/data/athletes/ptoProfileMappings.json": "3314c81b8c2e31899b1b384b7ebb0b075a3037525d510f9dd6d5d2adc9aa07fa",
  "src/data/athletes/resultAthletes.generated.ts": "a35e8c9d453495e7e68b5309101be5ab635df7b2c8b5b5ba73e0d08657be372a",
  "src/data/athletes/verifiedResultAthletes.ts": "3bfbc6a44ae884d4f1ac2c011d3ce2bda28ff811ff5073c288fed7d64fe368bd",
  "src/data/athletes/women.ts": "17b37bf03d0ab20c420898b0b600a495901b130e1ae7d57a0e99eb449d0f9c4c",
  "src/data/officialStandings/index.ts": "12a87a27c1af9fd9ec7ad8e40d4414801372d439b922335e3aeee3451648fcc3",
  "src/data/officialStandings/ironman/2024-men.json": "f60cb77d6c703a7f9f3ec1838ebcf03933538cc63b4ac8d34a9c2cb344d5e33b",
  "src/data/officialStandings/ironman/2024-women.json": "65d34210992cae93cb74a21a73b96c05674136af5942497e13ec6939bc0c8cb6",
  "src/data/officialStandings/ironman/2025-men.json": "67d2ae96e6ad4dd0c689dce14d85a457f40e780fa9ce531b220eed654ee782e6",
  "src/data/officialStandings/ironman/2025-women.json": "86f4a108e84ab227fd182024a163e0fae3b79dcc61796394f72442c89e18af02",
  "src/data/officialStandings/ironman/2026-men.json": "1bd2813f6c079eb6fab9748d9f08748cf8133c4eba8e56e76087997f3680e6ac",
  "src/data/officialStandings/ironman/2026-women.json": "d6e7837bcd6729ac79dc6e0303097699a66af909a563393b43429db8f175f59a",
  "src/data/officialStandings/t100/2024-men.json": "b1cc6720c8535955eb6b2b01f2d00f9b88c0db7601f2ef9d8e4af0a67ab667c7",
  "src/data/officialStandings/t100/2024-women.json": "3cf9019a5bc1b7c987ef536e5e3e0207a631a9f17aab87f7ec13b8061b69a7d2",
  "src/data/officialStandings/t100/2025-men.json": "632d26e1fe37458456a0caaf567702a2e442a038731acaa8ec324c7db82047cf",
  "src/data/officialStandings/t100/2025-women.json": "31cb2ed1ad12a7e18791ef776869edd6c0df840835014c3c472eae59da207140",
  "src/data/results/2024/challenge/roth.ts": "21a0f1b74a54879a64906319a0d5681cc8e3d14f2b473c564880ff18cf26bfdb",
  "src/data/results/2024/ironman/boulder.ts": "d8f7505ac8fa4b4edc11073a63eb334c553f6b916bde6c5e0af6b88d81b500ac",
  "src/data/results/2024/ironman/cairns.ts": "dec9ef6396aa3386496bbc634f33d91acdc988efc3c66ce33ad640b3f97842e4",
  "src/data/results/2024/ironman/chattanooga.ts": "ce58c6098e8bab622f6db6b119186189ef23985eb3c49255ecb35da89c6f8730",
  "src/data/results/2024/ironman/frankfurt.ts": "c6ecc3b7ef128ed4faa4fbdfc56bb5a499af5858bb58410d8b54f1d175c497ff",
  "src/data/results/2024/ironman/hamburg.ts": "a5cfbb5dbf8acbe1f6af6c5756df1ae75f45efb5e1f15fe32758a1f5e14798b1",
  "src/data/results/2024/ironman/kona.ts": "3967d90e060c3b3951ee26a6a9264d3ca82cf308404eb04a06a872f84f6dbbfb",
  "src/data/results/2024/ironman/lake-placid.ts": "045eb7308e4ca4e335f4c678c61c6856b3e546b3098a5590110112c06e684d70",
  "src/data/results/2024/ironman/les-sables.ts": "ef603d7724098bdc810e8cbc1f1e9405ec6c789b2e39c156e81e91f1ae4dfa34",
  "src/data/results/2024/ironman/mallorca.ts": "fa5f5da27c404dfe4fb8b30cfedfc2c26af4b3c606f087a4eb51bcf471932583",
  "src/data/results/2024/ironman/mont-tremblant.ts": "c3848972a3c9b050a73ec6ffb440411850e4d6c7b6d1bc352903ed556db9223c",
  "src/data/results/2024/ironman/nice-world-championship.ts": "d42342c868ee3ae8ffa3810cad09063047b02a8ee76df59fbf960b21c40fffdd",
  "src/data/results/2024/ironman/oceanside.ts": "63eccbb3083744518740d8f991cbca9dfcdeeb993e9898f706b64767ca24bc4d",
  "src/data/results/2024/ironman/st-george.ts": "8b16f2c7c664d76c67d896e398261f3ba11085185df4ad5f4ce5b24bf940bfc7",
  "src/data/results/2024/ironman/tallinn.ts": "637c6acd10d75c3a5398396490b49b0a48517e2aaf69f35f0f605882c40d235a",
  "src/data/results/2024/ironman/taupo-world-championship.ts": "8b5118ed36c06cfdaad46c69802d71725b7a112bc67bd95c33c0916ed2ef522d",
  "src/data/results/2024/ironman/texas.ts": "f54427b0d5091fb1773eb23abd1a0873ca3df203837bd687e57340ea7fad35ec",
  "src/data/results/2024/ironman/vitoria-gasteiz.ts": "1291c2322a886bfe58a328d5f52b17c1a045bed0d29797dba18b873e28c624ac",
  "src/data/results/2024/ironman/western-australia.ts": "2d7250954d98f1e94cda53ada2ebae2eced4bf4fca3e780fb5858597277f7ad7",
  "src/data/results/2024/ironman/zell-am-see.ts": "dd6f7f6f4e8c7164a20602c9addb57b47c907c3757c7ce3179d422980aad372e",
  "src/data/results/2024/t100/dubai.ts": "17f3d76b67b95cb432e8931688480904a84c51d85ec65abc69f1a85673f06a48",
  "src/data/results/2024/t100/ibiza.ts": "3c869b0a79c3a6d13b52b37aecf4aa333eb169ecb9ac646c908e8310ba729634",
  "src/data/results/2024/t100/lake-las-vegas.ts": "b1b5abde794d3ca222b7be4a7547c8e6cb1f76496c38c2161852d5cd9c523d78",
  "src/data/results/2024/t100/london.ts": "dad01df1b703f70f396c6e431fe33fa121fc956bd1785c71154660275deacc8c",
  "src/data/results/2024/t100/miami.ts": "36ce56f8f6794ab10b61b3a928e4aa3e878dc12d2b7abf1a4db62ff158324557",
  "src/data/results/2024/t100/san-francisco.ts": "8834738070bbe3f00146be9c11d40289e1c2cff6f3b65cbbe48ce7d21108069f",
  "src/data/results/2024/t100/singapore.ts": "617f9bc9ff7d51acec1aaac88aef4c6fefa364f343b4472212eb6347cc944df1",
  "src/data/results/2025/challenge/roth.ts": "070c132c24c0840226c319ff3210d6fc8ab2ac5e6051075e016a6bca2ed26749",
  "src/data/results/2025/ironman/aix-en-provence.ts": "859f3c78ec9c0dee28bd23c25560871eb85d5d464356b9570893808dddba50e6",
  "src/data/results/2025/ironman/cairns.ts": "5b541fc805d986b83eff374bd5d8688ba3878458f81b130b5bc072bab7498f4a",
  "src/data/results/2025/ironman/eagleman.ts": "0e60b1855600608f082bbf0b92bd14b5482428f897ffc0c61b9a1626660713bd",
  "src/data/results/2025/ironman/frankfurt.ts": "1b5d6f347a3754ffa056634a6aa84bd671e0996c6a516d7401e064bdd4235ef2",
  "src/data/results/2025/ironman/geelong.ts": "47532aa0ced2af19387f00539d04fdde2a2e53b1932b76c026af36c059fd9dab",
  "src/data/results/2025/ironman/hamburg.ts": "81678762e8b7e909461a1e0e2e4020ef9cb9d75239524e69e36db7b2bf68b91d",
  "src/data/results/2025/ironman/kona.ts": "f5d9bad34db39373c5484045b6f37e19db75887c0d72ebca4a36f09217b41fca",
  "src/data/results/2025/ironman/lake-placid.ts": "950c23f72cca54ad13af3bbca72621a19c9f53a5dd6cec31c26fa80950f6161e",
  "src/data/results/2025/ironman/marbella-world-championship.ts": "c32b8f501b8d84a6fabf8b5d6e0ae13032cd348cd0c6a4c5b710f970dc674fce",
  "src/data/results/2025/ironman/nice-world-championship.ts": "006750565874cd20c85d412027de3724a8396013f0ce6ae483d39f261eb6fa96",
  "src/data/results/2025/ironman/oceanside.ts": "3a854175c748e68b4069f53afd1002f079d3659a647807675623efaf8c4fd231",
  "src/data/results/2025/ironman/south-africa.ts": "d41d7b9de6f95ae9761dc0ce61e9f078cb10ca898f5c0a039f910e84ce5922e5",
  "src/data/results/2025/ironman/st-george.ts": "768519881ad5cd679ee723fceb30e7c40af16a1fe98d4cf6e0f35f8c53a1d220",
  "src/data/results/2025/ironman/swansea.ts": "600b3429f507c284260b33e781e248bf70476ebb57bf43e44870b00c029d7429",
  "src/data/results/2025/ironman/texas.ts": "3f4003bb3a5906010933b5e155971294ae8e21e7528972618113a1589090f955",
  "src/data/results/2025/ironman/venice-jesolo.ts": "b42b20c7dc6ae6afcf4dad99e615f3cdda6285fe10f103ff454063be79778c2c",
  "src/data/results/2025/ironman/zell-am-see.ts": "ebbaaf7a08aac34ddbfe29c7ff9f60960f0dc3d9b2a2275a6a6ca97a8c6ccfd0",
  "src/data/results/2025/t100/dubai.ts": "21f4b335bfc66e92c0ad9846bf24d2f65cc7884df6e862a22d86f23757180ca9",
  "src/data/results/2025/t100/french-riviera.ts": "a1e2dc04b278842a78c222e7f189216e13b07585447ac323d56c4760a7f08653",
  "src/data/results/2025/t100/london.ts": "0b384ba8016a6cff5ed01adf7762f76d4c10651b6e282c9facb078f288cee2d5",
  "src/data/results/2025/t100/qatar.ts": "3eb3825f30d15080f666004099fe9fe17642a7cba3c792ec81113f61f92fbfa4",
  "src/data/results/2025/t100/san-francisco.ts": "8748009529aef1decbe7a995605e9bf9913b7ff50df47db50909fdeb060d89e3",
  "src/data/results/2025/t100/singapore.ts": "9a0e6974ab93b50d29cf16bbabca4aec9c3eb76fc12b1763a256ef00459980a6",
  "src/data/results/2025/t100/spain.ts": "61453935ba03554dca813e4be1058c459a1749e91b52f5b7cf7b2899284cfee3",
  "src/data/results/2025/t100/vancouver.ts": "7ebea5e938d47c8047b676bc1a3ae32d804e2e6a75bde67779c00d8e955c1131",
  "src/data/results/2025/t100/wollongong.ts": "263dd9642979d8a89ac35a4df0698b7c958b03ff8210ce525674c87f83867478",
  "src/data/results/2026/challenge/roth.ts": "792d9b3149faf46501ec15660ba9cb94580fa0311de93fec79a04e718b187267",
  "src/data/results/2026/ironman/aix-en-provence.ts": "76b202ef543abc9958dbfd31da77d7b38eb28828029f94f966ca6d41ee97ed79",
  "src/data/results/2026/ironman/boise.ts": "5cb74e66b9249965e79736d638a55b805b84963b52b3a0b83fb55287bbfad37d",
  "src/data/results/2026/ironman/elsinore.ts": "e91695db5a997348706076894f72386ed67cce4ea3970a48fe1eeded94b43f70",
  "src/data/results/2026/ironman/frankfurt.ts": "b6c9b1e29a18a522d3650ed7fad35440ab7b6ebfe1f53a91226df09c3b8362f3",
  "src/data/results/2026/ironman/geelong.ts": "27412c67cfd9d092015ba1b6b9ddf811b9717557bbd6703b110fc4ec11ccce48",
  "src/data/results/2026/ironman/hamburg.ts": "a955e53cdc2511fc9fc89a52fd3c61613ff20f3eb2b12666030c76a442bc2f0f",
  "src/data/results/2026/ironman/kalmar.ts": "6e9d1d5583cc118b45f59e35c25a1a2c8c1e49443afd2ccc3b2038c40d6602e5",
  "src/data/results/2026/ironman/kona.ts": "e6fd3308819c5f1efb419c3eaaaac8816971370d3c95f83e24ed69aed22198f1",
  "src/data/results/2026/ironman/lake-placid.ts": "a7a004c5b2ca3d31dca2c86a4fa26deefe7303a39f948377f326a20cb9be43b9",
  "src/data/results/2026/ironman/new-zealand.ts": "5ef8bb11d856eed213cf51f77a283313cc44d659bb0b33af9e5e241a10d87e29",
  "src/data/results/2026/ironman/nice-world-championship.ts": "c84cb2a886fe762d77b30eb561cf2c9e51747808ac066ba474842777458202e4",
  "src/data/results/2026/ironman/oceanside.ts": "dde47f85671e6bbda292104331a73575f5ca9aa0b947760080166f0d15e713d2",
  "src/data/results/2026/ironman/pennsylvania.ts": "f542f5766befdee433970ed1dc45cdf2c1a1e32874547834563f63682ed3c551",
  "src/data/results/2026/ironman/swansea.ts": "69abc8fc1cbaad5e5df0ee2a01942a460be80de996ce2ec0a33eeb2d75bd8518",
  "src/data/results/2026/ironman/texas.ts": "b2baba704aa43b8d14075659cda6ee9aa58d1e60f522c916adae1e7e64478f43",
  "src/data/results/2026/ironman/zell-am-see.ts": "0a22caa970e8dde0e93a57e098c62c373f8e51458c9bedb7803f818affa96c62",
  "src/data/results/2026/t100/dubai.ts": "718cabff4b0b9064b836b84325fe8530853bc033f5773698a9b2f2c54cdbf5fa",
  "src/data/results/2026/t100/french-riviera.ts": "2ad044e382ae3d0096ea7720dd144fe12a0ac929c2d4538ef2ec2e95d012d408",
  "src/data/results/2026/t100/gold-coast.ts": "92183c069e3478e7ebe91204185441dbac885e91f0b05ebc75542a7370b8105e",
  "src/data/results/2026/t100/san-francisco.ts": "45358c192fcea16584fb4e509e8d8803cc55e8b7295ef0fb2a93902055b9a4b2",
  "src/data/results/2026/t100/singapore.ts": "fccdf5500cdfd59a19b3cf771747d381472d44202b5f92e597caeaf587d6c3db",
  "src/data/results/2026/t100/spain.ts": "6b3b7e2cf1b52a7406e0261b746148330ebd5e17d0f22eb5e39d67e75f17bbae",
  "src/data/results/2026/t100/vancouver.ts": "447ce094905e1b435a288433ff9ec568f430a05c5f9709238423e83fa24c524f",
  "src/utils/athleteRanking.ts": "4b1bc59ee04989ee46a90a95a38a297ba67ebe9913d40361f97527a3cab842fd"
}
// DATA-QA-01 approved metadata normalization only. Retain the pre-import hash.
const localizationHistoryHash='5d6a3aec60c3503ec8bd02565eb9535477e74dfadc68b76d8b97db24a5a079df'
const reviewedLocalizations=[['Sara Sandrini','Сара Сандрини'],['Brooke Gillies','Брук Гиллис'],['Enzo Bourdon','Энцо Бурдон']]
function historicalLocalization(text){
 const registry=JSON.parse(text)
 for(const [name,nameRu] of reviewedLocalizations){
  assert.deepEqual(registry[name],{nameRu,provenance:'generated-reviewed'},name)
  const current=`"${name}": {"nameRu": "${nameRu}", "provenance": "generated-reviewed"}`
  assert.equal(text.split(current).length,2,`unique approved record: ${name}`)
  text=text.replace(current,current.replace('generated-reviewed','Owner approved DATA-05B, 2026-11-15'))
 }
 assert.equal(createHash('sha256').update(text).digest('hex'),localizationHistoryHash,'historical localization bytes')
 return text
}
test('approved localization projection preserves historical SHA and rejects unauthorized mutations',async()=>{
 const text=await fs.readFile('src/data/athletes/athleteLocalization.json','utf8')
 historicalLocalization(text)
 for(const [name,nameRu] of reviewedLocalizations){
  const record=`"${name}": {"nameRu": "${nameRu}", "provenance": "generated-reviewed"}`
  for(const changed of [record.replace(nameRu,'Unauthorized'),record.replace('generated-reviewed','unreviewed'),record.replace('generated-reviewed','Owner approved DATA-05B, 2026-11-15'),record.replace('}',', "extra": true}')]){
   assert.throws(()=>historicalLocalization(text.replace(record,changed)),undefined,changed)
  }
  assert.throws(()=>historicalLocalization(text.replace(record,record+','+record)),/unique approved record/)
 }
 const other=Object.keys(JSON.parse(text)).find(name=>!reviewedLocalizations.some(([approved])=>name===approved))
 const line=text.split('\n').find(line=>line.includes(JSON.stringify(other)+':'))
 assert.ok(line)
 assert.throws(()=>historicalLocalization(text.replace(line+'\n','')),/historical localization bytes/,'unapproved entry deletion')
 assert.throws(()=>historicalLocalization(text+' '),/historical localization bytes/)
})
test('historical standings, athlete sources, result modules and TRI formula retain approved hashes',async()=>{
 for(const [file,hash]of Object.entries(historicalHashes)){
  let text=await fs.readFile(file,'utf8')
  if(file==='src/data/athletes/athleteLocalization.json')text=historicalLocalization(text)
  if(file==='src/data/officialStandings/index.ts'){
   // Exact CAL-06 Preview extension; protect it before projecting the historical contract.
   assert.equal(createHash('sha256').update(text).digest('hex'),'93ba6eebc0ea284505681045267d76e26cc71cbff007991fc259827c9baf5c43')
   const extension=await fs.readFile('scripts/fixtures/calendar/integrity/standing-season-extension.txt','utf8')
   assert.ok(text.endsWith(extension));text=text.slice(0,-extension.length).replace('standingSeasons = [2024, 2025, 2026, 2027]','standingSeasons = [2024, 2025, 2026]')
  }
  assert.equal(createHash('sha256').update(text).digest('hex'),hash,file)
 }
})
for(const [label,mutate] of [['duplicate',x=>{x.tables[0].rows[1].athleteId=x.tables[0].rows[0].athleteId}],['missing points',x=>{x.tables[0].rows[0].officialPoints=null}],['wrong order',x=>{x.tables[0].rows[0].officialRank=2}]])test('live rejects '+label,()=>{const x=structuredClone(live);mutate(x);assert.throws(()=>buildStandings(approved,x))})

const finalTuples={M:[[3,160],[32,109],[5,92],[11,90],[4,85],[10,84],[93,72],[19,68],[17,59],[18,55]],W:[[102,145],[105,126],[112,103],[123,90],[116,85],[101,74],[121,72],[117,69],[111,61],[127,57]]}
for(const [gender,sex,sha]of [['M','men','e0361ba59619b0de73c2833bfa04b8aee322e8d851cb65a987233c88af1fc87d'],['W','women','6989a0197bb044918cd8152ae7458251a227f7987abb2e65a94b7d52ddbaa0aa']])test('approved final Qatar TOP10 exact source replay '+gender,async()=>{
 const t=registry[`2026-${sex}.json`],html=await fs.readFile(t.provenance.snapshot,'utf8')
 assert.equal(createHash('sha256').update(html).digest('hex'),sha);assert.equal(t.provenance.snapshotSha256,sha)
 assert.equal(t.seasonStatus,'LIVE');assert.equal(t.coverage,'TOP_10_ONLY')
 const parsed=parseFreshTop10(html,gender,2026)
 assert.deepEqual(t.rows.map(({officialRank,officialPoints,athleteName,nationality,nationalityNormalized,athleteSourceUrl})=>({officialRank,officialPoints,athleteName,nationality,nationalityNormalized,athleteSourceUrl})),parsed.rows)
 assert.deepEqual(t.rows.map(r=>[r.officialRank,r.athleteId,r.officialPoints]),finalTuples[gender].map(([id,points],i)=>[i+1,id,points]))
 for(const r of t.rows){assert.equal(r.sourceUrl,parsed.sourceUrl);assert.equal(r.sourceObservedAt,t.sourceObservedAt);assert.equal(r.provenance.snapshotSha256,sha)}
})
