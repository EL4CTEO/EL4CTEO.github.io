(()=>{
  const get = selector=>document.querySelector(selector)
  const reduced = matchMedia('(prefers-reduced-motion: reduce)')
  const stage=get('.stage'), canvas=get('canvas'), c=canvas.getContext('2d')
  const PI=Math.PI, sin=Math.sin, cos=Math.cos
  const spark=document.createElement('canvas')
  spark.width=spark.height=48
  const glow=spark.getContext('2d')
  const falloff=glow.createRadialGradient(24,24,0,24,24,24)
  falloff.addColorStop(0,'#e5ffff')
  falloff.addColorStop(.12,'#66edffbb')
  falloff.addColorStop(.36,'#16bfff48')
  falloff.addColorStop(1,'#0eb3ff00')
  glow.fillStyle=falloff
  glow.fillRect(0,0,48,48)
  const particles=Array.from({length:180},(_,i)=>({
    angle:Math.random()*PI*2, radius:160+Math.random()*250,
    speed:.035+Math.random()*.08, size:Math.random()**3*3+.4,
    phase:Math.random()*PI*2, plane:i%3
  }))
  const colors=[0,157,31,76,-27,103,-54,18,195,-10,52,136,35,90,201,-31]
  let start=performance.now(),last=-100,frame
  canvas.width=1440; canvas.height=900
  window.showProject=(index,changed)=>{
    stage.style.setProperty('--hue',colors[index]+'deg')
    document.documentElement.style.setProperty('--tone',colors[index]+'deg')
    if(!changed) return
    if(reduced.matches) return
    start=performance.now()
    const pulse=(el,frames,duration)=>el.animate(frames,{duration,easing:'cubic-bezier(.16,.7,.25,1)'})
    pulse(get('#details>div'),[{opacity:.25,transform:'translateX(-16px)'},{opacity:1,transform:'none'}],330)
  }
  function draw(now){
    if(!reduced.matches) frame=requestAnimationFrame(draw)
    if(now-last<30) return
    last=now
    const time=reduced.matches?0:now/1000
    const pulse=reduced.matches?1:Math.min(1,Math.max(0,(now-start)/930))
    c.clearRect(0,0,1440,900)
    c.save()
    c.translate(825,450)
    c.globalCompositeOperation='lighter'
    for(const p of particles){
      const a=p.angle+time*p.speed
      const r=p.radius*2.08+sin(time+p.phase)*14+100*sin(PI*pulse)
      const depth=(sin(a)+1)*.5
      const size=p.size*(.16+depth*.39)
      c.save()
      c.rotate(p.plane*.39-.39)
      c.translate(cos(a)*r,sin(a)*r*.75+sin(p.phase)*75)
      c.globalAlpha=(.28+.58*depth)*(.76+.24*sin(time*2+p.phase))
      if(size>.82) c.drawImage(spark,-size*9,-size*9,size*18,size*18)
      c.fillStyle='#8ffaff'
      c.rotate(a+p.phase)
      c.beginPath()
      c.moveTo(0,-size*1.6);c.lineTo(size,0);c.lineTo(0,size*1.6);c.lineTo(-size,0)
      c.fill()
      c.restore()
    }
    c.restore()
  }
  function resume(){
    cancelAnimationFrame(frame)
    last=-100
    if(!document.hidden) draw(performance.now())
  }
  reduced.addEventListener('change',resume)
  document.addEventListener('visibilitychange',resume)
  resume()
})()
