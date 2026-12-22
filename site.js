{
const $ = s => document.querySelector(s)
const num = n => n.toLocaleString('en-US')

$('button').onclick = async e => {
  const b = e.target, address = b.previousElementSibling
  try { await navigator.clipboard.writeText(address.textContent); b.textContent = 'Copied' }
  catch { getSelection().selectAllChildren(address); b.textContent = 'Selected' }
  setTimeout(() => b.textContent = 'Copy', 1800)
}

// data.json is written once a day by a GitHub action. The page also works without it.
fetch('data.json').then(r => r.json()).then(d => {
  for(const el of document.querySelectorAll('[data-star]')) el.textContent = num(d.projectStars[el.dataset.star] ?? +el.textContent.replace(',',''))
  const most = Math.max(...d.days.map(x => x[1])), first = new Date(d.days[0][0]+'T00:00Z').getUTCDay()
  d.days.forEach(([, n], i) => {
    const day = document.createElement('i')
    day.style.setProperty('--v', n ? 25+75*Math.sqrt(n/most)+'%' : '0%')
    if(!i) day.style.gridRow = first+1
    $('#year').append(day)
  })
  $('#total').textContent = `${num(d.year.total)} contributions in the last year, ${num(d.stars)} stars in total`
}).catch(() => $('footer').remove())
}
