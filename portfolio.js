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

// What each featured project has to show for itself.
const site = 'https://github.com/EL4CTEO/'
const proofs = {
  'fast-anything':{big:'1.71× faster',bars:[['Before',676.5,'676.5 ms'],['After',396.1,'396.1 ms']],note:'Numeric enums in Zod 4.6.7',link:site+'fast-anything/blob/main/docs/benchmarks.md',label:'All timings'},
  'blender-skills':{pictures:[['camera.webp','A red leather camera'],['radio.webp','A green and cream portable radio'],['lamp.webp','A red desk lamp at night']],note:'Made by Claude Sonnet 5.5 with these skills, one request each',link:'https://el4cteo.github.io/blender-skills/comparison/',label:'With and without'},
  'rust-blender-mcp':{big:'53 ms, now 1.3 ms',bars:[['Python server',53,'53 ms'],['This one',1.3,'1.3 ms']],note:'One line of Python in Blender 5.3',link:site+'rust-blender-mcp#speed',label:'All measurements'},
  'shrink-anything':{big:'106 lines, now 58',bars:[['Before',106,'106'],['After',58,'58']],note:'The TypeScript example, same tests passing',link:site+'shrink-anything#results',label:'All examples'},
  'roblox-skills':{big:'23 skills, current Luau',code:[['wait(1)','task.wait(1)'],['BodyVelocity','LinearVelocity']],note:'Checked against the Roblox API of December 2026',link:site+'roblox-skills#skills',label:'All 23 skills'},
  'godot-skills':{big:'23 skills for Godot 4.8',code:[['yield(timer, "timeout")','await timer.timeout'],['onready var ui','@onready var ui']],note:'Every example is compiled on Godot 4.8',link:site+'godot-skills#skills',label:'All 23 skills'}
}
const installs = {
  'fast-anything':'npm i -g @el4cteo/fast-anything',
  'blender-skills':'npx @el4cteo/blender-skills',
  'rust-blender-mcp':'npm i -g @el4cteo/rust-blender-mcp',
  'shrink-anything':'npm i -g @el4cteo/shrink-anything',
  'roblox-skills':'npx skills add EL4CTEO/roblox-skills',
  'godot-skills':'npx @el4cteo/godot-skills',
  'anything-anything':'npm i -g @el4cteo/anything-anything',
  'greenci':'cargo install greenci',
  'opencode-goal':'opencode plugin add @el4cteo/opencode-goal',
  'x-mcp':'npm i -g @el4cteo/x-mcp'
}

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
function make(tag, name, text){
  const el = document.createElement(tag)
  if(name) el.className = name
  if(text) el.textContent = text
  return el
}
function prove(p){
  const proof = proofs[p.name], box = $('#proof')
  box.replaceChildren()
  if(!proof) return
  if(proof.pictures){
    const row = make('div','pictures')
    for(const [src,alt] of proof.pictures){
      const image = make('img'), open = make('button'); image.src = src; image.alt = alt; image.width = 900; image.height = 600
      open.append(image)
      open.onclick = () => {
        $('#picture img').src = src; $('#picture img').alt = alt
        $('#picture p').textContent = alt + ', made by an agent using blender-skills'
        $('#picture').showModal()
      }
      row.append(open)
    }
    box.append(row)
  }
  if(proof.big) box.append(make('strong','',proof.big))
  if(proof.bars){
    const most = Math.max(...proof.bars.map(b=>b[1]))
    for(const [name,value,shown] of proof.bars){
      const row = make('div','bar'), track = make('span'), fill = make('i')
      fill.style.width = value/most*100+'%'
      track.append(fill)
      row.append(make('span','',name),track,make('b','',shown))
      box.append(row)
    }
  }
  for(const [old,now] of proof.code || []){
    const row = make('div','swap'), was = make('del','',old)
    row.append(was,make('ins','',now))
    box.append(row)
  }
  const note = make('p','note',proof.note+(proof.link?'. ':''))
  if(proof.link){ const a = make('a','',proof.label); a.href = proof.link; note.append(a) }
  box.append(note)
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
  prove(p)
  const command = installs[p.name]
  $('#install').hidden = !command
  $('#install code').textContent = command || ''
  $('#install span').textContent = 'Copy'
  $('#open').href = url(p)
  $('#open').setAttribute('aria-label','View ' + p.name + ' on GitHub')
}
function renderFeatured(){
  list.replaceChildren(...featured.map((p,i) => {
    // WebKit can deliver a touch as a mouse click without a pointer type.
    let lastTouch = -Infinity
    const b = button('', e => {
      if(e.pointerType === 'touch' || e.pointerType === 'pen' || performance.now()-lastTouch < 800){
        select(p)
        const panel = $('#details')
        if(panel.getBoundingClientRect().bottom > innerHeight) panel.scrollIntoView({block:'nearest'})
      }
      else location.href = url(p)
    })
    const stars = make('small','',num(p.stars))
    stars.dataset.name = p.name
    b.append(make('span','',p.name),stars)
    b.setAttribute('aria-label',p.name)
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
$('#install').onclick = async () => {
  const command = $('#install code')
  try { await navigator.clipboard.writeText(command.textContent); $('#install span').textContent = 'Copied' }
  catch { getSelection().selectAllChildren(command); $('#install span').textContent = 'Selected' }
}
for(const src of ['camera.webp','radio.webp','lamp.webp']) new Image().src = src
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
    const b = button('', () => {
      if(!featured.includes(p)){
        featured[5] = p
        renderFeatured()
      }
      library.close()
      select(p)
      list.children[featured.indexOf(p)].focus()
    })
    const info = document.createElement('small')
    info.textContent = num(p.stars)+(p.stars===1?' star':' stars')
    const text = make('span','',p.name)
    text.append(make('em','',p.description))
    b.append(text,info)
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
  for(const el of list.querySelectorAll('small')) el.textContent = num(projects.find(p=>p.name===el.dataset.name).stars)
  $('#total').textContent = num(data.stars)+' stars on GitHub'
  $('.stats').textContent = num(data.stars)+' stars  ·  '+num(data.followers)+' followers  ·  '+num(data.publicRepos)+' public repos'
}).catch(()=>{ /* The embedded snapshot also works offline. */ })
