{
const $ = s => document.querySelector(s), all = s => [...document.querySelectorAll(s)]
const num = n => n.toLocaleString('en-US')

// 106 lines, 48 of them dead, at places that stay the same on every visit.
const lines = $('#lines')
let seed = 7, dead = 48
const next = () => (seed = seed*16807 % 2147483647)/2147483647
for(let i=0;i<106;i++){
  const line = document.createElement('i')
  line.style.width = 34+Math.round(next()*66)+'%'
  if(next() < dead/(106-i)){ line.className = 'dead'; line.style.animationDelay = Math.round(next()*900)+'ms'; dead-- }
  lines.append(line)
}

const watch = new IntersectionObserver(seen => {
  for(const e of seen) if(e.isIntersecting){ e.target.classList.add('seen'); watch.unobserve(e.target) }
}, {threshold:.35})
all('.proof').forEach(p => watch.observe(p))

for(const b of all('.cmd button,[data-copy]')) b.onclick = async () => {
  const text = b.dataset.copy || b.previousElementSibling.textContent
  try { await navigator.clipboard.writeText(text); b.textContent = 'Copied' }
  catch { getSelection().selectAllChildren(b.previousElementSibling); b.textContent = 'Selected' }
  setTimeout(() => b.textContent = 'Copy', 1800)
}

// data.json is written once a day by a GitHub action. The page also works without it.
fetch('data.json').then(r => r.json()).then(d => {
  for(const el of all('[data-star]')) if(d.projectStars[el.dataset.star] != null) el.textContent = num(d.projectStars[el.dataset.star])
  $('#stars').textContent = num(d.stars)
  const most = Math.max(...d.days.map(x => x[1])), first = new Date(d.days[0][0]+'T00:00Z').getUTCDay()
  d.days.forEach(([, n], i) => {
    const dot = document.createElement('i'), v = Math.sqrt(n/most)
    dot.style.opacity = n ? .3+v*.7 : .1
    if(!i) dot.style.gridRow = first+1
    $('#year').append(dot)
  })
  $('#total').textContent = `Every square is a day on GitHub: ${num(d.year.total)} contributions in the last year.`
}).catch(() => {})
}
