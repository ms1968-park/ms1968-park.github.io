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
});
const links = [...nav.querySelectorAll('a')];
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
  links.forEach((link,index) => {
    link.classList.toggle('active',index===active);
    if(index===active) link.setAttribute('aria-current','location'); else link.removeAttribute('aria-current');
  });
}
window.addEventListener('scroll',updateNavigation,{passive:true});
window.addEventListener('resize',updateNavigation);
updateNavigation();

// 스크롤 위치 복원은 브라우저 기본 기능에 맡긴다(화면을 그리는 중에 복원되어 깜박임이 없다).
// 대신 주소창에 #섹션이 남으면 새로고침 때 브라우저가 그 섹션으로 다시 스크롤하므로,
// 페이지 안의 # 링크는 주소를 바꾸지 않고 직접 이동시킨다.
// 부드러운 스크롤은 CSS(scroll-behavior)가 아니라 여기서만 적용한다.
// CSS로 켜 두면 새로고침 때 브라우저가 하는 위치 복원·# 이동까지 애니메이션될 수 있기 때문이다.
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
const cleanUrl = () => history.replaceState(history.state, '', location.pathname + location.search);
document.querySelectorAll('a[href^="#"]').forEach(link => link.addEventListener('click', event => {
  const id = decodeURIComponent(link.getAttribute('href').slice(1));
  const target = id && document.getElementById(id);
  if (!target) return;
  event.preventDefault();
  const behavior = reduceMotion.matches ? 'auto' : 'smooth';
  if (id === 'header') window.scrollTo({ top: 0, behavior });
  else target.scrollIntoView({ behavior });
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
  applyTheme(next);
  try { localStorage.setItem('theme', next); } catch (e) {}
});
// 직접 고른 적이 없으면 기기 설정이 바뀔 때 따라간다.
systemDark.addEventListener('change', event => {
  let saved = null;
  try { saved = localStorage.getItem('theme'); } catch (e) {}
  if (saved !== 'light' && saved !== 'dark') applyTheme(event.matches ? 'dark' : 'light');
});
