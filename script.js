const soundDB = 'https://raw.githubusercontent.com/misode/mcmeta'
const sounds = await (await fetch(`${soundDB}/summary/sounds/data.min.json`)).json()
const ja_jp = await (await fetch(`${soundDB}/assets/assets/minecraft/lang/ja_jp.json`)).json()

window.search = search
window.copyToClipboard = copyToClipboard
window.play = play

// ジャンル設定ルール
// キーワード末尾が * なら部分一致、! なら否定（一致したidはそのルールから除外）、それ以外は完全一致
// 否定は「!」を除いた残りで判定するので "abc*!" は「abcを含まない」、"abc!" は「abcではない」
const genreRules = [
    { keys: [".hurt*", ".death*", ".break*"], genre: ["ダメージ"] },
    { keys: [".hurt*", ".death*"], genre: ["鳴き声"] },
    { keys: ["anvil*","block.bell.*","block.grindstone.use", "entity.iron_golem.*","copper*","deepslate*"], genre: ["石・金属"] },
    { keys: ["copper_chest*"], genre: ["機械"] },
    { keys: ["button*","entity.experience_orb.pickup", "entity.player.levelup", "ui.*"], genre: ["UI"] },
    { keys: ["ice*","music_disc.precipice!"], genre: ["氷"] },
    { keys: ["chorus_flower*","composter*"], genre: ["植物"] },
    { keys: ["amethyst*","block.glass.break"], genre: ["氷", "石・金属"] },
    { keys: ["block.anvil.land"], genre: ["打撃・衝突", "ダメージ"] },
    { keys: ["block.beacon.*", "block.end_portal_frame.fill", "block.respawn_anchor.*", "entity.allay.*", "entity.enderman.teleport", "entity.elder_guardian.curse", "entity.evoker.*", "entity.illusioner.*", "entity.warden.*", "entity.wither.spawn", "item.firecharge.use", "entity.zombie_villager.*","block.bell.resonate*","enchant*","ender_chest*","glow_squid*"], genre: ["魔法"] },
    { keys: ["block.conduit.*","entity.drowned.converted_to_zombie"], genre: ["魔法", "水"] },
    { keys: ["block.end_portal.spawn"], genre: ["魔法", "UI"] },
    { keys: ["block.note_block.*"], genre: ["機械", "UI"] },
    { keys: ["block.piston.*","iron_door*","iron_trapdoor*"], genre: ["機械", "石・金属"] },
    { keys: ["block.respawn_anchor.charge", "entity.illusioner.prepare_blindness", "entity.illusioner.prepare_mirror", "entity.warden.sonic_charge"], genre: ["溜める"] },
    { keys: ["block.respawn_anchor.deplete", "block.respawn_anchor.set_spawn", "entity.allay.death", "entity.warden.sonic_boom"], genre: ["発射"] },
    { keys: ["entity.allay.hurt"], genre: ["発射"] },
    { keys: ["entity.allay.ambient_with_item", "entity.ender_dragon.growl", "entity.iron_golem.repair", "entity.wither.ambient", "entity.wither.death", "entity.zombie_villager.converted"], genre: ["鳴き声"] },
    { keys: ["entity.breeze.charge"], genre: ["魔法", "溜める"] },
    { keys: ["entity.breeze.death"], genre: ["銃"] },
    { keys: ["entity.breeze.*", "wind_charge.*", "entity.bat.loop", "entity.bat.takeoff", "entity.ender_dragon.flap", "ui.toast.in", "ui.toast.out"], genre: ["風"] },
    { keys: ["entity.breeze.wind_burst", "entity.wind_charge.wind_burst"], genre: ["爆発"] },
    { keys: ["entity.ender_dragon.death"], genre: ["鳴き声"] },
    { keys: ["entity.ender_dragon.hurt"], genre: ["機械"] },
    { keys: ["entity.guardian.hurt"], genre: ["魔法"] },
    { keys: ["entity.evoker_fangs.attack"], genre: ["斬撃"] },
    { keys: ["entity.firework_rocket.blast"], genre: ["銃", "爆発"] },
    { keys: ["entity.firework_rocket.large_blast","entity.creeper.primed"], genre: ["爆発", "炎"] },
    { keys: ["entity.firework_rocket.twinkle*", "entity.lightning_bolt.thunder"], genre: ["電気"] },
    { keys: ["entity.iron_golem.damage"], genre: ["ダメージ"] },
    { keys: ["entity.player.attack*", "entity.iron_golem.attack", "entity.zombie.attack_wooden_door"], genre: ["打撃・衝突","風"] },
    { keys: ["entity.zombie.attack_wooden_door"], genre: ["打撃・衝突"] },
    { keys: ["entity.player.attack.sweep"], genre: ["斬撃", "風"] },
    { keys: ["bubble*", "entity.player.splash.high_speed", "entity.generic.splash", "entity.generic.swim","block.brewing_stand.brew","guardian*","froglight","drink*"], genre: ["水"] },
    { keys: ["frogspawn*","honey_block*","block.sponge.absorb","slime*","magma_cube*"], genre: ["H"] },
    { keys: ["entity.generic.explode", "entity.zombie_villager.cure"], genre: ["爆発"] },
    { keys: ["entity.warden.emerge"], genre: ["鳴き声", "UI"] },
    { keys: ["entity.wither.shoot"], genre: ["銃", "魔法", "発射", "風"] },
    { keys: ["entity.zombie.infect","fire*","lava*","firefly*!"], genre: ["炎"] },
    { keys: ["entity.zombie.attack_iron_door", "item.axe.scrape", "item.trident.hit", "item.mace.*"], genre: ["打撃・衝突", "石・金属"] },
    { keys: ["entity.zombie.break_wooden_door"], genre: ["打撃・衝突", "爆発"] },
    { keys: ["arrow*","item.bow*","item.crossbow*"], genre: ["弓"] },
    { keys: ["item.totem.use"], genre: ["魔法", "爆発"] },
    { keys: ["item.trident.return","entity.ender_eye.death"], genre: ["魔法", "石・金属"] },
    { keys: ["item.trident.riptide_3"], genre: ["打撃・衝突", "石・金属", "風"] },
    { keys: ["item.trident.thunder"], genre: ["打撃・衝突", "電気"] },
];

// キーワード1つとidの一致判定（否定キーワードは!を外して判定）
function matchKey(id, key) {
    if (key.endsWith("*")) return id.includes(key.slice(0, -1))
    return id === key
}

// ルールの適用判定：肯定キーワードのどれかに一致し、否定キーワードのどれにも一致しない
function matchRule(id, keys) {
    const pos = keys.filter(k => !k.endsWith("!"))
    const neg = keys.filter(k => k.endsWith("!")).map(k => k.slice(0, -1))
    return pos.some(k => matchKey(id, k)) && !neg.some(k => matchKey(id, k))
}

// soundsの各音にid・名前・ジャンルを設定（該当なしは空配列＝ジャンルなし）
Object.entries(sounds).forEach(([id, sound]) => {
    const genre = new Set()
    genreRules.forEach(rule => {
        if (matchRule(id, rule.keys))
            rule.genre.forEach(g => genre.add(g))
    })
    sound.id = id
    sound.genre = [...genre]
    sound.name = ja_jp[`subtitles.${id}`] || null
})

// ジャンルフィルター
function search() {
    const genreSelect = document.getElementById('genreSelect');
    const resultDiv = document.getElementById('result');
    const selectedGenres = Array.from(genreSelect.selectedOptions).map(option => option.value);
    console.log(selectedGenres);
    const results = (selectedGenres.length > 0)?
        Object.values(sounds).filter(e =>e.genre.some(genre => selectedGenres.includes(genre)))
        :Object.values(sounds);

    resultDiv.innerHTML = results.map(e => {
        return `
            <div class="entry">
                <span>${e.name || e.id} <code>${e.name? e.id : ""}</code>
                <button onclick="copyToClipboard('${e.id}')">コピー</button>
                </span><br>
                <button onclick="play('${e.id}')">再生</button><br>
                <font size="2">${e.genre.join(", ")}</font>
            </div>
        `;
    }).join('<br>');
}

function copyToClipboard(text) {
    navigator.clipboard.writeText(text).then(() => {
        const buttons = document.querySelectorAll(`button`);
        buttons.forEach(btn => {
            if (btn.innerText === "コピー" && btn.onclick.toString().includes(text)) {
                btn.innerText = "コピー完了！";
                setTimeout(() => btn.innerText = "コピー", 1500);
            }
        });
    }).catch(console.error);
    play(text)
}


function play(name, volume = 1, pitch = 1) {
  const list = sounds[name]?.sounds
  if (!list?.length) return // えあんたリストじゃないの？帰んなさいな
  const entry = list[Math.floor(Math.random() * list.length)] // ランダム再生
  // 別のサウンドイベントを参照してるって？　たらいまわししやがってぇ...！
  if (entry.type === 'event') return play(entry.name, volume, pitch)

  const path = (typeof entry === 'string') ? entry : entry.name
  const audio = new Audio(`${soundDB}/assets/assets/minecraft/sounds/${path}.ogg`)
  audio.preservesPitch = false
  audio.playbackRate = pitch
  audio.volume = volume
  audio.play()
}