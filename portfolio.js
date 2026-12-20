const projects = [
  ['fast-anything','Rust','CLI',7958,'Find slow code, test a fix in a private copy and compare the time saved against the memory cost.'],
  ['blender-skills','Python','Agent skills',6837,'Teach coding agents to model, texture, rig and animate in Blender.'],
  ['rust-blender-mcp','Rust','MCP server',1624,'Connect an agent to Blender through Rust and undo a whole set of edits in one step.'],
  ['shrink-anything','Rust','CLI',635,'Remove unused code, files and dependencies. Keep a change only if your tests still pass.'],
  ['roblox-skills','Python','Agent skills',260,'Give coding agents up-to-date Roblox APIs and practical guidance for writing Luau.'],
  ['godot-skills','Python','Agent skills',96,'Look up Godot APIs, edit scenes and check GDScript or C# before running a game.'],
  ['anything-anything','Rust','CLI',37,'Describe a tool in one line and let a coding agent build it and test it against examples.'],
  ['rbx-studio-mcp','Luau','MCP server',29,'Run an agent inside Roblox Studio and edit scripts through the Studio editor.'],
  ['greenci','Rust','CLI',23,'Run GitHub Actions locally and restart a failed workflow from the step that broke.'],
  ['roblox-devforum-mcp','Rust','MCP server',16,'Check Roblox documentation and accepted DevForum answers before writing Luau.'],
  ['opencode-goal','TypeScript','Plugin',9,'Set a finish condition in OpenCode so your agent knows when to stop.'],
  ['roblox-logics-mcp','TypeScript','MCP server',7,'Find sourced game mechanics and implementation patterns for Roblox.'],
  ['discord-mcp','Rust','MCP server',6,'Let an agent manage messages, threads, roles and live events through a Discord bot.'],
  ['x-mcp','Rust','MCP server',5,'Connect an agent to X through ten groups of tools for the platform’s API.'],
  ['needle','Rust','Windows',2,'Search local files on Windows without administrator access or an internet connection.'],
  ['poof','Rust','Windows',2,'Uninstall Windows apps and clean up the files they leave behind.']
].map(([name,language,type,stars,description]) => ({name,language,type,stars,description}))

const $ = selector => document.querySelector(selector)
const num = n => n.toLocaleString('en-US')
const url = p => 'https://github.com/EL4CTEO/' + p.name
const library = $('#library')
const list = $('#projects')
const search = $('input')
const featured = projects.slice(0,6)
let selected, hoverTimer, filter = 'All'
function button(label, action){
  const b = document.createElement('button')
  b.textContent = label
  b.onclick = action
  return b
}
const symbols = {
  CLI:'M3 5H29V27H3Z M8 12L13 16L8 20 M16 20H24',
  'Agent skills':'M16 2L29 9V23L16 30L3 23V9Z M3 9L16 16L29 9 M16 16V30 M10 5L23 12V19',
  'MCP server':'M7 9L15 17M25 9L17 17M16 17V24 M3 3H9V9H3Z M23 3H29V9H23Z M13 24H19V30H13Z',
  Plugin:'M9 3V10M23 3V10M6 10H26V16Q26 23 16 24V30M16 24Q6 23 6 16Z',
  Windows:'M3 5H14V15H3ZM18 5H29V15H18ZM3 19H14V29H3ZM18 19H29V29H18Z'
}
function metadata(p){
  $('#count').textContent = num(p.stars) + ' stars'
  $('#forks').textContent = p.forks == null ? '' : num(p.forks) + (p.forks===1?' fork':' forks')
  $('#license').textContent = p.license || ''
}
function select(p){
  clearTimeout(hoverTimer)
  if(p !== selected) window.showProject?.(projects.indexOf(p), !!selected)
  selected = p
  Array.from(list.children).forEach((el,i) => el.setAttribute('aria-pressed',featured[i] === p))
  $('#current').textContent = p.name
  $('#kind').textContent = p.language + ' / ' + p.type
  $('#symbol').setAttribute('d',symbols[p.type])
  metadata(p)
  $('#description').textContent = p.description
  $('#open').href = url(p)
  $('#open').setAttribute('aria-label','View ' + p.name + ' on GitHub')
}
function renderFeatured(){
  list.replaceChildren(...featured.map((p,i) => {
    // WebKit can deliver a touch as a mouse click without a pointer type.
    let lastTouch = -Infinity
    const b = button(p.name, e => {
      if(e.pointerType === 'touch' || e.pointerType === 'pen' || performance.now()-lastTouch < 800){
        select(p)
        const panel = $('#details')
        if(panel.getBoundingClientRect().bottom > innerHeight) panel.scrollIntoView({block:'nearest'})
      }
      else location.href = url(p)
    })
    b.addEventListener('touchstart',()=>{lastTouch=performance.now()},{passive:true})
    b.onpointerdown = e => { if(e.pointerType === 'mouse') lastTouch = -Infinity }
    // Ignore brief crossings while the pointer is moving toward the details panel.
    b.onpointerenter = e => {
      if(e.pointerType === 'mouse') hoverTimer = setTimeout(()=>select(p), 90)
    }
    b.onpointerleave = () => clearTimeout(hoverTimer)
    b.onfocus = () => select(p)
    b.setAttribute('aria-controls','details')
    b.onkeydown = e => {
      const target = {ArrowDown:(i+1)%6,ArrowUp:(i+5)%6,Home:0,End:5}[e.key]
      if(target !== undefined){ e.preventDefault(); list.children[target].focus() }
    }
    return b
  }))
}
renderFeatured()
select(featured[0])
document.addEventListener('keydown', e => {
  if(e.defaultPrevented || e.ctrlKey || e.metaKey || e.altKey || $('dialog[open]')) return
  if(e.key !== 'ArrowDown' && e.key !== 'ArrowUp') return
  e.preventDefault()
  const step = e.key === 'ArrowDown' ? 1 : -1
  list.children[(featured.indexOf(selected)+step+featured.length)%featured.length].focus()
})

function renderResults(){
  const q = search.value.trim().toLowerCase()
  const matches = projects.filter(p => (filter === 'All' || p.type === filter) &&
    [p.name,p.language,p.type,p.description].join(' ').toLowerCase().includes(q))
  $('#results').replaceChildren(...matches.map(p => {
    const b = button(p.name, () => {
      if(!featured.includes(p)){
        featured[5] = p
        renderFeatured()
      }
      library.close()
      select(p)
      list.children[featured.indexOf(p)].focus()
    })
    const info = document.createElement('small')
    info.textContent = p.language + '  ·  ☆ ' + num(p.stars)
    b.append(info)
    return b
  }))
  if(!matches.length) $('#results').textContent = 'No projects found. Try a different name or filter.'
  $('#results').scrollTop = 0
  for(const b of $('#filters').children) b.setAttribute('aria-pressed',b.textContent === filter)
}
for(const type of ['All',...new Set(projects.map(p=>p.type))]){
  $('#filters').append(button(type,()=>{ filter = type; renderResults() }))
}
search.oninput = renderResults
$('#all span').textContent = projects.length
$('#all').onclick = () => {
  filter = 'All'
  search.value = ''
  renderResults()
  library.showModal()
}
$('#activity').onclick = $('.identity').onclick = $('#about').onclick = () => $('#profile').showModal()
const contact = $('#contact')
for(const trigger of document.querySelectorAll('.contact')){
  trigger.onclick = () => {
    $('#feedback').textContent = ''
    contact.showModal()
  }
}
$('#copy').onclick = async () => {
  const address = $('#address')
  try {
    await navigator.clipboard.writeText(address.textContent)
    $('#feedback').textContent = 'Email copied'
  } catch {
    const range = document.createRange()
    range.selectNodeContents(address)
    const selection = window.getSelection()
    selection.removeAllRanges()
    selection.addRange(range)
    $('#feedback').textContent = 'Select and copy the address above.'
  }
}
for(const dialog of document.querySelectorAll('dialog')){
  dialog.onclick = e => {
    if(e.target !== dialog) return
    const box = dialog.getBoundingClientRect()
    if(e.clientX < box.left || e.clientX > box.right || e.clientY < box.top || e.clientY > box.bottom) dialog.close()
  }
}
fetch('data.json').then(r=>r.json()).then(data=>{
  const days = data.days.slice(-90)
  $('#activity strong').textContent = num(days.reduce((n,day)=>n+day[1],0))
  const max = Math.max(1,...days.map(day=>day[1]))
  for(const [i,[date,value]] of days.entries()){
    const bar = document.createElement('i')
    bar.style.height = (4 + 96*Math.sqrt(value/max))+'%'
    bar.style.animationDelay = (i*9)+'ms'
    bar.title = date + ' · '+value+' contributions'
    $('#graph').append(bar)
  }
  $('.history').textContent = num(data.year.total)+' contributions in the last year · Longest streak of '+data.streak.longest+' days'
  $('#activity').classList.add('ready')
  for(const p of projects){
    p.stars = data.projectStars?.[p.name] ?? p.stars
    p.forks = data.projectInfo?.[p.name]?.forks
    p.license = data.projectInfo?.[p.name]?.license
  }
  metadata(selected)
  $('.stats').textContent = num(data.stars)+' stars  ·  '+num(data.followers)+' followers  ·  '+num(data.publicRepos)+' public repos'
}).catch(()=>{ /* The embedded snapshot also works offline. */ })
