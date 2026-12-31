(() => {
'use strict';
const URL_ = 'https://wpyhvxtenpqygytglzdd.supabase.co';
const KEY = 'sb_publishable_AlYAf0EEAsqHABwTpbrcgA_bd_1IjzL';
const KAKAO = '8ecac223ed14c3716a765cd89010d16a';
const REDIRECT = 'https://sen-v-2027.github.io/app/';
const sb = supabase.createClient(URL_, KEY, { auth: { detectSessionInUrl: false, flowType: 'implicit' } });
const root = document.getElementById('app'), toastEl = document.getElementById('toast');
const T0 = Date.now(), VER = 22;
try { localStorage.removeItem('senv-look'); } catch (e) {}

const N = { phys: '물리', chem: '화학', bio: '생명' }, TEAMS = ['phys', 'chem', 'bio'];
const ROLE = { member: '부원', lead: '팀장', vice: '부동장', head: '동장' };
const ROOM = { phys: '물리팀', chem: '화학팀', bio: '생명팀', g1: '1학년', g2: '2학년' };
const kst = () => new Date(Date.now() + 9 * 36e5);
const schoolYear = () => { const d = kst(); return Math.max(2027, d.getUTCFullYear() - (d.getUTCMonth() < 2 ? 1 : 0)); };
const grade = (gi) => schoolYear() - 2008 - gi;
const giOf = (g) => schoolYear() - 2008 - g;
const st = { screen: 'load', tab: 'all', space: 'team', month: Math.min(7, Math.max(3, kst().getUTCMonth() + 1)), room: '', posts: [], notices: [], replies: [], photos: [], up: [], upCap: '', upDate: '', people: [], members: [], trash: [], to: null, adminTab: 'wait', sure: '', gen: 0, back: 'home', apply: { name: '', team: '', gi: 0 } };
let me = null, uid = null, busy = false, deep = false;

const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const IC = {
  phys: '<path d="M3 13C7 13 7 5 10 5C13 5 13 27 16 27C19 27 19 5 22 5C25 5 25 13 29 13" fill="none" stroke="#1450E0" stroke-width="3.6"/>',
  chem: '<path d="M6 9L16 20L26 9" fill="none" stroke="#D9430F" stroke-width="3.2"/><circle cx="6" cy="9" r="4" fill="#D9430F"/><circle cx="26" cy="9" r="4" fill="#D9430F"/><circle cx="16" cy="21" r="6.4" fill="#D9430F"/>',
  bio: '<path d="M16 28C5 27 2 17 3 5C12 6 16 13 16 28C16 13 20 6 29 5C30 17 27 27 16 28Z" fill="#0C7A4B"/>' };
const icon = (t, s = 24) => `<svg width="${s}" height="${s}" viewBox="0 0 32 32" aria-hidden="true">${IC[t] || ''}</svg>`;
const MARK = '<svg width="104" viewBox="-22 -22 1000 306" fill="none" stroke="#14181F" stroke-width="44" stroke-miterlimit="10" role="img" aria-label="SEN-V"><path d="M200 0H60A60 60 0 0 0 60 120H140A60 60 0 0 1 140 240H0"/><path d="M256 0H400M256 120H400M256 240H400"/><path d="M456 262V90A80 80 0 0 1 616 90V262"/><path d="M658 130H738"/><path d="M752 -22H802L862 165L922 -22H972L886 262H838Z" fill="#1450E0" stroke="none"/></svg>';
const HOMEMARK = `<button class="mark" data-go="home" aria-label="SEN-V 홈">${MARK}</button>`;
const EMB = document.querySelector('.panel svg').outerHTML;
const SEN = '<svg class="sen" viewBox="-22 -22 720 284" fill="none" stroke="#14181F" stroke-width="44" role="img" aria-label="SEN-V"><path d="M200 0H60A60 60 0 0 0 60 120H140A60 60 0 0 1 140 240H0"/><path d="M256 0H426M256 120H426M256 240H426"/><path d="M496 262V90A90 90 0 0 1 676 90V262"/></svg>';
const ABOUT = `
<section>${[['Integrate.', '융합', '과학과 다른 분야의 지식을 융합적으로 교류하는 역량을 기른다.'], ['Innovate.', '혁신', '과학인의 문제해결력을 기른다.'], ['Impart.', '보편화', '과학 지식을 모두와 나누며 과학인의 책임을 기른다.']].map(([e, k, t]) => `<h2><span lang="en">${e}</span><small>${k}</small></h2><p>${t}</p>`).join('')}</section>
<section><h3>팀</h3><div class="tri">${TEAMS.map((t) => `<div>${icon(t, 44)}<span>${N[t]}팀</span></div>`).join('')}</div></section>
<section><h3>스터디</h3><p>깊이 배우는 심화 스터디와 함께 시험을 준비하는 내신 스터디를 달마다 번갈아 진행할 예정입니다.</p><div class="zz"><svg viewBox="0 0 1000 200" preserveAspectRatio="none" aria-hidden="true"><path d="M70 0H130L300 142L470 0H530L700 142L870 0H930L700 200L500 28L300 200Z" fill="#fff"/></svg>${[3, 4, 5, 6, 7].map((m, i) => `<span class="${m % 2 ? 'up' : ''}" style="left:${i * 20}%"><b>${m}월</b>${m % 2 ? '심화' : '내신'}</span>`).join('')}</div><h4>2학년</h4><p>멘토로 활동하고 싶은 사람은 1학년 내신 스터디에 참가할 수 있습니다.</p><h4>3학년</h4><p>희망하는 선배는 1학년 내신 스터디에 들어가 함께합니다.</p></section>
<section><h3>포럼</h3><p>형식은 간소하게 하고, 심화 개념보다 아이디어를 나눕니다.</p><h4>동아리 내 포럼</h4><p>한 주제를 두고 토론이나 토의를 하거나, 기술 세미나 형식으로 진행할 예정입니다.</p><h4>동아리 간 포럼</h4><p>다른 동아리와 포럼을 열 예정입니다.</p><p><b>SEMO</b> 세렌디피티, MO와 함께<br><b>어셈블리와의 포럼</b></p><p>2027 SEN-V는 외부 포럼을 진행하지 않습니다.</p></section>
<section><h3>친목 활동</h3><p>선후배 사이가 돈독해지도록 친목 활동을 자주 열고자 합니다.</p></section>`;
const BUBBLE = '<svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M2 3H16V13H8L4.5 16V13H2Z"/></svg>';
const CHECK = '<svg width="20" height="16" viewBox="0 0 34 26" aria-hidden="true"><path d="M0 0H8L17 15L26 0H34L17 26Z" fill="currentColor"/></svg>';
const BACK = '<button class="back" data-go="back" aria-label="뒤로"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" aria-hidden="true"><path d="M15 4L7 12L15 20"/></svg></button>';

const missing = () => { const a = st.apply; return !a.name.trim() ? 'name' : !a.team ? 'team' : !a.gi ? 'gi' : ''; };
const applyText = () => ({ name: '이름을 써 주세요', team: '팀을 골라 주세요', gi: '기수를 골라 주세요' }[missing()] || '가입 신청');
const nm = (x) => x.author_name ? `<i class="nm">${esc(x.author_name)}</i> ` : '';
const by = (x, room) => { const g = grade(x.gi); return nm(x) + `${N[x.team]}팀 ${x.gi}기` + (room && ['head', 'vice', 'lead'].includes(x.author_role) ? ', ' + ROLE[x.author_role] : room === 'g1' ? (g === 3 ? ', 3학년' : g === 2 ? ', 멘토' : '') : ''); };
const day = (iso) => { const d = new Date(Date.parse(iso) + 9 * 36e5); return `${d.getUTCMonth() + 1}월 ${d.getUTCDate()}일`; };
const isHead = () => me && me.role === 'head';
const canNotice = () => me && me.role !== 'member';
const isTop = () => !!me && (me.role === 'head' || me.role === 'vice');
const inRoom = (r) => !!me && (me.team === r || (r === 'g1' && (grade(me.gi) === 1 || me.study === 'in')) || (r === 'g2' && grade(me.gi) === 2));
const rooms = () => st.month % 2 ? [me.team, ...TEAMS.filter((t) => t !== me.team)] : ['g2', 'g1'].filter((r) => inRoom(r) || isTop());
const room = () => { const l = rooms(); return l.includes(st.room) ? st.room : (l.find(inRoom) || l[0]); };
const troom = () => (isHead() && st.troom) || me.team;
const studyPosts = (r) => st.posts.filter((p) => p.kind === 'study' && p.room === r && p.month === st.month);
const teamPosts = (r) => st.posts.filter((p) => p.kind === 'team' && p.room === r);
const canWrite = (s) => s === 'notice' ? canNotice() : s === 'study' ? !!room() && (isTop() || (me.role === 'lead' && me.team === room())) : s === 'team' ? troom() === me.team : true;
const post = (id) => st.posts.find((p) => p.id === id);
const ideas = () => st.posts.filter((p) => p.kind === 'idea');

let tid;
const toast = (t) => { toastEl.textContent = t; toastEl.classList.add('on'); clearTimeout(tid); tid = setTimeout(() => toastEl.classList.remove('on'), 2800); };
const run = async (q) => { const { data, error } = await q; if (error) throw error; return data; };
const act = async (f, msg) => {
  if (busy) return; busy = true;
  try { await f(); } catch (e) { console.error(e); toast(msg || (navigator.onLine ? '잠시 후 다시 해 주세요' : '인터넷 연결을 확인해 주세요')); } finally { busy = false; }
};

const loadMe = async () => { const r = await run(sb.from('profiles').select('*').eq('id', uid)); me = r[0] || null; };
const load = async () => {
  const jobs = [
    run(sb.from('posts').select('*,replies!replies_post_id_fkey(count),reactions!reactions_post_id_fkey(kind,user_id)').order('created_at', { ascending: false }).limit(500)),
    run(sb.rpc('list_notices')), run(sb.rpc('list_members')), run(sb.rpc('list_trash'))];
  if (isHead()) jobs.push(run(sb.from('profiles').select('*').order('created_at')));
  const [p, n, l, x, m] = await Promise.all(jobs);
  st.posts = p.map((x) => ({ ...x, count: x.replies && x.replies[0] ? x.replies[0].count : 0 }));
  st.notices = n; st.members = l; st.trash = x; if (m) st.people = m;
};
const loadReplies = async (id, c = 'post_id') => { st.replies = await run(sb.from('replies').select('*,reactions(kind,user_id)').eq(c, id).order('created_at')); };
const reReply = async () => { const n = st.screen === 'one'; await loadReplies(st.cur, n ? 'notice_id' : 'post_id'); const x = n ? st.notices.find((y) => y.id === st.cur) : post(st.cur); if (x) x.count = st.replies.length; };

const nav = (cur) => `<div class="nav"><nav aria-label="메뉴">${[['home', '홈'], ['feed', '아이디어'], ['team', '팀'], ['notice', '공지']].map(([k, n]) => `<button data-go="${k === 'team' ? st.space : k}"${cur === k || (k === 'team' && cur === 'study') ? ' aria-current="page"' : ''}>${n}</button>`).join('')}</nav>${!canWrite(cur) ? '<button class="plus none" data-do="locked" aria-disabled="true" aria-label="쓰기"><svg width="28" height="28" viewBox="0 0 28 28" fill="none" stroke="currentColor" stroke-width="3.2" aria-hidden="true"><path d="M14 3V25M3 14H25"/></svg></button>' : '<button class="plus" data-go="write" aria-label="쓰기"><svg width="28" height="28" viewBox="0 0 28 28" fill="none" stroke="currentColor" stroke-width="3.2" aria-hidden="true"><path d="M14 3V25M3 14H25"/></svg></button>'}</div>`;
const B0 = '\uE000', B1 = '\uE001', L0 = '\uE002', L1 = '\uE003', MK = /[\uE000-\uE003]/g;
const rich = (t) => { let b = false, l = false; return String(t || '').split(/([\uE000-\uE003])/).map((x) => { if (x === B0) b = true; else if (x === B1) b = false; else if (x === L0) l = true; else if (x === L1) l = false; else if (x) { let h = esc(x); if (l) h = `<font size="5">${h}</font>`; return b ? `<b>${h}</b>` : h; } return ''; }).join(''); };
const unrich = (el) => {
  const base = parseFloat(getComputedStyle(el).fontSize) + 2, runs = [];
  const add = (t, b, l) => { const z = runs[runs.length - 1]; if (z && z.b === b && z.l === l) z.t += t; else runs.push({ t, b, l }); };
  const walk = (n) => { for (const c of n.childNodes) {
    if (c.nodeType === 3) { const s = getComputedStyle(c.parentNode); add(c.data.replace(MK, '').replace(/\u00a0/g, ' '), +s.fontWeight >= 600, parseFloat(s.fontSize) > base); }
    else if (c.nodeName === 'BR') add('\n', false, false);
    else { if (/^(DIV|P)$/.test(c.nodeName) && runs.length && !runs[runs.length - 1].t.endsWith('\n')) add('\n', false, false); walk(c); } } };
  walk(el);
  return runs.map((x) => x.t.trim() ? (x.b ? B0 : '') + (x.l ? L0 : '') + x.t + (x.l ? L1 : '') + (x.b ? B1 : '') : x.t).join('').replace(/^\s+|\s+$/g, '');
};
const FACE = (c, inner) => `<svg width="26" height="26" viewBox="0 0 26 26" aria-hidden="true"><circle cx="13" cy="13" r="12" fill="${c}"/><g fill="none" stroke="#fff" stroke-width="2.3">${inner}</g></svg>`;
const REACT = {
  heart: ['하트', '<svg width="26" height="26" viewBox="0 0 26 26" aria-hidden="true"><path d="M13 24L2.600 13.200A6.200 6.200 0 0 1 13 6.200A6.200 6.200 0 0 1 23.400 13.200Z" fill="#E5342B"/></svg>'],
  ok: ['오케이', FACE('#1450E0', '<circle cx="8.700" cy="13" r="3.100"/><path d="M15 9V17M20 9L15.200 13.400L20 17"/>')],
  joy: ['기쁨', FACE('#E69A00', '<path d="M6.500 11.500Q8.500 8 10.500 11.500M15.500 11.500Q17.500 8 19.500 11.500M7.500 15Q13 22 18.500 15"/>')],
  sad: ['슬픔', FACE('#5B7FA6', '<path d="M8.500 9V12M17.500 9V12M8.500 19Q13 14 17.500 19"/>')],
  angry: ['화남', FACE('#B3261E', '<path d="M6.500 8.500L11 11M19.500 8.500L15 11M8.500 19H17.500"/>')] };
const KINDS = Object.keys(REACT);
const reactBar = (c, my, t, all) => { const l = KINDS.filter((k) => all || c[k]); return l.map((k) => `<button class="rx" aria-pressed="${my === k}" aria-label="${REACT[k][0]}${c[k] ? ' ' + c[k] : ''}" data-react="${k}" data-t="${t}">${REACT[k][1]}${c[k] ? `<span>${c[k]}</span>` : ''}</button>`).join(''); };
const tally = (c) => { const n = {}; let my = null; (c.reactions || []).forEach((x) => { n[x.kind] = (n[x.kind] || 0) + 1; if (x.user_id === uid) my = x.kind; }); return [n, my]; };
const minis = (n) => { const l = KINDS.filter((k) => n && n[k]), t = l.reduce((a, k) => a + n[k], 0); return t ? `<span class="mini">${l.map((k) => REACT[k][1]).join('')}</span>${t}` : ''; };
const replyReacts = (c) => { const [n, my] = tally(c); const open = st.pick === c.id; return `<div class="rxs">${reactBar(n, my, 'r' + c.id, open)}<button class="rx add" data-pick="${c.id}" aria-expanded="${open}" aria-label="공감">${open ? '<svg width="26" height="26" viewBox="0 0 26 26" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true"><path d="M7 7L19 19M19 7L7 19"/></svg>' : '<svg width="26" height="26" viewBox="0 0 26 26" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="11.500" cy="14.500" r="9"/><path d="M8.500 12V13.500M14.500 12V13.500M7.500 17Q11.500 21 15.500 17M22 2V9M18.500 5.500H25.500"/></svg>'}</button></div>`; };
const card = (p, sm) => {
  const a = p.a && post(p.a), b = p.b && post(p.b);
  return `<button class="item${sm ? ' sm' : ''}" data-post="${p.id}">${a && b ? `<span class="pair"><i style="font-style:normal">${icon(a.team, 22)}<span>${esc(a.title)}</span></i><i style="font-style:normal">${icon(b.team, 22)}<span>${esc(b.title)}</span></i></span><svg class="joinv full" style="margin:0 0 12px" viewBox="0 0 342 64" aria-hidden="true"><path d="M0 0H58L171 38L284 0H342L171 64Z" fill="#1450E0"/></svg>` : ''}<b>${esc(p.title)}</b><span class="meta">${icon(p.team)}<span>${by(p, p.room)}</span><span class="n">${minis(tally(p)[0])}<i class="gap"></i>${BUBBLE}${p.count}</span></span></button>`;
};
const chip = (on, attr, label) => `<button class="chip" aria-pressed="${!!on}" ${attr}>${label}</button>`;
const saw = (c, rm, nest, kids) => `<div class="reply${st.to === c.id ? ' on' : ''}" data-r="${c.id}"><div class="who">${icon(c.team, 20)}<span>${by(c, rm)}</span>${c.author_id === uid || isHead() ? del('reply', c.id) : ''}</div><p>${esc(c.body)}</p><div class="rline">${replyReacts(c)}${nest && !c.parent_id ? `<button class="link" data-to="${c.id}" aria-pressed="${st.to === c.id}">답글</button>` : ''}</div>${kids || ''}</div>`;
const thread = (rm, nest) => {
  const kids = {}, top = []; st.replies.forEach((c) => { if (!c.parent_id) return top.push(c); (kids[c.parent_id] = kids[c.parent_id] || []).push(c); });
  Object.keys(kids).forEach((k) => { if (!top.some((c) => c.id === +k)) top.push({ id: +k, gone: 1 }); }); top.sort((a, b) => a.id - b.id);
  const sub = (id) => kids[id] ? `<div class="kids">${kids[id].map((c) => saw(c, rm)).join('')}</div>` : '';
  return `<div style="margin-top:28px">${top.map((c) => c.gone ? `<div class="reply"><p class="gone">지운 댓글이에요</p>${sub(c.id)}</div>` : saw(c, rm, nest, sub(c.id))).join('')}</div>`;
};
const sayBar = (t) => { const to = st.to && st.replies.find((c) => c.id === st.to); if (to) t = to.author_name ? `${esc(to.author_name)}에게 답글` : '답글 달기'; return `<form class="say">${to ? '<button type="button" class="x" data-to="0" aria-label="답글 취소"><svg width="20" height="20" viewBox="0 0 26 26" fill="none" stroke="currentColor" stroke-width="2.6" aria-hidden="true"><path d="M6 6L20 20M20 6L6 20"/></svg></button>' : ''}<input id="say" aria-label="${t}" placeholder="${t}" maxlength="1000" autocomplete="off"><button aria-label="보내기"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" aria-hidden="true"><path d="M12 20V4M5 11L12 4L19 11"/></svg></button></form>`; };
const nstat = (n) => { return `<span class="nstat">${minis(n.reacts)}${n.count ? `<span class="cnt">${BUBBLE}${n.count}</span>` : ''}<span class="seen${n.done ? ' on' : ''}">${CHECK}${n.seen}</span></span>`; };
const here = () => { const e = st.edit, k = e ? e.kind : { feed: 'idea' }[st.back] || st.back, p = (e && k !== 'notice' && post(e.id)) || { room: k === 'study' ? room() : me.team, month: st.month };
  return ({ notice: '전체 공지', idea: '아이디어', team: ROOM[p.room], study: `${p.month}월 ${ROOM[p.room]} ${p.month % 2 ? '심화' : '내신'} 스터디` }[k] || '') + (e ? ' 고치기' : ''); };
const spaces = (cur) => `<div class="top">${HOMEMARK}<div class="tabs lg sp">${[['team', '팀'], ['study', '스터디']].map(([k, n]) => `<button aria-pressed="${cur === k}" data-go="${k}">${n}</button>`).join('')}</div></div>`;
const board = (all, r, s) => all.filter((p) => p.pinned).map((p) => `<button class="pin" data-post="${p.id}"><b>${esc(p.title)}</b><span>${by(p, r)}</span></button>`).join('') + `<div style="margin-top:18px">${all.filter((p) => !p.pinned).map((p) => card(p, 1)).join('') || (all.length ? '' : `<p class="empty">${canWrite(s) ? '첫 글을 남겨 보세요' : '아직 글이 없어요'}</p>`)}</div>`;
const RANK = { head: 0, vice: 1, lead: 2, member: 3 };
const byTeam = (l, own) => (own ? [me.team, ...TEAMS.filter((t) => t !== me.team)] : TEAMS).map((t) => [t, l.filter((p) => p.team === t).sort((a, b) => RANK[a.role] - RANK[b.role] || a.gi - b.gi || a.name.localeCompare(b.name, 'ko'))]).filter((x) => x[1].length);
const gens = (l) => [...new Set([giOf(3), giOf(2), giOf(1), ...l.map((p) => p.gi)])].sort((a, b) => a - b);
const genOf = (l) => st.gen ? l.filter((p) => p.gi === st.gen) : l;
const genTabs = (l) => `<div class="tabs gens" role="group" aria-label="기수">${[0, ...gens(l)].map((g) => `<button aria-pressed="${st.gen === g}" data-gen="${g}">${g ? g + '기' : '전체'}</button>`).join('')}</div>`;
const noGen = () => `<p class="empty">${st.gen ? st.gen + '기 부원이 아직 없어요' : '아직 부원이 없어요'}</p>`;
const squad = (t, l, f) => `<section class="squad"><h2>${icon(t, 28)}<span>${N[t]}팀</span><small>${l.length}명</small></h2>${l.map(f).join('')}</section>`;
const waiting = () => st.people.filter((p) => p.status === 'wait').length + st.people.filter((p) => p.study === 'ask').length;

const V = {
  login: () => `<div class="login"><svg class="v" viewBox="0 0 390 560" preserveAspectRatio="none" aria-hidden="true"><path d="M0 0H76L195 344L314 0H390L195 548Z" fill="#1450E0"/></svg>${SEN}<h1 lang="en">Integrate.<br>Innovate.<br>Impart.</h1><button class="kakao" data-do="login"><svg width="20" height="19" viewBox="0 0 20 19" aria-hidden="true"><path d="M10 0C4.5 0 0 3.5 0 7.8c0 2.8 1.900 5.200 4.700 6.600l-1 3.700c-.1.4.3.7.6.5l4.400-2.900c.4 0 .9.1 1.300.1 5.500 0 10-3.500 10-8S15.500 0 10 0z" fill="#000"/></svg>카카오 로그인</button></div>`,
  apply: () => { const a = st.apply; return `<div class="screen"><div class="top"><button class="back" data-do="logout" aria-label="뒤로">${BACK.match(/<svg.*<\/svg>/)[0]}</button></div><div class="scroll" style="display:flex;flex-direction:column;gap:40px;padding-top:20px"><input class="name" id="name" aria-label="이름" placeholder="이름을 써 주세요" maxlength="20" autocomplete="name" value="${esc(a.name)}"><div class="grid3" role="group" aria-label="팀">${TEAMS.map((t) => `<button class="pick tall" aria-pressed="${a.team === t}" data-team="${t}">${icon(t, 38)}<span>${N[t]}팀</span></button>`).join('')}</div><div class="grid3" role="group" aria-label="기수">${[3, 2, 1].map((g) => `<button class="pick" aria-pressed="${a.gi === giOf(g)}" data-gi="${giOf(g)}">${giOf(g)}기</button>`).join('')}</div></div><button class="cta${missing() ? ' off' : ''}" data-do="apply">${applyText()}</button></div>`; },
  wait: () => `<div class="screen"><div class="top"><span class="mark">${MARK}</span></div><div class="scroll"><svg class="waitv" viewBox="0 0 342 250" style="display:block;width:100%;max-height:38vh;margin-top:32px" aria-hidden="true"><path d="M0 0H72L171 142L171 246Z" fill="#1450E0"/><path class="r" d="M342 0H270L171 142L171 246Z"/></svg><h1 class="big" style="margin-top:40px">동장의 승인을<br>기다리고 있어요</h1><div class="who" style="margin-top:18px;font-size:17px">${icon(me.team, 26)}<span>${esc(me.name)}, ${by(me)}</span></div></div><div style="padding:0 24px 28px;display:flex;gap:24px"><button class="link" data-do="reapply">다시 쓰기</button><button class="link" data-do="logout">로그아웃</button></div></div>`,
  home: () => {
    const n = st.notices.find((x) => !x.done) || st.notices.find((x) => x.pinned) || st.notices[0], r = room(), i = ideas()[0], s = [...teamPosts(me.team), ...(r ? studyPosts(r) : [])].sort((a, b) => a.created_at < b.created_at ? 1 : -1)[0], sp = s && s.kind === 'study';
    return `<div class="home"><div class="rows"><button data-go="${n ? 'one:' + n.id : 'notice'}"><small${n && !n.done ? ' class="new"' : ''}>공지</small><span>${n ? esc(n.title) : '아직 공지가 없어요'}</span></button><button data-go="${sp ? 'study' : 'team'}"><small>${sp ? `${ROOM[r]} ${st.month % 2 ? '심화' : '내신'} 스터디` : ROOM[me.team]}</small><span>${s ? esc(s.title) : '첫 글을 남겨 보세요'}</span></button><button ${i ? `data-post="${i.id}"` : 'data-go="feed"'}><small>아이디어</small><span>${i ? esc(i.title) : '첫 아이디어를 남겨 보세요'}</span></button></div>${!pkey || belled() || flag('senv-nobell') ? '' : '<div class="bell"><button data-do="bell"><svg width="22" height="24" viewBox="0 0 22 24" fill="none" stroke="currentColor" stroke-width="2.4" aria-hidden="true"><path d="M4 17V10.500A7 7 0 0 1 18 10.500V17M1 17H21M8 21.500H14"/></svg>공지 알림 받기</button><button data-do="nobell" aria-label="닫기"><svg width="18" height="18" viewBox="0 0 26 26" fill="none" stroke="currentColor" stroke-width="2.8" aria-hidden="true"><path d="M5 5L21 21M21 5L5 21"/></svg></button></div>'}${nav('home')}</div><div class="panel${st.drop ? ' load' : ''}"><button class="pull" aria-label="센브이 소개" aria-expanded="false">${EMB}</button><div class="about" inert>${ABOUT}</div></div><button class="mebtn alb" data-do="album" aria-label="사진첩"><svg width="28" height="28" viewBox="0 0 28 28" fill="none" stroke="currentColor" stroke-width="2.4" aria-hidden="true"><path d="M3 4H25V24H3Z"/><path d="M3 20L10 12.500L15 18L18 15L25 21"/><circle cx="18.500" cy="9.500" r="1.600"/></svg></button><button class="mebtn" data-go="me" aria-label="내 정보${isHead() && waiting() ? ', 새 신청 ' + waiting() + '개' : ''}"><svg width="26" height="26" viewBox="0 0 26 26" fill="none" stroke="currentColor" stroke-width="2.4" aria-hidden="true"><circle cx="13" cy="8.500" r="4.500"/><path d="M4 23C4 17.500 8 15.500 13 15.500S22 17.500 22 23"/></svg>${isHead() && waiting() ? '<i class="dot"></i>' : ''}</button>`;
  },
  feed: () => { const l = ideas().filter((p) => st.tab === 'all' || p.team === st.tab); return `<div class="screen"><div class="top">${HOMEMARK}</div><div class="tabs" style="padding:0 24px 8px">${[['all', '전체'], ...TEAMS.map((t) => [t, N[t]])].map(([k, n]) => `<button aria-pressed="${st.tab === k}" data-tab="${k}">${n}</button>`).join('')}</div><div class="scroll" style="padding-top:0">${l.map((p) => card(p)).join('') || '<p class="empty">첫 아이디어를 남겨 보세요</p>'}</div>${nav('feed')}</div>`; },
  team: () => { const r = troom(); return `<div class="screen">${spaces('team')}<div class="scroll" style="padding-top:22px"><div style="display:flex;align-items:center;gap:12px">${icon(r, 40)}<h1 class="big">${ROOM[r]}</h1><button class="link" style="margin-left:auto" data-go="members">부원 ${st.members.filter((p) => p.team === r).length}명</button></div>${isHead() ? `<div class="chips" style="margin:16px 0 22px">${[me.team, ...TEAMS.filter((t) => t !== me.team)].map((t) => chip(t === r, `data-troom="${t}"`, N[t])).join('')}</div>` : '<div style="height:22px"></div>'}${board(teamPosts(r), r, 'team')}</div>${nav('team')}</div>`; },
  study: () => {
    const l = rooms(), r = room(), g = grade(me.gi), deep = st.month % 2, all = r ? studyPosts(r) : [];
    const ask = !deep && g >= 2 && me.study !== 'in' ? `<button class="chip ${me.study === 'ask' ? 'wait' : 'blue'}" data-do="ask">${me.study === 'ask' ? '승인 기다리는 중' : g === 2 ? '1학년 멘토 신청' : '1학년 스터디 참여 신청'}</button>` : '';
    return `<div class="screen">${spaces('study')}<div class="zig"><svg viewBox="0 0 1000 200" preserveAspectRatio="none" aria-hidden="true"><path d="M70 0H130L300 142L470 0H530L700 142L870 0H930L700 200L500 28L300 200Z" fill="#D5DAE1"/></svg>${[3, 4, 5, 6, 7].map((m, i) => `<button class="${m % 2 ? 'up' : ''}" style="left:${i * 20}%" aria-pressed="${m === st.month}" data-month="${m}">${m}월</button>`).join('')}</div><div class="scroll" style="padding-top:20px"><h1 class="big">${r ? ROOM[r] + '<br>' : ''}${deep ? '심화' : '내신'} 스터디</h1><div class="chips" style="margin:16px 0 22px">${l.length > 1 ? l.map((k) => chip(k === r, `data-room="${k}"`, deep ? N[k] : ROOM[k])).join('') : ''}${ask}</div>${r ? board(all, r, 'study') : ''}</div>${nav('study')}</div>`;
  },
  notice: () => `<div class="screen"><div class="top">${HOMEMARK}</div><div class="scroll">${st.notices.filter((n) => n.pinned).map((n) => `<button class="pin" data-go="one:${n.id}"><b>${esc(n.title)}</b><span class="nline"><i>${day(n.created_at)}</i>${nstat(n)}</span></button>`).join('')}${st.notices.some((n) => n.pinned) ? '<div style="height:18px"></div>' : ''}${st.notices.filter((n) => !n.pinned).map((n) => `<button class="item" data-go="one:${n.id}"><span class="who nline"><i>${day(n.created_at)}</i>${nstat(n)}</span><b style="margin-top:8px">${esc(n.title)}</b></button>`).join('') || (st.notices.length ? '' : '<p class="empty">아직 공지가 없어요</p>')}</div>${nav('notice')}</div>`,
  one: () => { const n = st.notices.find((x) => x.id === st.cur); if (!n) return V.notice(); return `<div class="screen"><div class="top">${BACK}${tools('notice', n.mine, isTop() ? `<button class="link" data-do="pin">${n.pinned ? '고정 풀기' : '고정'}</button>` : '')}</div><div class="scroll"><div class="who"><span>${nm(n)}${ROLE[n.author_role] || ''}, ${day(n.created_at)}${n.edited_at ? ', 수정됨' : ''}</span></div><h1 class="big" style="margin-top:12px">${esc(n.title)}</h1><p class="text" style="margin-top:20px">${rich(n.body)}</p><button class="cta inl${n.done ? ' done' : ''}" data-do="check" aria-pressed="${n.done}">${CHECK}${n.done ? n.seen + '명이 확인했어요' : '확인'}</button><div class="rxs big5">${reactBar(n.reacts || {}, n.my, 'n' + n.id, true)}</div>${thread('notice', 1)}</div>${sayBar('댓글 달기')}</div>`; },
  post: () => {
    const p = post(st.cur); if (!p) return V.feed();
    const w = p.kind === 'idea' || inRoom(p.room) || (p.kind === 'study' && isTop());
    return `<div class="screen"><div class="top">${BACK}${tools('post', p.author_id === uid)}</div><div class="scroll"><div class="who">${icon(p.team)}<span>${by(p, p.room)}, ${day(p.created_at)}${p.edited_at ? ', 수정됨' : ''}</span></div><h1 class="big" style="margin-top:14px">${esc(p.title)}</h1>${p.body ? `<p class="text" style="margin-top:16px">${rich(p.body)}</p>` : ''}<div class="rxs big5">${reactBar(...tally(p), 'p' + p.id, true)}</div>${p.kind === 'idea' && ideas().length > 1 ? '<button data-go="join" class="joinbtn">다른 아이디어와 잇기<svg width="20" height="16" viewBox="0 0 34 26" aria-hidden="true"><path d="M0 0H8L17 15L26 0H34L17 26Z" fill="currentColor"/></svg></button>' : ''}${thread(p.room, p.kind === 'idea')}</div>${w ? sayBar('생각 보태기') : ''}</div>`;
  },
  join: () => {
    const p = post(st.cur), o = st.other && post(st.other); if (!p) return V.feed();
    const half = (x) => `<div style="display:flex;flex-direction:column;gap:8px;min-width:0">${icon(x.team)}<span style="display:-webkit-box;-webkit-line-clamp:4;-webkit-box-orient:vertical;overflow:hidden">${esc(x.title)}</span></div>`;
    return `<div class="screen"><div class="top">${BACK}</div><div style="flex:none;padding:8px 24px 0;display:grid;grid-template-columns:1fr 1fr;gap:24px;font-size:17px;line-height:1.38;font-weight:var(--b);letter-spacing:-.03em;height:128px">${half(p)}${o ? half(o) : ''}</div><svg class="joinv${o ? ' full' : ''}" style="flex:none;height:22vh" preserveAspectRatio="none" viewBox="0 0 390 190" aria-hidden="true"><path d="M24 0H100L195 112L195 182Z" fill="#1450E0"/><path class="r" d="M366 0H290L194.500 112L194.500 182Z"/></svg>${o ? '<div class="scroll" style="padding-top:20px"><textarea class="title" id="title" style="height:100%;text-align:center;font-size:26px" maxlength="200" aria-label="둘을 이은 새 아이디어" placeholder="둘을 이으면?"></textarea></div><button class="cta" data-do="join">잇기</button>' : `<div class="scroll">${ideas().filter((x) => x.id !== p.id).map((x) => `<button data-other="${x.id}" style="width:100%;padding:16px 0;border-top:1px solid #D5DAE1;display:flex;gap:12px;align-items:center;font-size:17px;line-height:1.4;font-weight:var(--m)">${icon(x.team)}<span>${esc(x.title)}</span></button>`).join('')}</div>`}</div>`;
  },
  write: () => `<div class="screen"><div class="top">${BACK}<span class="here">${here()}</span></div><div class="scroll" style="display:flex;flex-direction:column">${['team', 'study'].includes(st.edit ? st.edit.kind : st.back) ? `<div class="chips" style="margin-bottom:24px">${chip(!st.pin, 'data-pin=""', '글')}${chip(st.pin, 'data-pin="1"', '공지')}</div>` : ''}<textarea class="title" id="title" rows="3" maxlength="200" aria-label="제목" placeholder="${st.back === 'notice' || st.pin ? '무엇을 알릴까?' : st.back === 'team' ? '무엇을 해 볼까?' : st.back === 'study' ? '무엇을 공부할까?' : '무엇이 궁금해?'}">${esc(st.dTitle)}</textarea><div class="tools rule" role="group" aria-label="글씨"><button data-fmt="bold" aria-pressed="false" aria-label="굵게" style="font-weight:800">가</button><button data-fmt="big" aria-pressed="false" aria-label="크게" style="font-size:27px">가</button></div><div class="text edit" id="body" contenteditable="true" role="textbox" aria-multiline="true" aria-label="자세한 내용" data-ph="자세한 내용">${rich(st.dBody)}</div></div><button class="cta" data-do="post">${st.edit ? '저장' : '올리기'}</button></div>`,
  album: () => { const g = []; st.photos.forEach((p) => { const z = g[g.length - 1]; if (z && z.d === p.taken_on) z.l.push(p); else g.push({ d: p.taken_on, l: [p] }); });
    return `<div class="screen"><div class="top">${BACK}</div><div class="scroll">${g.map((x) => `<section class="day"><h2>${dayOf(x.d)}</h2><div class="ph n${Math.min(3, x.l.length)}">${x.l.map((p) => `<button data-photo="${p.id}" aria-label="${esc(`${dayOf(p.taken_on)} 사진${p.caption ? ', ' + p.caption : ''}`)}"><img src="${esc(url(p, 1))}" alt="" loading="lazy"${x.l.length === 1 ? ` style="aspect-ratio:${Math.max(.8, Math.min(1.8, p.w / p.h))}"` : ''}></button>`).join('')}</div></section>`).join('') || '<p class="empty">첫 사진을 올려 보세요</p>'}</div><label class="cta" tabindex="0" role="button"><svg width="24" height="24" viewBox="0 0 28 28" fill="none" stroke="currentColor" stroke-width="3.2" aria-hidden="true"><path d="M14 3V25M3 14H25"/></svg>사진 올리기<input type="file" id="files" accept="image/*" multiple hidden></label></div>`; },
  photo: () => { const p = st.photos.find((x) => x.id === st.cur); if (!p) return V.album(); return `<div class="screen dark"><div class="top">${BACK}${p.author_id === uid || isTop() ? del('photo') : ''}</div><div class="reel" tabindex="0" aria-label="사진">${st.photos.map((x) => `<div data-id="${x.id}"><img src="${esc(url(x))}" alt="${esc(x.caption || dayOf(x.taken_on) + ' 사진')}" loading="lazy" width="${x.w}" height="${x.h}"></div>`).join('')}</div><div class="cap">${photoCap(p)}</div></div>`; },
  upload: () => `<div class="screen"><div class="top">${BACK}</div><div class="scroll"><div class="ph n${Math.min(3, st.up.length)}" style="margin-bottom:28px">${st.up.map((u) => `<div><img src="${u.src}" alt=""></div>`).join('')}</div><input type="date" class="field" id="pdate" aria-label="찍은 날짜" min="2015-01-01" max="${kst().toISOString().slice(0, 10)}" value="${st.upDate || st.up[0].date}"><input class="field" id="pcap" aria-label="한마디" placeholder="한마디" maxlength="200" autocomplete="off" value="${esc(st.upCap)}"></div><button class="cta" data-do="upload">올리기</button></div>`,
  members: () => `<div class="screen"><div class="top">${BACK}</div>${genTabs(st.members)}<div class="scroll">${byTeam(genOf(st.members), 1).map(([t, l]) => squad(t, l, (p) => `<div class="mate"><b>${esc(p.name)}</b><span>${p.gi}기${p.role === 'member' ? '' : ', ' + ROLE[p.role]}</span></div>`)).join('') || noGen()}</div></div>`,
  trash: () => `<div class="screen"><div class="top">${BACK}<span class="here">휴지통</span></div><div class="scroll">${st.trash.map((x) => { const key = 'bin' + x.kind + x.id, on = st.sure === key, at = `data-kind="${x.kind}" data-bid="${x.id}"`;
    return `<div class="bin"><div class="who"><span>${x.kind === 'notice' ? '공지' : x.kind === 'idea' ? '아이디어' : x.kind === 'team' ? ROOM[x.room] : `${x.month}월 ${ROOM[x.room]} 스터디`}${x.author_name ? ', ' + esc(x.author_name) : ''}</span><small>${x.days_left}일 남음</small></div><b>${esc(x.title)}</b><div><button class="link blue" data-bin="back" ${at}>되살리기</button><button class="link${on ? ' red' : ''}" data-bin="gone" ${at}>${on ? '정말 완전히 지우기' : '완전히 지우기'}</button></div></div>`; }).join('') || '<p class="empty">휴지통이 비어 있어요</p>'}</div></div>`,
  me: () => `<div class="screen"><div class="top">${BACK}</div><div class="scroll"><h1 class="big">${esc(me.name)}</h1><div class="who" style="margin-top:14px;font-size:17px">${icon(me.team, 26)}<span>${by(me)}, ${ROLE[me.role]}</span></div><div class="mine"><button data-go="members" class="item"><b>부원</b><b>${st.members.length}</b></button><button data-go="trash" class="item"><b>휴지통</b><b>${st.trash.length || ''}</b></button>${pkey ? `<button data-do="bell" class="item" role="switch" aria-checked="${belled()}"><b>공지 알림</b><i class="sw"></i></button>` : ''}${isHead() ? `<button data-go="admin" class="item"><b>동장 관리</b><b style="color:#1450E0">${waiting() || ''}</b></button>` : ''}</div></div><div style="padding:0 24px 28px;display:flex;gap:24px"><button class="link" data-do="logout">로그아웃</button>${isHead() ? '' : `<button class="link${st.sure === 'leave' ? ' red' : ''}" data-do="leave">${st.sure === 'leave' ? '정말 탈퇴' : '탈퇴'}</button>`}</div></div>`,
  admin: () => {
    const w = st.people.filter((p) => p.status === 'wait'), m = st.people.filter((p) => p.status === 'in'), s = m.filter((p) => p.study === 'ask'), t = st.adminTab, l = { wait: w, study: s, mem: m }[t];
    return `<div class="screen"><div class="top">${BACK}</div><div class="tabs lg" style="padding:8px 24px 0">${[['wait', '가입', w], ['study', '스터디', s], ['mem', '부원', m]].map(([k, n, a]) => `<button aria-pressed="${t === k}" data-atab="${k}">${n} ${a.length}</button>`).join('')}</div>${t === 'mem' ? genTabs(m) : ''}<div class="scroll">${((f) => t === 'mem' ? byTeam(genOf(l)).map(([k, a]) => squad(k, a, f)).join('') : l.map(f).join(''))((p) => { const no = st.sure === p.id, x = grade(p.gi) === 2 ? '1학년 멘토' : '1학년 스터디 참여';
      return `<div class="adm"><div style="display:flex;justify-content:space-between;align-items:center;gap:12px"><div><div style="font-size:24px;font-weight:var(--b);letter-spacing:-.035em">${esc(p.name)}</div><div class="who" style="margin-top:6px">${t === 'mem' ? '' : icon(p.team)}<span>${t === 'mem' ? p.gi + '기' : by(p)}${p.role === 'head' && t === 'mem' ? ', 동장' : ''}${t === 'study' || (t === 'mem' && p.study === 'in') ? ', ' + x : ''}</span></div></div>${t === 'mem' && p.id !== uid ? `<button class="link${no ? ' red' : ''}" style="text-decoration:none;font-size:15px" data-no="${p.id}">${no ? '정말 내보내기' : '내보내기'}</button>` : ''}</div>${t === 'mem' ? (p.role === 'head' ? '' : `<div class="grid3" style="margin-top:14px;gap:8px">${['member', 'lead', 'vice'].map((r) => chip(p.role === r, `data-role="${r}" data-id="${p.id}" style="padding:0;font-size:15px"`, ROLE[r])).join('')}</div>${p.study === 'in' ? `<button class="link" style="font-size:15px;margin-top:6px" data-unstudy="${p.id}">${x} 끝내기</button>` : ''}`) : `<div style="margin-top:16px;display:grid;grid-template-columns:2fr 1fr;gap:10px"><button class="go" data-ok="${p.id}">승인</button><button class="chip${no ? ' red' : ''}" style="min-height:50px;padding:0" data-no="${p.id}">${no ? '정말 거절' : '거절'}</button></div>`}</div>`; }) || (t === 'mem' ? noGen() : '<p class="empty">새 신청이 없어요</p>')}</div></div>`;
  }
};
const tools = (k, mine, extra = '') => mine || extra || isHead() ? `<div style="display:flex;gap:20px">${extra}${mine ? '<button class="link" data-do="edit">고치기</button>' : ''}${mine || isHead() ? del(k) : ''}</div>` : '';
const del = (k, id = '') => { const key = k + id, on = st.sure === key; return `<button class="link${on ? ' red' : ''}" data-del="${k}" data-id="${id}">${on ? '정말 지우기' : '지우기'}</button>`; };

const curtain = (p, live) => {
  const el = root.querySelector('.panel'); if (!el) return; const H = el.offsetHeight, D = H - 201;
  st.p = Math.max(0, Math.min(1, p)); el.classList.toggle('drag', !!live);
  root.style.setProperty('--p', st.p); root.style.setProperty('--d', st.p * D + 'px'); root.style.setProperty('--e', st.p * (H - 82) + 'px');
  if (live) return;
  const on = st.p === 1; if (on === !!st.open) return; st.open = on;
  el.querySelector('.about').inert = !on; el.querySelector('.pull').setAttribute('aria-expanded', on); root.querySelector('.home').inert = on; root.querySelectorAll('.mebtn').forEach((b) => { b.inert = on; });
  if (on) { try { localStorage.setItem('senv-pulled', '1'); } catch (e) {} if (!deep) { history.pushState(null, ''); deep = true; } } else setTimeout(() => { const a = root.querySelector('.about'); if (a && !st.open) a.scrollTop = 0; }, 600);
};
let pull = null;
root.addEventListener('pointerdown', (e) => { if (!e.target.closest('.pull') || e.button) return; const h = root.querySelector('.panel').offsetHeight; pull = { y: e.clientY, p: st.open ? 1 : 0, D: h - 201, t: e.timeStamp, ly: e.clientY, v: 0, moved: false }; e.target.closest('.pull').setPointerCapture(e.pointerId); });
root.addEventListener('pointermove', (e) => { if (!pull) return; const dy = e.clientY - pull.y; if (Math.abs(dy) > 6) pull.moved = true; if (!pull.moved) return; pull.v = (e.clientY - pull.ly) / Math.max(1, e.timeStamp - pull.t); pull.ly = e.clientY; pull.t = e.timeStamp; curtain(pull.p + dy / pull.D, true); });
const drop = () => { if (!pull) return; const q = pull; pull = null; if (!q.moved) return; st.slid = Date.now(); curtain(q.v > .4 ? 1 : q.v < -.4 ? 0 : (q.p ? st.p > .78 : st.p > .22) ? 1 : 0); };
root.addEventListener('pointerup', drop); root.addEventListener('pointercancel', drop);
addEventListener('resize', () => { if (st.screen === 'home') curtain(st.open ? 1 : 0); });
const nudge = () => { try { if (localStorage.getItem('senv-pulled')) return; } catch (e) { return; } setTimeout(() => { if (st.screen === 'home' && !st.open && !pull) { curtain(.07, true); root.querySelector('.panel').classList.remove('drag'); setTimeout(() => { if (st.screen === 'home' && !st.open && !pull) curtain(0); }, 420); } }, 1500); };
const dayOf = (d) => { const [y, m, n] = d.split('-').map(Number); return (y === kst().getUTCFullYear() ? '' : y + '년 ') + `${m}월 ${n}일`; };
const photoCap = (p) => `<b>${dayOf(p.taken_on)}</b>${p.caption ? `<p>${esc(p.caption)}</p>` : ''}<span>${by(p, 'photo')}</span>`;
const urls = {}; const url = (p, s) => urls[p.path + (s ? '_s' : '') + '.jpg'] || '';
const loadPhotos = async () => {
  st.photos = await run(sb.from('photos').select('*').order('taken_on', { ascending: false }).order('id', { ascending: false }).limit(500));
  st.photos.forEach((p) => { p.taken_on = String(p.taken_on).slice(0, 10); });
  try { const o = JSON.parse(localStorage.getItem('senv-urls') || '{}'); if (o.u === uid && o.t > Date.now()) Object.assign(urls, o.m); else Object.keys(urls).forEach((k) => delete urls[k]); } catch (e) {}
  const need = st.photos.flatMap((p) => [p.path + '.jpg', p.path + '_s.jpg']).filter((k) => !urls[k]);
  if (need.length) { const t = Date.now() + 72e6; (await run(sb.storage.from('album').createSignedUrls(need, 86400))).forEach((x) => { if (x.signedUrl) urls[x.path] = x.signedUrl; }); try { const o = JSON.parse(localStorage.getItem('senv-urls') || '{}'); localStorage.setItem('senv-urls', JSON.stringify({ u: uid, t: o.u === uid && o.t > Date.now() ? o.t : t, m: urls })); } catch (e) {} }
};
const exifDate = async (f) => { try { const v = new DataView(await f.slice(0, 131072).arrayBuffer()); if (v.getUint16(0) !== 0xFFD8) return ''; let o = 2; while (o < v.byteLength - 10) { const m = v.getUint16(o), n = v.getUint16(o + 2); if (m === 0xFFE1 && v.getUint32(o + 4) === 0x45786966) { const b = o + 10, le = v.getUint16(b) === 0x4949, g16 = (x) => v.getUint16(b + x, le), g32 = (x) => v.getUint32(b + x, le); const find = (d, tag) => { for (let i = 0, c = g16(d); i < c; i++) { const e = d + 2 + i * 12; if (g16(e) === tag) return g32(e + 8); } return 0; }; const ifd = g32(4), sub = find(ifd, 0x8769), at = (sub && find(sub, 0x9003)) || find(ifd, 0x0132); if (!at) return ''; let s = ''; for (let i = 0; i < 10; i++) s += String.fromCharCode(v.getUint8(b + at + i)); return /^\d{4}:\d\d:\d\d$/.test(s) ? s.replace(/:/g, '-') : ''; } if ((m & 0xFF00) !== 0xFF00) break; o += 2 + n; } } catch (e) {} return ''; };
const shrink = (img, max, q) => new Promise((ok, no) => { const w0 = img.naturalWidth, h0 = img.naturalHeight, k = Math.min(1, max / Math.max(w0, h0)), c = document.createElement('canvas'); c.width = Math.max(1, Math.round(w0 * k)); c.height = Math.max(1, Math.round(h0 * k)); const x = c.getContext('2d'); x.fillStyle = '#fff'; x.fillRect(0, 0, c.width, c.height); x.drawImage(img, 0, 0, c.width, c.height); c.toBlob((b) => b ? ok({ b, w: c.width, h: c.height }) : no(new Error('blob')), 'image/jpeg', q); });
const pickFiles = async (files) => {
  const l = [...files].slice(0, 10), out = [], today = kst().toISOString().slice(0, 10); if (!l.length) return; toast('사진을 준비하고 있어요');
  for (const f of l) { const src = URL.createObjectURL(f); try { const img = new Image(); img.src = src; await img.decode(); let d = await exifDate(f); if (!d) d = new Date((f.lastModified || Date.now()) + 324e5).toISOString().slice(0, 10); if (d > today || d < '2015-01-01') d = today; const L = await shrink(img, 1600, .82), S = await shrink(img, 640, .78); out.push({ L, S, date: d, src: URL.createObjectURL(S.b) }); } catch (e) { console.error(e); } URL.revokeObjectURL(src); }
  if (!out.length) return toast('이 사진은 열 수 없어요'); if (files.length > 10) toast('한 번에 10장까지 올릴 수 있어요'); else if (out.length < l.length) toast(`${l.length - out.length}장은 열 수 없었어요`); else toastEl.classList.remove('on');
  st.up = out; st.upCap = ''; st.upDate = ''; show('upload');
};
const uuid = () => { const h = hex(16); return [h.slice(0, 8), h.slice(8, 12), h.slice(12, 16), h.slice(16, 20), h.slice(20)].join('-'); };
const reel = () => { const el = root.querySelector('.reel'), at = el.querySelector(`[data-id="${st.cur}"]`); if (!el) return; el.scrollLeft = at ? at.offsetLeft : 0; let t; el.addEventListener('scroll', () => { clearTimeout(t); t = setTimeout(() => { const p = st.photos[Math.round(el.scrollLeft / el.clientWidth)]; if (!p || p.id === st.cur || st.screen !== 'photo') return; st.cur = p.id; st.sure = ''; root.querySelector('.cap').innerHTML = photoCap(p); root.querySelector('.top').innerHTML = BACK + (p.author_id === uid || isTop() ? del('photo') : ''); }, 90); }); };
let tinted = '#1450E0';
const tint = (t) => { tinted = t; const wide = innerWidth > 480, c = wide ? '#ECEEF0' : t, m = document.querySelector('meta[name=theme-color]'); if (m.content !== c) m.content = c; document.body.style.background = wide ? '' : c; };
tint(tinted); addEventListener('resize', () => tint(tinted));
const PARENT = { trash: 'me', members: 'me', album: 'home', photo: 'album', upload: 'album', one: 'notice', me: 'home', admin: 'me', join: 'post' };
const show = (screen, keep) => {
  const old = root.querySelector('.scroll'), y = keep && old ? old.scrollTop : 0, said = keep && (root.querySelector('#say') || {}).value; if (screen !== 'post' && screen !== 'one') st.pick = st.to = null;
  st.screen = screen; st.open = false; st.p = 0; pull = null; ['--p', '--d', '--e'].forEach((k) => root.style.removeProperty(k)); root.innerHTML = V[screen](); tint(screen === 'home' || screen === 'load' ? '#1450E0' : screen === 'photo' ? '#14181F' : screen === 'login' ? '#1450E0' : '#FFFFFF');
  const s = root.querySelector('.scroll'); if (s && y) s.scrollTop = y; if (said && root.querySelector('#say')) root.querySelector('#say').value = said;
  if (!deep && me && me.status === 'in' && screen !== 'home') { history.pushState(null, ''); deep = true; }
};
const pushy = 'serviceWorker' in navigator && 'PushManager' in window && 'Notification' in window;
const flag = (k, v) => { try { if (v === undefined) return localStorage.getItem(k); if (v) localStorage.setItem(k, v); else localStorage.removeItem(k); } catch (e) {} return null; };
let pkey = flag('senv-key') || '';
const getKey = async () => { if (pkey) return; const r = await fetch(URL_ + '/functions/v1/notify', { headers: { apikey: KEY } }), k = r.ok && (await r.json()).key; if (!k) return; pkey = k; flag('senv-key', k); if (['home', 'me'].includes(st.screen) && !st.open && !pull) show(st.screen, true); };
const belled = () => pushy && Notification.permission === 'granted' && flag('senv-push') === uid;
const subscribe = async () => {
  await navigator.serviceWorker.register('sw.js'); const w = await navigator.serviceWorker.ready;
  const s = await w.pushManager.getSubscription() || await w.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: pkey }), o = s.toJSON();
  await run(sb.rpc('save_push', { p_endpoint: o.endpoint, p_p256dh: o.keys.p256dh, p_auth: o.keys.auth })); flag('senv-push', uid);
};
const mySub = async () => { try { const w = pushy && await navigator.serviceWorker.getRegistration(); return (w && await w.pushManager.getSubscription()) || null; } catch (e) { return null; } };
const silence = async () => { const s = await mySub(); if (s) { try { await run(sb.rpc('drop_push', { p_endpoint: s.endpoint })); } catch (e) {} await s.unsubscribe(); } flag('senv-push', ''); };
const ring = async (id) => { try { const [s, { data }] = await Promise.all([mySub(), sb.auth.getSession()]); await fetch(URL_ + '/functions/v1/notify', { method: 'POST', keepalive: true, headers: { 'Content-Type': 'application/json', apikey: KEY, Authorization: 'Bearer ' + data.session.access_token }, body: JSON.stringify({ id, skip: s ? s.endpoint : '' }) }); } catch (e) { console.warn(e); } };
const openNotice = async (id) => { if (!id || !me || me.status !== 'in') return; if (['write', 'join', 'upload'].includes(st.screen) || (root.querySelector('#say') || {}).value) return toast('새 공지가 올라왔어요'); await load(); if (st.notices.some((n) => n.id === id)) go('one:' + id); };
if (pushy) navigator.serviceWorker.addEventListener('message', (e) => { if (e.data && e.data.notice) openNotice(+e.data.notice).catch(() => {}); });
const keepDraft = () => { const t = root.querySelector('#title'), b = root.querySelector('#body'); if (t) st.dTitle = t.value; if (b) st.dBody = unrich(b); };
const goBack = () => { st.sure = ''; const s = st.screen; if (s === 'post') show(st.from || 'feed'); else if (s === 'write') show(st.back); else if (s === 'members') show(st.mfrom || 'me'); else if (s === 'join' && st.other) { st.other = null; show('join'); } else show(PARENT[s] || 'home'); };
const refresh = () => load().then(() => { if (!st.open && !pull && ['home', 'feed', 'team', 'study', 'notice', 'me', 'admin', 'members', 'trash'].includes(st.screen)) show(st.screen, true); }).catch(() => {});
const openPost = (id) => act(async () => { if (['home', 'feed', 'team', 'study'].includes(st.screen)) st.from = st.screen; st.cur = id; st.sure = ''; await loadReplies(id); show('post'); });

const enter = async (first) => {
  await loadMe();
  if (!me) { show('apply'); return; }
  if (me.status === 'wait') { show('wait'); poll(); return; }
  st.room = ''; await load();
  if (first) { st.drop = true; show('home'); st.drop = false; const p = root.querySelector('.panel'); p.getBoundingClientRect(); requestAnimationFrame(() => requestAnimationFrame(() => p.classList.remove('load'))); nudge(); }
  else show('home');
};
let pt;
const poll = () => { clearTimeout(pt); pt = setTimeout(async () => { if (st.screen !== 'wait') return; if (!document.hidden) try { await loadMe(); if (!me) return show('apply'); if (me.status === 'in') { root.querySelector('.waitv').classList.add('full'); setTimeout(() => enter(), 1100); return; } } catch (e) {} poll(); }, 8000); };

const hex = (n) => [...crypto.getRandomValues(new Uint8Array(n))].map((x) => x.toString(16).padStart(2, '0')).join('');
const sha = async (s) => [...new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(s)))].map((x) => x.toString(16).padStart(2, '0')).join('');
const login = async () => {
  const state = hex(16), nonce = hex(16);
  localStorage.setItem('senv-login', JSON.stringify({ state, nonce, t: Date.now() }));
  location.href = 'https://kauth.kakao.com/oauth/authorize?' + new URLSearchParams({ response_type: 'code', client_id: KAKAO, redirect_uri: REDIRECT, state, nonce: await sha(nonce) });
};
const finishLogin = async (q) => {
  const saved = JSON.parse(localStorage.getItem('senv-login') || 'null'); localStorage.removeItem('senv-login');
  history.replaceState(null, '', location.pathname);
  if (!saved || saved.state !== q.get('state') || Date.now() - saved.t > 6e5) throw new Error('state');
  const r = await fetch(URL_ + '/functions/v1/kakao', { method: 'POST', headers: { 'Content-Type': 'application/json', apikey: KEY }, body: JSON.stringify({ code: q.get('code') }) });
  const d = await r.json(); if (!r.ok) throw new Error('kakao ' + d.error);
  const { data, error } = await sb.auth.signInWithIdToken({ provider: 'kakao', token: d.id_token, access_token: d.access_token, nonce: saved.nonce });
  if (error) throw error; return data.session;
};
const logout = async () => { await silence().catch(() => {}); await sb.auth.signOut({ scope: 'local' }); me = null; uid = null; try { localStorage.removeItem('senv-urls'); } catch (e) {} Object.keys(urls).forEach((k) => delete urls[k]); Object.assign(st, { troom: '', posts: [], notices: [], people: [], replies: [], photos: [], up: [], members: [], trash: [], apply: { name: '', team: '', gi: 0 } }); history.replaceState(null, '', location.pathname); show('login'); };

const DO = {
  locked: () => toast(st.screen === 'notice' ? '공지는 동장, 부동장, 팀장이 올려요' : st.screen === 'team' ? `${ROOM[troom()]} 글은 ${ROOM[troom()]} 부원이 올려요` : !room() ? '참여하는 내신 스터디가 아직 없어요' : st.month % 2 ? '심화 글은 동장, 부동장, 그 팀의 팀장이 올려요' : '내신 글은 동장, 부동장이 올려요'),
  bell: () => act(async () => {
    const s = st.screen; if (belled()) { await silence(); return show(s, true); }
    if (!pushy) return toast(/iPhone|iPad|Macintosh/.test(navigator.userAgent) ? '홈 화면에 추가한 앱에서 켤 수 있어요' : '크롬에서 열면 켤 수 있어요');
    const p = await Notification.requestPermission(); if (p !== 'granted') return p === 'denied' ? toast('기기 설정에서 SEN-V 알림을 허용해 주세요') : undefined;
    await subscribe(); if (st.screen === s) show(s, true); toast('새 공지가 올라오면 알려 드릴게요');
  }, '알림을 켜지 못했어요. 다시 해 주세요'),
  nobell: () => { flag('senv-nobell', '1'); show('home'); },
  album: () => act(async () => { await loadPhotos(); show('album'); }),
  pin: () => act(async () => { const n = st.notices.find((x) => x.id === st.cur); await run(sb.rpc('pin_notice', { p_id: n.id, p_on: !n.pinned })); await load(); show('one', true); }),
  upload: () => act(async () => {
    const b = root.querySelector('.cta'), cap = root.querySelector('#pcap').value.trim(); st.upCap = cap; b.disabled = true; let n = 0, total = st.up.length;
    try { while (st.up.length) { const u = st.up[0], path = uid + '/' + uuid(); b.textContent = total > 1 ? `${++n} / ${total}` : '올리는 중'; const o = { contentType: 'image/jpeg', cacheControl: '31536000' }; await run(sb.storage.from('album').upload(path + '.jpg', u.L.b, o)); await run(sb.storage.from('album').upload(path + '_s.jpg', u.S.b, o)); await run(sb.from('photos').insert({ path, caption: cap, taken_on: st.upDate || u.date, w: u.L.w, h: u.L.h })); URL.revokeObjectURL(u.src); st.up.shift(); } }
    catch (e) { if (st.screen === 'upload' && st.up.length) show('upload'); throw e; }
    await loadPhotos(); show('album');
  }, '올리지 못했어요. 다시 해 주세요'),
  edit: () => { const n = st.screen === 'one', x = n ? st.notices.find((y) => y.id === st.cur) : post(st.cur); if (!x) return; st.edit = { kind: n ? 'notice' : x.kind, id: x.id }; st.back = st.screen; st.sure = ''; st.pin = !!x.pinned; st.dTitle = x.title; st.dBody = x.body; show('write'); },
  login: () => act(login), logout: () => act(logout),
  apply: () => { const m = missing(); if (m) { const el = m === 'name' ? root.querySelector('#name') : root.querySelector(`[data-${m}]`).parentNode; el.classList.remove('need'); void el.offsetWidth; el.classList.add('need'); if (m === 'name') el.focus(); return; } act(async () => { const a = st.apply; await run(sb.rpc('apply_member', { p_name: a.name.trim(), p_team: a.team, p_gi: a.gi })); await enter(); }); },
  reapply: () => { st.apply = { name: me.name, team: me.team, gi: me.gi }; show('apply'); },
  leave: () => { if (st.sure !== 'leave') { st.sure = 'leave'; return show('me'); } act(async () => { await run(sb.rpc('leave_club')); await logout(); }); },
  ask: () => act(async () => { await run(sb.rpc('ask_study', { p_on: me.study === 'none' })); await loadMe(); show('study', true); }),
  check: () => act(async () => { const n = st.notices.find((x) => x.id === st.cur), t = sb.from('notice_checks'); await run(n.done ? t.delete().eq('notice_id', n.id).eq('user_id', uid) : t.insert({ notice_id: n.id, user_id: uid })); n.done = !n.done; n.seen += n.done ? 1 : -1; show('one', true); }),
  post: () => act(async () => {
    keepDraft(); const title = (st.dTitle || '').trim(), body = (st.dBody || '').trim(); if (!title) { root.querySelector('#title').focus(); return; }
    if (body.length > 2000) { toast('내용이 너무 길어요'); return; }
    if (st.edit) await run(sb.from(st.edit.kind === 'notice' ? 'notices' : 'posts').update(st.edit.kind === 'notice' || st.edit.kind === 'idea' ? { title, body } : { title, body, pinned: !!st.pin }).eq('id', st.edit.id));
    else if (st.back === 'notice') { const r = await run(sb.from('notices').insert({ title, body }).select('id')); ring(r[0].id); }
    else await run(sb.from('posts').insert(st.back === 'study' ? { kind: 'study', room: room(), month: st.month, pinned: !!st.pin, title, body } : st.back === 'team' ? { kind: 'team', room: troom(), pinned: !!st.pin, title, body } : { kind: 'idea', title, body }));
    st.dTitle = st.dBody = ''; st.edit = null; await load(); if (st.back === 'feed') st.tab = 'all'; show(st.back);
  }),
  join: () => act(async () => { const title = root.querySelector('#title').value.trim(); if (!title) return; await run(sb.from('posts').insert({ kind: 'idea', title, a: st.cur, b: st.other })); await load(); st.tab = 'all'; show('feed'); })
};
const go = (t) => {
  st.sure = '';
  if (t === 'back') return goBack();
  if (t.startsWith('one:')) { const id = +t.slice(4); return act(async () => { await loadReplies(id, 'notice_id'); st.cur = id; st.pick = st.to = null; show('one'); }); }
  if (t === 'write') { st.back = ['team', 'study', 'notice'].includes(st.screen) ? st.screen : 'feed'; st.edit = null; st.pin = false; st.dTitle = st.dBody = ''; show('write'); root.querySelector('#title').focus(); return; }
  if (t === 'members') { st.mfrom = st.screen; st.gen = 0; }
  if (t === 'admin') st.gen = 0;
  if (t === 'join') { st.other = null; return show('join'); }
  if (t === 'team' && st.screen === 'home') st.troom = '';
  if (t === 'team' || t === 'study') st.space = t;
  show(t); refresh();
};
root.addEventListener('click', (e) => {
  const b = e.target.closest('button'); if (!b || b.disabled) return; const d = b.dataset;
  if (b.classList.contains('pull')) { if (Date.now() - (st.slid || 0) > 350) curtain(st.open ? 0 : 1); return; }
  if (d.go) return go(d.go);
  if (d.do) return DO[d.do]();
  if (d.post) return openPost(+d.post);
  if (d.fmt) return fmt(d.fmt);
  if (d.photo) { st.cur = +d.photo; st.sure = ''; show('photo'); return reel(); }
  if (d.to) { st.to = +d.to === st.to ? null : +d.to || null; show(st.screen, true); if (st.to) root.querySelector('#say').focus(); return; }
  if (d.pick) { st.pick = st.pick === +d.pick ? null : +d.pick; return show(st.screen, true); }
  if (d.react) return act(async () => { const n = d.t[0] === 'n', id = +d.t.slice(1), off = b.getAttribute('aria-pressed') === 'true'; if (d.t[0] === 'p') { await run(sb.rpc('react_post', { p_post: id, p_kind: off ? null : d.react })); const p = post(id); p.reactions = await run(sb.from('reactions').select('kind,user_id').eq('post_id', id)); return show('post', true); } await run(sb.rpc('react', { p_notice: n ? id : null, p_reply: n ? null : id, p_kind: off ? null : d.react })); st.pick = null; if (n) { st.notices = await run(sb.rpc('list_notices')); show('one', true); } else { await reReply(); show(st.screen, true); } });
  if (d.tab) { st.tab = d.tab; return show('feed'); }
  if (d.month) { st.month = +d.month; st.room = ''; return show('study'); }
  if (d.troom) { st.troom = d.troom; return show('team'); }
  if (d.room) { st.room = d.room; return show('study'); }
  if (d.team) { st.apply.team = d.team; return show('apply', true); }
  if (d.gi) { st.apply.gi = +d.gi; return show('apply', true); }
  if (d.other) { st.other = +d.other; show('join'); return root.querySelector('#title').focus(); }
  if (d.pin !== undefined) { keepDraft(); st.pin = !!d.pin; return show('write'); }
  if (d.gen) { st.gen = +d.gen; st.sure = ''; return show(st.screen); }
  if (d.atab) { st.adminTab = d.atab; st.sure = ''; return show('admin'); }
  if (d.bin) {
    const key = 'bin' + d.kind + d.bid, a = { p_notice: d.kind === 'notice', p_id: +d.bid };
    if (d.bin === 'gone' && st.sure !== key) { st.sure = key; return show('trash', true); }
    return act(async () => { st.sure = ''; await run(sb.rpc(d.bin === 'back' ? 'restore_trash' : 'purge_trash', a)); await load(); show('trash', true); if (d.bin === 'back') toast('제자리로 되살렸어요'); });
  }
  if (d.del) {
    const key = d.del + d.id; if (st.sure !== key) { st.sure = key; if (st.screen === 'photo') { b.outerHTML = del('photo'); return; } return show(st.screen, true); }
    return act(async () => { st.sure = '';
      if (d.del === 'reply') { await run(sb.from('replies').delete().eq('id', +d.id)); if (st.to === +d.id) st.to = null; await reReply(); return show(st.screen, true); }
      if (d.del === 'photo') { const p = st.photos.find((x) => x.id === st.cur); await run(sb.from('photos').delete().eq('id', p.id)); await sb.storage.from('album').remove([p.path + '.jpg', p.path + '_s.jpg']); await loadPhotos(); return show('album'); }
      await run(sb.from(d.del === 'post' ? 'posts' : 'notices').delete().eq('id', st.cur)); await load(); goBack(); toast('휴지통으로 옮겼어요'); });
  }
  const id = d.ok || d.no || d.unstudy || d.id;
  if (id) act(async () => {
    if (d.no && st.sure !== id) { st.sure = id; return show('admin', true); }
    st.sure = '';
    if (d.role) await run(sb.rpc('set_role', { p_id: id, p_role: d.role }));
    else if (d.unstudy || st.adminTab === 'study') await run(sb.rpc('decide_study', { p_id: id, p_ok: !!d.ok }));
    else await run(sb.rpc('decide_member', { p_id: id, p_ok: !!d.ok }));
    await load(); show('admin', true);
  });
});
const marks = () => { const el = root.querySelector('#body'), s = getSelection(); if (!el || !s.rangeCount || !el.contains(s.anchorNode)) return; const on = { bold: document.queryCommandState('bold'), big: String(document.queryCommandValue('fontSize')) === '5' }; root.querySelectorAll('[data-fmt]').forEach((b) => b.setAttribute('aria-pressed', on[b.dataset.fmt])); };
const fmt = (k) => { const el = root.querySelector('#body'), s = getSelection(); if (!s.rangeCount || !el.contains(s.anchorNode)) el.focus(); document.execCommand('styleWithCSS', false, false); if (k === 'bold') document.execCommand('bold'); else document.execCommand('fontSize', false, String(document.queryCommandValue('fontSize')) === '5' ? '3' : '5'); marks(); };
document.addEventListener('selectionchange', marks);
root.addEventListener('pointerdown', (e) => { if (e.target.closest('[data-fmt]')) e.preventDefault(); });
root.addEventListener('mousedown', (e) => { if (e.target.closest('[data-fmt]')) e.preventDefault(); });
root.addEventListener('beforeinput', (e) => { if (e.target.id === 'body' && e.inputType === 'insertParagraph' && !e.isComposing) { e.preventDefault(); document.execCommand('insertLineBreak'); } });
root.addEventListener('paste', (e) => { if (!e.target.closest || !e.target.closest('#body')) return; e.preventDefault(); e.clipboardData.getData('text/plain').replace(MK, '').split(/\r?\n/).forEach((t, i) => { if (i) document.execCommand('insertLineBreak'); if (t) document.execCommand('insertText', false, t); }); });
root.addEventListener('drop', (e) => { if (e.target.closest && e.target.closest('#body')) e.preventDefault(); });
root.addEventListener('input', (e) => { if (e.target.id === 'body' && !e.target.textContent && e.target.querySelectorAll('br').length < 2) e.target.innerHTML = ''; if (e.target.id === 'name') { st.apply.name = e.target.value; const c = root.querySelector('.cta'); c.classList.toggle('off', !!missing()); c.textContent = applyText(); } });
root.addEventListener('change', (e) => { if (e.target.id === 'files') pickFiles(e.target.files); if (e.target.id === 'pdate') st.upDate = e.target.value; });
root.addEventListener('keydown', (e) => { if ((e.key === 'Enter' || e.key === ' ') && e.target.matches('label.cta')) { e.preventDefault(); e.target.querySelector('input').click(); } });
root.addEventListener('submit', (e) => { e.preventDefault(); const i = root.querySelector('#say'), body = i.value.trim(); if (!body) return; act(async () => { const to = st.to; await run(sb.from('replies').insert({ [st.screen === 'one' ? 'notice_id' : 'post_id']: st.cur, body, ...(to ? { parent_id: to } : {}) })); await reReply(); st.to = null; i.value = ''; show(st.screen, true); const s = root.querySelector('.scroll'), k = to && root.querySelector(`[data-r="${to}"] .kids .reply:last-child`); if (k) k.scrollIntoView({ block: 'nearest' }); else s.scrollTop = s.scrollHeight; }); });
addEventListener('popstate', () => { deep = false; if (st.open) return curtain(0); if (!me || me.status !== 'in' || st.screen === 'home') return; goBack(); });
const update = async () => { try {
  const v = (await (await fetch('version.json?' + Date.now(), { cache: 'no-store' })).json()).v;
  if (v > VER && !['write', 'join', 'apply', 'upload'].includes(st.screen) && !st.open && !(root.querySelector('#say') || {}).value && sessionStorage.getItem('senv-ver') !== String(v)) { sessionStorage.setItem('senv-ver', v); location.reload(); }
} catch (e) {} };
if (!location.search) update();
setInterval(() => { if (!document.hidden) update(); }, 3e5);
document.addEventListener('visibilitychange', () => { if (!document.hidden) update(); });
document.addEventListener('visibilitychange', () => { if (!document.hidden && me && me.status === 'in') refresh(); });

(async () => {
  let fail = '', q = new URLSearchParams(location.search), session = null;
  try {
    if (q.get('code')) session = await finishLogin(q);
    else { if (q.get('error')) { history.replaceState(null, '', location.pathname); if (q.get('error') !== 'access_denied') fail = '로그인하지 못했어요. 다시 해 주세요'; } session = (await sb.auth.getSession()).data.session; }
  } catch (e) { console.error(e); fail = '로그인하지 못했어요. 다시 해 주세요'; }
  const rest = Math.max(0, (matchMedia('(prefers-reduced-motion:reduce)').matches ? 300 : 1900) - (Date.now() - T0));
  await new Promise((r) => setTimeout(r, rest));
  if (!session) { show('login'); if (fail) toast(fail); return; }
  uid = session.user.id;
  const nid = +(/^#n=(\d+)$/.exec(location.hash) || [])[1]; if (nid) history.replaceState(null, '', location.pathname);
  const start = async () => { try { await enter(true); if (nid) openNotice(nid).catch(() => {}); if (belled()) subscribe().catch(console.warn); setTimeout(() => getKey().catch(() => {}), 1500); } catch (e) { console.error(e); toast('인터넷 연결을 확인해 주세요'); setTimeout(start, 4000); } };
  start();
})();
})();
