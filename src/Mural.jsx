import { useEffect, useRef } from 'react'

const vertex = `
attribute vec2 point;
varying vec2 uv;
void main(){
  uv = vec2(point.x, -point.y)*.5+.5;
  gl_Position = vec4(point,0.,1.);
}`

const fragment = `
precision highp float;
uniform sampler2D painting;
uniform float time;
uniform vec2 pointer;
varying vec2 uv;

float spot(vec2 p, vec2 center, vec2 radius){
  return 1.-smoothstep(.32,1.,length((p-center)/radius));
}

void main(){
  vec2 size = vec2(1774.,887.);
  vec2 p = uv*size;
  float t = time;
  float nearLayer = smoothstep(250.,850.,p.y);
  p += pointer*(2.+5.*nearLayer);
  float stream = max(spot(p,vec2(824,592),vec2(195,158)),
                     spot(p,vec2(773,746),vec2(105,110)));
  stream *= 1.-spot(p,vec2(694,546),vec2(87,46));
  stream *= 1.-spot(p,vec2(908,664),vec2(98,84));
  float wave = sin(p.y*.39+t*2.4+sin(p.x*.041+t)) +
               .6*sin(p.y*.83-t*1.8+p.x*.03);
  p.y += stream*wave*1.65;
  p.x += stream*2.*sin(t+p.y*.16);

  float cloud = spot(p,vec2(587,60),vec2(177,52)) +
                spot(p,vec2(1002,263),vec2(109,35));
  p.x += cloud*9.*sin(.29*t);
  float palm = spot(p,vec2(1174,84),vec2(185,163)) +
               spot(p,vec2(1278,206),vec2(115,86));
  p.xy += palm*vec2(4.,2.)*sin(t*1.35+p.y*.024);
  float trunk = spot(p,vec2(1208,631),vec2(117,100));
  p.x += trunk*5.*sin(t*1.14);
  p.y += trunk*2.*cos(t*1.14);
  float tassels = spot(p,vec2(1556,590),vec2(155,56));
  p.x += tassels*2.4*sin(t*2.+p.x*.04);
  vec3 color = texture2D(painting,p/size).rgb;
  color += vec3(.24,.17,.07)*stream*pow(max(0.,wave*.625),5.);
  gl_FragColor = vec4(color,1.);
}`

function animate(screen, image, air) {
  const gl = screen.getContext('webgl', { alpha: false, antialias: false })
  const ctx = air.getContext('2d')
  if (!gl || !ctx) return
  const program = gl.createProgram()
  for (const [kind, source] of [[gl.VERTEX_SHADER, vertex], [gl.FRAGMENT_SHADER, fragment]]) {
    const shader = gl.createShader(kind)
    gl.shaderSource(shader, source)
    gl.compileShader(shader)
    gl.attachShader(program, shader)
    gl.deleteShader(shader)
  }
  gl.linkProgram(program)
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    gl.deleteProgram(program)
    return
  }
  gl.useProgram(program)
  const buffer = gl.createBuffer()
  gl.bindBuffer(gl.ARRAY_BUFFER, buffer)
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1,-1, 3,-1, -1,3]), gl.STATIC_DRAW)
  const point = gl.getAttribLocation(program, 'point')
  gl.enableVertexAttribArray(point)
  gl.vertexAttribPointer(point, 2, gl.FLOAT, false, 0, 0)
  const texture = gl.createTexture()
  gl.bindTexture(gl.TEXTURE_2D, texture)
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR)
  for (const axis of [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T]) {
    gl.texParameteri(gl.TEXTURE_2D, axis, gl.CLAMP_TO_EDGE)
  }
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, image)
  const time = gl.getUniformLocation(program, 'time')
  const pointer = gl.getUniformLocation(program, 'pointer')
  let frame, last = -100, x = 0, y = 0, targetX = 0, targetY = 0
  function move(event) {
    targetX = event.clientX / innerWidth * 2 - 1
    targetY = event.clientY / innerHeight * 2 - 1
  }
  function draw(now) {
    frame = requestAnimationFrame(draw)
    if (now - last < 32) return
    last = now
    const t = now / 1000
    x += (targetX - x) * .06
    y += (targetY - y) * .06
    gl.uniform1f(time, t)
    gl.uniform2f(pointer, x, y)
    gl.drawArrays(gl.TRIANGLES, 0, 3)
    ctx.clearRect(0, 0, air.width, air.height)
    ctx.strokeStyle = '#35291d'
    ctx.lineWidth = 1.8
    for (let i = 0; i < 7; i++) {
      const a = 470 + ((t * 24 + 370 - i * 31) % 710)
      const b = 162 + Math.sin(i * 2) * 19 + 18 * Math.sin(a / 74) - i * 6
      const wing = 6 * Math.sin(t * 4 + i * 3)
      ctx.globalAlpha = Math.max(0, Math.min(.85, (a-520)/100, (1150-a)/95))
      ctx.beginPath()
      ctx.moveTo(a-10,b-wing)
      ctx.quadraticCurveTo(a-3,b-4,a,b+2)
      ctx.quadraticCurveTo(a+3,b-4,a+10,b-wing)
      ctx.stroke()
    }
    ctx.fillStyle = '#ffdf87'
    for (let i = 0; i < 65; i++) {
      const a = i * 397 % 1774 + 14 * Math.sin(t*.6+i)
      const b = 885 - ((i*173 + t*(7+i%9)) % 565)
      ctx.globalAlpha = (.45 + .44*Math.sin(i+t*1.6))*Math.sin((885-b)*Math.PI/565)
      ctx.beginPath()
      ctx.arc(a,b,1+i%3*.6,0,Math.PI*2)
      ctx.fill()
    }
    screen.hidden = air.hidden = false
  }
  window.addEventListener('pointermove', move)
  frame = requestAnimationFrame(draw)
  return () => {
    cancelAnimationFrame(frame)
    window.removeEventListener('pointermove', move)
    screen.hidden = air.hidden = true
    gl.deleteTexture(texture)
    gl.deleteBuffer(buffer)
    gl.deleteProgram(program)
  }
}

export default function Mural() {
  const image = useRef(null)
  const screen = useRef(null)
  const air = useRef(null)
  useEffect(() => {
    const motion = matchMedia('(prefers-reduced-motion: reduce)')
    const source = image.current
    let stop
    function sync() {
      stop?.()
      stop = undefined
      if (!motion.matches && !document.hidden && source.naturalWidth) {
        stop = animate(screen.current, source, air.current)
      }
    }
    source.addEventListener('load', sync)
    motion.addEventListener('change', sync)
    document.addEventListener('visibilitychange', sync)
    sync()
    return () => {
      stop?.()
      source.removeEventListener('load', sync)
      motion.removeEventListener('change', sync)
      document.removeEventListener('visibilitychange', sync)
    }
  }, [])
  return (
    <div className="mural" tabIndex={0} role="region" aria-label="Karnataka panorama">
      <img ref={image} src={import.meta.env.BASE_URL + 'karnataka.webp'} width="1774" height="887"
        alt="Hampi stone chariot and a Mysuru Dasara elephant flank a sunset river dotted with coracles." />
      <canvas hidden aria-hidden="true" ref={screen} width="1774" height="887" />
      <canvas hidden aria-hidden="true" ref={air} width="1774" height="887" />
    </div>
  )
}
