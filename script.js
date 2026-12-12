
window.search = search
window.copyToClipboard = copyToClipboard
window.play = play

const soundDB = 'https://raw.githubusercontent.com/misode/mcmeta'
const sounds = await (await fetch(`${soundDB}/summary/sounds/data.min.json`)).json()


const dictionary = [
    { name: "アメジストが破壊される", id: "block.amethyst_cluster.break", genre: ["氷", "石・金属", "ダメージ"] },
    { name: "金床が落下する", id: "block.anvil.land", genre: ["打撃・衝突", "ダメージ","石・金属"] },
    { name: "ビーコンが起動する", id: "block.beacon.activate", genre: ["魔法"] },
    { name: "ビーコンが唸る", id: "block.beacon.ambient", genre: ["魔法"] },
    { name: "ビーコンが停止する", id: "block.beacon.deactivate", genre: ["魔法"] },
    { name: "ビーコンの効果が選択される", id: "block.beacon.power_select", genre: ["魔法"] },
    { name: "コンジットが起動する", id: "block.conduit.activate", genre: ["魔法", "水"] },
    { name: "コンジットが停止する", id: "block.conduit.deactivate", genre: ["魔法", "水"] },
    { name: "エンドポータルが開く", id: "block.end_portal.spawn", genre: ["魔法", "UI"] },
    { name: "エンダーアイが嵌まる", id: "block.end_portal_frame.fill", genre: ["魔法"] },
    { name: "ガラスが破壊される音", id: "block.glass.break", genre: ["氷", "石・金属", "ダメージ"] },
    { name: "砥石・金属が使用される", id: "block.grindstone.use", genre: ["石・金属"] },
    { name: "音符ブロックの電子音", id: "block.note_block.bit", genre: ["機械","UI"] },
    { name: "音符ブロックからでるスティックの音", id: "block.note_block.hat", genre: ["機械","UI"] },
    { name: "ピストンが伸びる", id: "block.piston.extend", genre: ["機械", "石・金属"] },
    { name: "ピストンが元に戻る", id: "block.piston.contract", genre: ["機械", "石・金属"] },
    { name: "リスポーンアンカーがチャージされる", id: "block.respawn_anchor.charge", genre: ["魔法", "溜める"] },
    { name: "リスポーンアンカーが消耗する", id: "block.respawn_anchor.deplete", genre: ["魔法", "発射"] },
    { name: "リスポーンアンカーが起動する", id: "block.respawn_anchor.set_spawn", genre: ["魔法", "発射"] },
    { name: "アレイが死ぬ", id: "entity.allay.death", genre: ["発射", "魔法"] },
    { name: "アレイがダメージを受ける", id: "entity.allay.hurt", genre: ["発射", "魔法", "ダメージ"] },
    { name: "アレイが探す", id: "entity.allay.ambient_with_item", genre: ["魔法", "鳴き声"] },
    { name: "アレイがアイテムを欲しがる", id: "entity.allay.ambient_without_item", genre: ["魔法"] },
    { name: "アレイがアイテムを投げる", id: "entity.allay.item_thrown", genre: ["魔法"] },
    { name: "ブリーズが攻撃を準備する", id: "entity.breeze.charge", genre: ["溜める", "魔法"] },
    { name: "ブリーズが死ぬ", id: "entity.breeze.death", genre: ["風", "銃"] },
    { name: "ブリーズが飛ぶ", id: "entity.breeze.idle_air", genre: ["風"] },
    { name: "ブリーズが発射する", id: "entity.breeze.shoot", genre: ["風"] },
    { name: "ブリーズが...何してるんですか？()", id: "entity.breeze.wind_burst", genre: ["風", "爆発"] },
    { name: "エンダードラゴンが死ぬ", id: "entity.ender_dragon.death", genre: ["鳴き声", "ダメージ"] },
    { name: "エンダードラゴンが羽ばたく", id: "entity.ender_dragon.flap", genre: ["風"] },
    { name: "エンダードラゴンが唸る", id: "entity.ender_dragon.growl", genre: ["鳴き声"] },
    { name: "エンダードラゴンがダメージを受ける", id: "entity.ender_dragon.hurt", genre: ["機械", "ダメージ"] },
    { name: "テレポート", id: "entity.enderman.teleport", genre: ["魔法"] },
    { name: "エルダーガーディアンの呪い", id: "entity.elder_guardian.curse", genre: ["魔法"] },
    { name: "ガーディアンがダメージを受ける", id: "entity.guardian.hurt", genre: ["魔法","ダメージ"] },
    { name: "エヴォーカーが呪文を唱える", id: "entity.evoker.cast_spell", genre: ["魔法"] },
    { name: "エヴォーカーが攻撃の準備を行う", id: "entity.evoker.prepare_attack", genre: ["魔法"] },
    { name: "エヴォーカーが召喚の準備を行う", id: "entity.evoker.prepare_summon", genre: ["魔法"] },
    { name: "ファングが口を閉じる", id: "entity.evoker_fangs.attack", genre: ["斬撃"] },
    { name: "経験値が増える", id: "entity.experience_orb.pickup", genre: ["UI"] },
    { name: "花火が爆発する", id: "entity.firework_rocket.blast", genre: ["爆発", "銃"] },
    { name: "大きな花火が爆発する", id: "entity.firework_rocket.large_blast", genre: ["爆発", "炎"] },
    { name: "花火がきらめく", id: "entity.firework_rocket.twinkle", genre: ["電気"] },
    { name: "花火がきらめく", id: "entity.firework_rocket.twinkle_far", genre: ["電気"] },
    { name: "イリュージョナーが分身する", id: "entity.illusioner.mirror_move", genre: ["魔法"] },
    { name: "イリュージョナーが盲目の準備を行う", id: "entity.illusioner.prepare_blindness", genre: ["魔法","溜める"] },
    { name: "イリュージョナーが分身の準備を行う", id: "entity.illusioner.prepare_mirror", genre: ["魔法","溜める"] },
    { name: "ゴーレムにひびが入る", id: "entity.iron_golem.damage", genre: ["石・金属","ダメージ"] },
    { name: "ゴーレムが修繕される", id: "entity.iron_golem.repair", genre: ["石・金属","鳴き声"] },
    { name: "雷が鳴る", id: "entity.lightning_bolt.thunder", genre: ["電気"] },
    { name: "クリティカル攻撃を繰り出す", id: "entity.player.attack.crit", genre: ["打撃・衝突"] },
    { name: "ノックバック攻撃を繰り出す ", id: "entity.player.attack.knockback", genre: ["打撃・衝突"] },
    { name: "薙ぎ払い攻撃を繰り出す", id: "entity.player.attack.sweep", genre: ["斬撃", "風"] },
    { name: "プレイヤーがレベルアップする", id: "entity.player.levelup", genre: ["UI"] },
    { name: "爆発", id: "entity.generic.explode", genre: ["爆発"] },
    { name: "着水", id: "entity.generic.splash", genre: ["水"] },
    { name: "勢いよく着水", id: "entity.player.splash.high_speed", genre: ["水"] },
    { name: "水泳", id: "entity.generic.swim", genre: ["水"] },
    { name: "ウォーデンが出現", id: "entity.warden.emerge", genre: ["UI", "鳴き声", "魔法"] },
    { name: "ウォーデンが攻撃を溜める", id: "entity.warden.sonic_charge", genre: ["溜める", "魔法"] },
    { name: "ウォーデンがソニックブームを解き放つ", id: "entity.warden.sonic_boom", genre: ["発射", "魔法"] },
    { name: "ウィンドチャージが炸裂する", id: "entity.wind_charge.wind_burst", genre: ["風", "爆発"] },
    { name: "ウィザーの鳴き声", id: "entity.wither.ambient", genre: ["鳴き声"] },
    { name: "ウィザーの死ぬ", id: "entity.wither.death", genre: ["鳴き声"] },
    { name: "ウィザーが頭蓋骨を飛ばす", id: "entity.wither.shoot", genre: ["銃","発射", "魔法","風"] },
    { name: "ウィザーが召喚される", id: "entity.wither.spawn", genre: ["魔法"] },
    //{ name: "ファイヤーチャージを使用", id: "item.firecharge.use", genre: ["魔法"]},
    { name: "ゾンビが感染", id: "entity.zombie.infect", genre: ["炎"] },
    { name: "ゾンビが木製のドアをたたく", id: "entity.zombie.attack_wooden_door", genre: ["打撃・衝突"] },
    { name: "ゾンビが鉄製のドアをたたく", id: "entity.zombie.attack_iron_door", genre: ["打撃・衝突","石・金属"] },
    { name: "ゾンビがドアを壊す", id: "entity.zombie.break_wooden_door", genre: ["爆発", "打撃・衝突"] },
    { name: "村人ゾンビが叫ぶ", id: "entity.zombie_villager.converted", genre: ["鳴き声", "魔法"] },
    { name: "村人ゾンビを治療", id: "entity.zombie_villager.cure", genre: ["爆発", "魔法"] },
    { name: "斧でこすり落とす音", id: "item.axe.scrape", genre: ["打撃・衝突", "石・金属"] },
    { name: "クロスボウを発射", id: "item.crossbow.shoot", genre: ["弓"] },
    { name: "トーテムを使用する音", id: "item.totem.use", genre: ["魔法", "爆発"] },
    { name: "トライデントが命中する", id: "item.trident.hit", genre: ["打撃・衝突", "石・金属"] },
    { name: "トライデントが戻ってくる", id: "item.trident.return", genre: ["魔法", "石・金属"] },
    { name: "トライデントで突進する", id: "item.trident.riptide_3", genre: ["打撃・衝突", "石・金属", "風"] },
    { name: "トライデントの雷が轟く", id: "item.trident.thunder", genre: ["打撃・衝突", "電気"] },
    { name: "メイスが振り降ろされる", id: "item.mace.smash_air", genre: ["打撃・衝突", "石・金属"] },   
    { name: "メイスが振り降ろされる", id: "item.mace.smash_ground", genre: ["打撃・衝突", "石・金属"] },
    { name: "メイスが振り降ろされる", id: "item.mace.smash_ground_heavy", genre: ["打撃・衝突", "石・金属"] },
    { name: "UIをクリックする", id: "ui.button.click", genre: ["UI"] },
    { name: "地図が書かれる音", id: "ui.cartography_table.take_result", genre: ["その他"] },
    { name: "進捗が達成される", id: "ui.toast.challenge_complete", genre: ["UI"] },
    { name: "トーストが出現する", id: "ui.toast.in", genre: ["UI","風"] },
    { name: "トーストが画面外に出る", id: "ui.toast.out", genre: ["UI","風"] }
];

// 検索関数（ジャンルフィルターのみ）
function search() {
    const genreSelect = document.getElementById('genreSelect');
    const selectedGenres = Array.from(genreSelect.selectedOptions).map(option => option.value);
    const resultDiv = document.getElementById('result');

    if (selectedGenres.length === 0) {
        resultDiv.innerHTML = "";
        return;
    }

    const results = dictionary.filter(entry =>
        entry.genre.some(genre => selectedGenres.includes(genre))
    );

    if (results.length > 0) {
        resultDiv.innerHTML = results.map(entry => {
            return `
                <div class="entry">
                    <span>${entry.name} (<code>${entry.id}</code>) 
                        <button onclick="copyToClipboard('${entry.id}')">コピー</button>
                    </span><br>
                    <button onclick="play('${entry.id}')">再生</button><<br>
                    <font size="2">ジャンル: ${entry.genre.join(", ")}</font>
                </div>
            `;
        }).join('<br>');
    } else {
        resultDiv.innerHTML = "該当する音が見つかりませんでした。";
    }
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
 = "コピー", 1500);
            }
        });
    }).catch(console.error);
    play(text)
}


function play(name, volume = 1, pitch = 1) {
 = "コピー", 1500);
 // 別のサウンドイベントを参照してるって？　たらいまわししやがってぇ...！(console.error);
    play(text)
}


function play(name, volume = 1, pitch = 1) {
 = "コピー", 1500);
            }
        });
    }).catch(console.error);
    play(text)
}


function play(name, volume = 1, pitch = 1) {
t = "コピー", 1500);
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