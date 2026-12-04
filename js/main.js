'use strict';
// 새로고침 시 보던 위치를 브라우저가 복원하도록 명시한다.
// (scrollRestoration 값은 방문 기록 항목마다 저장되므로, 이전에 'manual'로 바뀐 탭도 되돌린다.)
if ('scrollRestoration' in history) history.scrollRestoration = 'auto';
// Mobile navigation: preserve keyboard and screen-reader state.
const menu = document.querySelector('.menu-toggle');
const nav = document.querySelector('#navigation');
menu.addEventListener('click', () => {
  const open = menu.getAttribute('aria-expanded') === 'true';
  menu.setAttribute('aria-expanded', String(!open));
  nav.classList.toggle('open', !open);
  if (!open) moveIndicator(true);           // 모바일 메뉴를 펼칠 때 강조 막대를 현재 메뉴 자리에 바로 둔다
});
const links = [...nav.querySelectorAll('a')];
// 현재 메뉴 강조 막대: 메뉴마다 따로 칠하는 대신 막대 하나가 다음 메뉴로 미끄러지듯 옮겨 간다.
// (JS가 없으면 기존처럼 메뉴 자체에 강조가 표시된다.)
const indicator = document.createElement('span');
indicator.className = 'nav-indicator';
indicator.setAttribute('aria-hidden', 'true');
nav.prepend(indicator);
nav.classList.add('has-indicator');
function moveIndicator(instant){
  const link = nav.querySelector('a.active');
  if (!link || !link.offsetHeight) return;   // 메뉴가 접혀 있으면(모바일) 펼칠 때 다시 맞춘다
  if (instant) indicator.classList.remove('ready');
  indicator.style.transform = `translateY(${link.offsetTop}px)`;
  indicator.style.height = link.offsetHeight + 'px';
  indicator.style.left = link.offsetLeft + 'px';
  indicator.style.width = link.offsetWidth + 'px';
  if (instant) requestAnimationFrame(() => requestAnimationFrame(() => indicator.classList.add('ready')));
}
links.forEach(link => link.addEventListener('click', () => {
  menu.setAttribute('aria-expanded','false');
  nav.classList.remove('open');
}));
// Filter the project gallery by the visitor's selected business category.
const filters = [...document.querySelectorAll('[data-filter]')];
const projects = [...document.querySelectorAll('[data-category]')];
filters.forEach(button => button.addEventListener('click', () => {
  filters.forEach(item => {
    item.classList.toggle('selected',item === button);
    item.setAttribute('aria-pressed',String(item === button));
  });
  projects.forEach(project => {
    project.hidden = button.dataset.filter !== 'all' && project.dataset.category !== button.dataset.filter;
  });
}));
// Update the navigation as the visitor moves through sections.
const sections = links.map(link => document.querySelector(link.getAttribute('href')));
function updateNavigation(){
  const marker = window.innerWidth <= 760 ? 130 : 100;
  let active = 0;
  sections.forEach((section, index) => { if(section.getBoundingClientRect().top <= marker) active=index; });
  // 마지막 섹션(연락처)은 페이지 끝에 있어 기준선까지 올라오지 못하므로, 맨 아래에 닿으면 강조한다.
  if (window.scrollY > 0 && window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2) active = sections.length - 1;
  links.forEach((link,index) => {
    link.classList.toggle('active',index===active);
    if(index===active) link.setAttribute('aria-current','location'); else link.removeAttribute('aria-current');
  });
  moveIndicator(!indicator.classList.contains('ready'));
}
window.addEventListener('scroll',updateNavigation,{passive:true});
window.addEventListener('resize',() => { updateNavigation(); moveIndicator(true); });
updateNavigation();

// 스크롤 위치 복원은 브라우저 기본 기능에 맡긴다(화면을 그리는 중에 복원되어 깜박임이 없다).
// 대신 주소창에 #섹션이 남으면 새로고침 때 브라우저가 그 섹션으로 다시 스크롤하므로,
// 페이지 안의 # 링크는 주소를 바꾸지 않고 직접 이동시킨다.
// 부드러운 스크롤은 CSS(scroll-behavior)가 아니라 여기서만 적용한다.
// CSS로 켜 두면 새로고침 때 브라우저가 하는 위치 복원·# 이동까지 애니메이션될 수 있기 때문이다.
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
const cleanUrl = () => history.replaceState(history.state, '', location.pathname + location.search);

// 브라우저 기본 부드러운 스크롤은 속도를 정할 수 없어 먼 거리에서 느리게 느껴진다.
// 그래서 직접 움직인다: 거리에 따라 0.35~0.9초. 출발은 짧게 가속하고,
// 도착 전에는 길게 천천히 감속해 부드럽게 멈춘다.
// 이동 중에 방문자가 휠·터치·키보드로 스크롤하면 곧바로 멈추고 방문자에게 맡긴다.
let scrollAnim = 0;
const stopScroll = () => { if (scrollAnim) { cancelAnimationFrame(scrollAnim); scrollAnim = 0; } };
['wheel', 'touchstart', 'keydown', 'mousedown'].forEach(type =>
  window.addEventListener(type, stopScroll, { passive: true }));
// CSS의 cubic-bezier(x1, y1, x2, y2)와 같은 곡선. 시간 t(0~1)에 대한 진행률을 돌려준다.
function cubicBezier(x1, y1, x2, y2){
  const bez = (a, b, s) => 3 * a * s * (1 - s) ** 2 + 3 * b * s * s * (1 - s) + s ** 3;
  const slope = (a, b, s) => 3 * a * (1 - s) ** 2 + 6 * (b - a) * s * (1 - s) + 3 * (1 - b) * s * s;
  return t => {
    if (t <= 0 || t >= 1) return t <= 0 ? 0 : 1;
    let s = t;                                             // 뉴턴법으로 x(s) = t 인 s를 찾는다
    for (let i = 0; i < 8; i++) {
      const d = slope(x1, x2, s);
      if (Math.abs(d) < 1e-6) break;
      s -= (bez(x1, x2, s) - t) / d;
    }
    return bez(y1, y2, Math.min(1, Math.max(0, s)));
  };
}
const ease = cubicBezier(0.3, 0, 0.1, 1);                 // 부드러운 출발, 길고 완만한 도착
function scrollTargetTop(target){
  // CSS의 scroll-padding-top(위쪽 여백)과 대상의 scroll-margin-top을 그대로 반영해
  // 기존 scrollIntoView와 같은 자리에 멈추게 한다.
  const pad = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0;
  const margin = parseFloat(getComputedStyle(target).scrollMarginTop) || 0;
  const max = document.documentElement.scrollHeight - window.innerHeight;
  const top = window.scrollY + target.getBoundingClientRect().top - pad - margin;
  return Math.max(0, Math.min(max, Math.round(top)));
}
// 목적지는 매 프레임 다시 잰다. 지나가는 동안 사진이 늦게 불러와져(lazy) 페이지가 길어져도
// 정확히 목적지에 멈추게 하기 위해서다.
function scrollToTarget(getTop){
  stopScroll();
  const from = window.scrollY;
  const distance = getTop() - from;
  if (reduceMotion.matches || Math.abs(distance) < 2) { window.scrollTo(0, getTop()); return; }
  const duration = Math.min(900, Math.max(350, 350 + Math.abs(distance) * 0.12));
  let start = 0;
  const step = now => {
    if (!start) start = now;
    const t = Math.min(1, (now - start) / duration);
    window.scrollTo(0, from + (getTop() - from) * ease(t));
    scrollAnim = t < 1 ? requestAnimationFrame(step) : 0;
  };
  scrollAnim = requestAnimationFrame(step);
}

document.querySelectorAll('a[href^="#"]').forEach(link => link.addEventListener('click', event => {
  const id = decodeURIComponent(link.getAttribute('href').slice(1));
  const target = id && document.getElementById(id);
  if (!target) return;
  event.preventDefault();
  scrollToTarget(id === 'header' ? () => 0 : () => scrollTargetTop(target));
  // 기본 앵커 이동처럼 키보드·화면낭독기 포커스도 목적지로 옮긴다.
  if (!target.hasAttribute('tabindex')) target.setAttribute('tabindex', '-1');
  target.focus({ preventScroll: true });
  if (location.hash) cleanUrl();
}));

// 외부에서 #섹션 주소로 들어온 경우, 이동이 끝난 뒤 주소에서 #을 지워
// 이후 새로고침은 '보던 위치 복원'으로 동작하게 한다.
window.addEventListener('load', () => {
  if (location.hash) cleanUrl();
}, { once: true });

// 라이트/다크 테마 전환. 처음 값은 <head>의 인라인 스크립트가 정한다(저장된 선택 > 기기 설정).
const themeToggle = document.querySelector('.theme-toggle');
const themeMeta = document.querySelector('meta[name="theme-color"]');
const systemDark = window.matchMedia('(prefers-color-scheme: dark)');
function applyTheme(theme){
  const dark = theme === 'dark';
  document.documentElement.dataset.theme = theme;
  const label = dark ? '라이트 모드 켜기' : '다크 모드 켜기';
  themeToggle.setAttribute('aria-pressed', String(dark));
  themeToggle.setAttribute('aria-label', label);
  themeToggle.title = label;
  themeMeta.setAttribute('content', dark ? '#111822' : '#18283d');
}
applyTheme(document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light');
themeToggle.addEventListener('click', () => {
  const next = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
  const swap = () => {
    applyTheme(next);
    themeToggle.classList.remove('spin');
    void themeToggle.offsetWidth;            // 연달아 눌러도 아이콘 회전이 다시 시작되게
    themeToggle.classList.add('spin');
  };
  // 화면 전체를 0.35초 동안 부드럽게 바꾼다(그라데이션까지 자연스럽게 바뀌도록 브라우저의 화면 전환 기능 사용).
  // 지원하지 않는 브라우저나 '움직임 줄이기' 설정에서는 바로 바뀐다.
  if (document.startViewTransition && !reduceMotion.matches) document.startViewTransition(swap);
  else swap();
  try { localStorage.setItem('theme', next); } catch (e) {}
});
themeToggle.addEventListener('animationend', () => themeToggle.classList.remove('spin'));
// 직접 고른 적이 없으면 기기 설정이 바뀔 때 따라간다.
systemDark.addEventListener('change', event => {
  let saved = null;
  try { saved = localStorage.getItem('theme'); } catch (e) {}
  if (saved !== 'light' && saved !== 'dark') applyTheme(event.matches ? 'dark' : 'light');
});

// ── 애니메이션: 스크롤 등장 · 숫자 카운트업 · 막대 그래프 차오르기 ──
// 원칙
// - 자리는 그대로 두고 투명도와 살짝 위아래 이동만 쓴다(레이아웃이 밀리지 않음).
// - 새로고침해 보던 위치로 돌아왔을 때 이미 보이는(또는 지나간) 부분은 애니메이션 없이 그대로 보여 준다.
//   그래서 브라우저가 스크롤 위치 복원을 마친 뒤(load 이후)에 화면 아래쪽에 있는 것만 숨기고 시작한다.
// - '움직임 줄이기' 설정이면 아무것도 하지 않는다. JS가 꺼져 있어도 내용은 그대로 보인다.
const REVEAL = '.content-header, .brand-section-head, .brand-card, .metrics > div, .project, .info-card,'
  + ' .timeline article, .case-title, .editorial-figure, .tech-badge, .workflow li, .process-track > div';
function countUp(num, delay){
  const final = num.textContent;
  const goal = parseFloat(final.replace(/,/g, ''));
  const comma = final.includes(',');
  const format = n => (comma ? n.toLocaleString('en-US') : String(n));
  num.textContent = '0';
  const duration = 1100;
  let start = 0;
  const step = now => {
    if (!start) start = now + delay;
    const t = Math.min(1, Math.max(0, (now - start) / duration));
    num.textContent = t < 1 ? format(Math.round(goal * (1 - Math.pow(1 - t, 3)))) : final;
    if (t < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}
function startAnimations(){
  if (reduceMotion.matches || !('IntersectionObserver' in window)) return;
  const below = el => el.getBoundingClientRect().top > window.innerHeight;   // 아직 화면 아래에 있는가
  // 바깥 요소가 이미 대상이면 안쪽은 따로 움직이지 않는다(겹쳐서 두 번 움직이지 않게).
  const items = [...document.querySelectorAll(REVEAL)]
    .filter(el => !el.parentElement.closest(REVEAL) && below(el));
  const bars = [...document.querySelectorAll('.area-bar')].filter(below);
  items.forEach(el => {
    el.classList.add('reveal');
    // 성과 숫자: 최종 숫자 폭을 미리 잡고 오른쪽 정렬해, 숫자가 단위(년+, 평 등) 쪽에 붙어 자라고 단위는 움직이지 않게 한다.
    const strong = el.matches('.metrics > div') && el.querySelector('strong');
    const text = strong && strong.firstChild;
    if (text && text.nodeType === 3 && /\d/.test(text.nodeValue)) {
      const num = document.createElement('data');
      num.className = 'count';
      num.value = text.nodeValue.replace(/,/g, '');
      num.textContent = text.nodeValue;
      strong.replaceChild(num, text);
      num.style.minWidth = num.getBoundingClientRect().width + 'px';
    }
  });
  bars.forEach(el => el.classList.add('reveal-bar'));
  document.documentElement.classList.add('anim');

  const finish = el => {                     // 끝나면 원래 상태로 돌려 마우스 반응 등 기존 효과와 겹치지 않게
    el.classList.remove('reveal', 'reveal-bar', 'in');
    el.style.removeProperty('--d');
  };
  const observer = new IntersectionObserver(entries => {
    const shown = entries.filter(e => e.isIntersecting).map(e => e.target)
      .sort((a, b) => (a.compareDocumentPosition(b) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1));
    shown.forEach((watched, i) => {
      observer.unobserve(watched);
      // 막대는 폭이 0이라 화면에 들어온 것을 알 수 없으므로 뒤의 회색 트랙을 지켜보고 막대를 움직인다.
      const el = watched.matches('.bar-track') ? watched.firstElementChild : watched;
      const delay = Math.min(i, 5) * 80;     // 함께 나타나는 카드는 0.08초 간격으로 차례로
      el.style.setProperty('--d', delay + 'ms');
      el.classList.add('in');
      const num = el.querySelector('data.count');
      if (num) countUp(num, delay);
      setTimeout(() => finish(el), delay + 900);
    });
  // 위쪽 여백을 아주 크게 잡아, 빠르게 스크롤해 화면을 건너뛰어 지나간 요소도 곧바로 보이게 한다.
  }, { rootMargin: '100000px 0px -8% 0px' });
  items.concat(bars.map(bar => bar.parentElement)).forEach(el => observer.observe(el));
}
// 스크롤 위치 복원이 끝난 다음(load 직후 두 프레임 뒤)에 시작한다.
const startAfterRestore = () => requestAnimationFrame(() => requestAnimationFrame(startAnimations));
if (document.readyState === 'complete') startAfterRestore();
else window.addEventListener('load', startAfterRestore, { once: true });
