'use strict';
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
