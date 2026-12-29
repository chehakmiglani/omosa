const T = {
ja: { other:'English', title:'Omosa（重さ）: 本当に困っている人から対応できる受信箱', nT:'試験結果', nB:'何が良くなるか', h1:'本当に困っている人から、先に対応できる。', lead:'Omosa（重さ）は、カスタマーサポートのためのツールです。会社に届く問い合わせをAIが読み、被害の大きい順に並べ替えます。',
 off:'Omosaなし', on:'Omosaあり', sw:'受信箱の表示', sOff:'200名の仕事が止まっている連絡が、<b>7番目</b>で待っています。', sOn:'200名の仕事が止まっている連絡が、<b>いちばん上</b>に来ました。',
 lOff:'届いた順', lOn:'被害の大きい順', subj:'件名', moved:(a, b) => `${a}番目から${b}番目へ`, why:'この順番の理由', polite:'丁寧な書き方のため、深刻さが伝わりにくい文面です。', reply:'返信', draft:'AIが用意した返信の下書き', src:'参考にしたヘルプ記事', noSrc:'答えになる記事がないため、担当者が内容を補います。', blank:'一から返信を書きます', send:'返信を送る', ok:'承認して送信', sent:'返信済み', done:'返信しました。', doneOn:'あなたの承認で返信しました。', next:'次の問い合わせへ', all:'7通すべてに返信しました。', again:'最初からやり直す', demo:'お試し用の画面です。実際には送信されません。', noinfo:'重要度も理由も表示されません。読んだ人が、毎回自分で判断します。',
 note:'問い合わせは架空のものです。重要度、理由、返信の下書きは、AIの実際の回答を記録したものです。色を付けた部分は、見やすいように手作業で選びました。',
 bT:'何が良くなるか', bH:['','これまで','Omosaあり'], b:[['対応の順番','届いた順か、「至急」と書いた人が先','被害が大きい人が先'],['返信を書く手間','毎回、一から書く','AIがヘルプ記事をもとに下書きを用意'],['個人情報','カード番号やパスワードが、そのまま見える','担当者とAIには隠して表示'],['AIの間違い','AIだけに任せると、誤った返信が届くことがある','人が承認するまで送られない']],
 cT:'AIに任せきりにしない。', cL:'AIは間違えることも、だまされることもあります。だから前後に5つの確認を置き、最後は人が決めます。', ai:'AI', c:['個人情報を隠す','だます文を探す','被害の大きさを判定','別の規則で再確認','返信の下書きを検査','人が承認する'],
 m:[['16 / 16','急ぐべき問い合わせがすべて、30通中の前の17通に入った'],['46 → 0','AIをだます50通のうち、成功した数。対策なしと対策ありの比較'],['約0.6秒','1通を判定する時間（中央値）']], lim:'まだ弱い点もあります。後から作った新しい攻撃12通のうち、4通は自動では止められません。問い合わせも攻撃もAIが作ったもので、実際のサポート窓口ではまだ使われていません。', more:'試験結果をすべて見る', own:'自分の文で試す', stack:'使用技術', foot:'個人開発のプロジェクトです。開発者:', tech:'設計の詳しい説明', load:'読み込めませんでした。ページを再読み込みしてください。',
 U:{ critical:'最重要', high:'高', normal:'中', low:'低' } },
en: { other:'日本語', title:'Omosa: the inbox that puts people in real trouble first', nT:'Test results', nB:'What gets better', h1:'Help the people in real trouble first.', lead:'Omosa is a tool for customer support teams. An AI reads every message a company receives and puts the most harmful problem first.',
 off:'Without Omosa', on:'With Omosa', sw:'Inbox view', sOff:'A company of 200 can’t work. Their message is waiting in <b>7th place</b>.', sOn:'The company of 200 that can’t work is now <b>first</b>.',
 lOff:'In order of arrival', lOn:'Most harmful first', subj:'Subject', moved:(a, b) => `Moved from ${a} to ${b}`, why:'Why it is in this place', polite:'The polite wording makes it sound less serious than it is.', reply:'Reply', draft:'Draft reply, prepared by the AI', src:'Based on', noSrc:'No help article answers this, so a person fills in the details.', blank:'Write the reply from scratch', send:'Send reply', ok:'Approve and send', sent:'Replied', done:'Reply sent.', doneOn:'Reply sent with your approval.', next:'Next message', all:'You have answered all 7 messages.', again:'Start again', demo:'This is a demo. Nothing is really sent.', noinfo:'No rating and no reason. Whoever reads it has to work that out every time.',
 note:'The messages are made up. The ratings, reasons and drafts are recorded AI answers. The coloured words were picked by hand to make them easy to see.',
 bT:'What gets better', bH:['','Before','With Omosa'], b:[['Who gets help first','Whoever wrote first, or wrote “URGENT”','Whoever has the most serious problem'],['Writing replies','Every reply is written from scratch','The AI prepares a draft from help articles'],['Private data','Card numbers and passwords are in plain view','Hidden from the support team and the AI'],['AI mistakes','An AI working alone could send a wrong answer','Nothing is sent until a person approves it']],
 cT:'The AI never works alone.', cL:'An AI can be wrong, and people can trick it. So there are five checks around it, and a person makes the final decision.', ai:'AI', c:['Hide private data','Look for tricks','Rate the harm','Check again with fixed rules','Check the draft reply','A person approves'],
 m:[['16 / 16','urgent messages landed in the first 17 places of 30'],['46 → 0','of 50 attempts to trick the AI worked, without and with protection'],['0.6 s','to rate one message (the median)']], lim:'It still has weak points. Of 12 newer attacks, 4 can’t be stopped automatically. The messages and attacks were written by an AI, and no real support team has used Omosa yet.', more:'See all the test results', own:'Try your own message', stack:'Built with', foot:'A personal project by', tech:'Read how it was designed', load:'The page didn’t load. Refresh to try again.',
 U:{ critical:'Critical', high:'High', normal:'Normal', low:'Low' } } }
const LV = ['critical', 'high', 'normal', 'low'], $ = id => document.getElementById(id), esc = s => String(s).replace(/[&<>"]/g, c => ({ '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;' })[c])
const calm = matchMedia('(prefers-reduced-motion:reduce)'), small = matchMedia('(max-width:860px)')
let store = null; try { store = window.localStorage } catch {}
let L = store?.getItem('lang') === 'en' ? 'en' : 'ja', t = T[L], D = [], ON = false, pick = 'J01', touched = false
const sent = new Set(), text = {}
const key = () => pick + (ON ? L : 'own'), order = on => on ? [...D].sort((a, b) => LV.indexOf(a.u) - LV.indexOf(b.u)) : D

function list(move) {
  const box = $('list'), was = {}; if (move) box.querySelectorAll('li').forEach(e => { was[e.dataset.id] = e.getBoundingClientRect().top })
  box.innerHTML = order(ON).map((x, n) => {
    const m = x[L], from = D.indexOf(x) + 1, up = ON && n + 1 < from && LV.indexOf(x.u) < 2
    return `<li data-id="${x.id}"><button data-pick="${x.id}" aria-pressed="${x.id === pick}"><i>${n + 1}</i><span class="w"><b>${ON ? m.head : m.subject}</b><small>${ON ? `${t.subj}: ${m.subject}` : x.at}</small></span><span class="r">${ON ? `<span class="u ${x.u}">${t.U[x.u]}</span>` : ''}${sent.has(x.id) ? `<small class="ok">✓ ${t.sent}</small>` : up ? `<small class="up">${t.moved(from, n + 1)}</small>` : ''}</span></button></li>`
  }).join('')
  if (move && !calm.matches) box.querySelectorAll('li').forEach(e => { const d = was[e.dataset.id] - e.getBoundingClientRect().top; if (d) { e.style.zIndex = e.dataset.id === pick ? 2 : 1; e.animate([{ transform:`translateY(${d}px)` }, { transform:'none' }], { duration:900, easing:'cubic-bezier(.3,.7,.2,1)' }).onfinish = () => { e.style.zIndex = '' } } })
}
function mail() {
  const x = D.find(d => d.id === pick), m = x[L], body = esc(m.body), k = key(), isSent = sent.has(pick)
  $('mail').innerHTML = `<div class="top"><h2>${m.subject}</h2>${ON ? `<span class="u big ${x.u}">${t.U[x.u]}</span>` : `<span class="time">${x.at}</span>`}</div>
   <p class="msg">${ON && m.mark ? body.replace(esc(m.mark), s => `<mark>${s}</mark>`) : body}</p>
   ${ON ? `<div class="why"><h3>${t.why}</h3><p>${m.why}${x.soft ? ' ' + t.polite : ''}</p></div>` : `<p class="none">${t.noinfo}</p>`}
   ${isSent ? `<div class="done" role="status"><p>✓ ${sent.size === D.length ? t.all : ON ? t.doneOn : t.done}</p><button class="btn" id="${sent.size === D.length ? 'again' : 'next'}">${sent.size === D.length ? t.again : t.next}</button></div>`
     : `<form id="form"><label for="reply">${ON ? t.draft : t.reply}</label><textarea id="reply" rows="${ON ? 7 : 4}" maxlength="3000" placeholder="${t.blank}"></textarea>${ON ? `<p class="src">${m.src.length ? `${t.src}: ${m.src.join(L === 'ja' ? '、' : ', ')}` : t.noSrc}</p>` : ''}<div class="act"><button class="btn main" id="send">${ON ? t.ok : t.send}</button><span>${t.demo}</span></div></form>`}`
  if (!isSent) { $('reply').value = text[k] ?? (ON ? m.draft : ''); $('send').disabled = !$('reply').value.trim() }
}
function view(move) {
  $('off').setAttribute('aria-pressed', !ON); $('on').setAttribute('aria-pressed', ON); $('app').classList.toggle('is-on', ON)
  $('say').innerHTML = ON ? t.sOn : t.sOff; $('lh').textContent = ON ? t.lOn : t.lOff; list(move); mail()
}
function flip(v) { if (v === ON) return; ON = v; view(true) }
function page() {
  t = T[L]; document.documentElement.lang = L; document.title = t.title; document.querySelectorAll('[data-t]').forEach(e => { e.innerHTML = t[e.dataset.t] }); $('lang').lang = L === 'ja' ? 'en' : 'ja'; $('sw').setAttribute('aria-label', t.sw)
  $('better').innerHTML = `<thead><tr>${t.bH.map(h => h ? `<th scope="col">${h}</th>` : '<td></td>').join('')}</tr></thead><tbody>${t.b.map(([h, x, y]) => `<tr><th scope="row">${h}</th><td data-h="${t.bH[1]}">${x}</td><td data-h="${t.bH[2]}">${y}</td></tr>`).join('')}</tbody>`
  $('checks').innerHTML = t.c.map((x, i) => `<li${i === 2 ? ' class="ai"' : ''}>${i === 2 ? `<small>${t.ai}</small>` : ''}${x}</li>`).join(''); $('nums').innerHTML = t.m.map(([a, b]) => `<div><strong>${a}</strong><p>${b}</p></div>`).join('')
  if (D.length) view()
}
document.addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) return
  if (b.id === 'lang') { L = L === 'ja' ? 'en' : 'ja'; try { store?.setItem('lang', L) } catch {} page(); return }
  if (!D.length) return
  touched = true
  if (b.id === 'off' || b.id === 'on') flip(b.id === 'on')
  else if (b.dataset.pick) { pick = b.dataset.pick; document.querySelectorAll('[data-pick]').forEach(x => x.setAttribute('aria-pressed', x.dataset.pick === pick)); mail(); if (small.matches) $('mail').scrollIntoView({ behavior:calm.matches ? 'auto' : 'smooth', block:'start' }) }
  else if (b.id === 'next') { pick = order(ON).find(x => !sent.has(x.id)).id; list(); mail(); $('mail').focus({ preventScroll:true }) }
  else if (b.id === 'again') { sent.clear(); for (const k in text) delete text[k]; pick = 'J01'; list(); mail(); $('mail').focus({ preventScroll:true }) }
})
document.addEventListener('input', e => { if (e.target.id === 'reply') { touched = true; text[key()] = e.target.value; $('send').disabled = !e.target.value.trim() } })
document.addEventListener('submit', e => { e.preventDefault(); if (!$('reply').value.trim()) return; sent.add(pick); list(); mail(); $('mail').querySelector('.done button').focus({ preventScroll:true }) })
page()
fetch('inbox.json?v=2').then(r => { if (!r.ok) throw 0; return r.json() }).then(d => {
  D = d; ON = calm.matches; view()
  // Show the ordinary inbox first, then switch Omosa on once, unless the visitor has already started.
  if (!ON) { const io = new IntersectionObserver(en => { if (en.some(x => x.isIntersecting)) { io.disconnect(); setTimeout(() => { if (!touched) flip(true) }, 1900) } }, { threshold:.2 }); io.observe($('app')) }
}).catch(() => { $('say').textContent = t.load })
