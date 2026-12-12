const root = document.documentElement
const select = key => document.querySelector(key)
function changeLang(en) {
  root.lang = en ? 'en' : 'zh-CN'
  document.title = en ? 'Jinning Liang | Engineering Science, Oxford' : '梁晋宁 Jinning Liang | 牛津大学工程科学'
  select('#lang').setAttribute('aria-label', en ? '切换到中文' : 'Switch to English')
  select('#theme').setAttribute('aria-label', en ? 'Dark theme' : '深色模式')
  select('#menu').setAttribute('aria-label', en ? 'Navigation' : '导航菜单')
  select('nav').setAttribute('aria-label', en ? 'Main navigation' : '主导航')
  select('.portrait img').alt = en ? 'Jinning Liang' : '梁晋宁'
  select('.resume').href = 'cv.html?lang=' + (en?'en':'zh')
  try {localStorage.setItem('language',root.lang)} catch {}
}
changeLang(root.lang === 'en')
select('#lang').onclick = () => changeLang(root.lang !== 'en')
const theme = select('#theme')
theme.setAttribute('aria-pressed', root.dataset.theme === 'dark')
theme.onclick = () => {
  root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark'
  theme.setAttribute('aria-pressed', root.dataset.theme === 'dark')
  try {localStorage.setItem('theme', root.dataset.theme)} catch {}
}
const menu = select('#menu')
function openNav(open) {
  menu.setAttribute('aria-expanded', open)
  select('nav').classList.toggle('open', open)
}
menu.onclick = () => openNav(menu.getAttribute('aria-expanded') === 'false')
document.addEventListener('click', event => {if(!menu.contains(event.target)) openNav(false)})
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && select('nav').classList.contains('open')) {
    openNav(false); menu.focus()
  }
})
const links = [...document.querySelectorAll('nav a')]
function current() {
  let active = links.filter(a => select(a.hash).getBoundingClientRect().top <= 123).pop() || links[0]
  if (window.scrollY + window.innerHeight >= root.scrollHeight - 3) active = links[links.length-1]
  for (const a of links) {
    if(a === active) a.setAttribute('aria-current','location')
    else a.removeAttribute('aria-current')
  }
}
window.addEventListener('scroll', current, {passive:true})
window.addEventListener('resize',current)
current()
