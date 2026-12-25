/* The right half of the sign-in page: a black polished form with one long edge. It is as dark as the ground; only the light shows it.
   Two lamps hang over it, one azure (cost), one orange (security). They move together, on one clock, and the form reflects them. */
export function start() {
  const half = document.querySelector(".sign-show"),
    pic = half.querySelector(".lamps"),
    page = document.querySelector(".sign"),
    words = half.querySelector(".line"),
    knob = document.createElement("button");
  let run = 0;
  const flat = () => {
    cancelAnimationFrame(run);
    half.classList.add("is-flat");
    knob.remove();
  }; /* no graphics card to draw on, or it gave up: a picture of it */
  const gl = pic.getContext("webgl2", { alpha: false, antialias: false });
  if (!gl) return flat();
  const VERT = `#version 300 es
  void main(){ vec2 p=vec2(gl_VertexID==1?3.:-1.,gl_VertexID==2?3.:-1.); gl_Position=vec4(p,0,1); }`;
  const FRAG = `#version 300 es
  precision highp float;
  uniform vec2 size; uniform vec3 view; uniform float lamps, power, glow; out vec4 o;   /* view: where the picture starts, and how many of its units one pixel is */
  float edge(float x){ return tanh(1.3*x)*.5+.5; }
  float hill(float y,float back,float front){ float k=y/(y<0.?back:front); return exp(-k*k); }
  /* the two lamps' colours as the lacquer gives them back: deep where little light comes back, clear where much does */
  vec3 azure(float i){ i=min(i,1.15); return i*vec3(.0033,.165,.76)+i*i*i*i*vec3(.036,.105,.16); }
  vec3 orange(float i){ i=min(i,1.15); return i*vec3(.90,.078,.004)+i*i*i*i*vec3(.10,.085,.036); }
  /* the edge, in a turned frame: u runs along it, v away from it */
  const vec2 O=vec2(4.05,2.65), T0=vec2(.7986,.6018), N0=vec2(.6018,-.7986); const float A=1.25, K=.44;
  /* what one lamp does on the sheet. h: how far this place is turned from the lamp, along the sheet. The body takes a deep colour, a wide soft reflection lies on it,
     and in that the lamp itself, sharp on the side that looks at the other lamp. Farther back the sheet turns to the lamp once more, more quietly */
  float sheet(float h){ return .070*edge((-.35-h)/.9)+.62*hill(h+1.02,1.12,.60)+.24*edge((-.62-h)/.045)*exp(min(0.,h+.62)/.75)+.27*hill(h+4.5,1.15,.95); }
  vec3 look(vec2 p){
    float g=gl_FragCoord.x/size.x, px=view.z; vec3 ground=mix(vec3(.0140,.0218,.0207),vec3(.0014,.0020,.0019),smoothstep(-.15,1.05,g));
    vec2 q=p-O; float u=dot(q,T0), v=dot(q,N0), s=u, far=(v+A*sin(K*u))/sqrt(1.+A*A*K*K); if(far<-2.4) return ground;
    for(int i=0;i<4;i++){ float c0=-A*sin(K*s), c1=-A*K*cos(K*s), c2=A*K*K*sin(K*s); s-=((s-u)+(c0-v)*c1)/max(.35,1.+c1*c1+(c0-v)*c2); }
    float c0=-A*sin(K*s), c1=-A*K*cos(K*s), d=((v-c0)-(u-s)*c1)/sqrt(1.+c1*c1); if(far<-1.6) d=far; float x=max(d,0.);
    /* under the form: its shadow on the ground */
    vec3 c=ground*(1.-.6*exp(-max(-d,0.)/.40));
    float on=smoothstep(-.7*px,.7*px,d);
    if(on>0.){
      float m=lamps, w=mix(s,u,x/(x+2.2));                         /* m: where the lamps stand. Both move with this one number */
      float ha=w-(.75+m)+.150*(x-1.5)*(x-1.5)-.10*x, hb=(1.05+m)-w+.120*(x-2.5)*(x-2.5);   /* the lines of equal light on a bent sheet are long loops */
      float la=sheet(ha), lb=sheet(hb), both=la+lb+.004; vec3 body=vec3(.0036,.0050,.0052)+azure(la*la/both)+orange(lb*lb/both);   /* where the lamps meet, the sheet is black: the two colours never mix */
      body*=1.-.80*exp(-x/.085);
      /* the edge itself: a rolled lip that shows each side the other lamp */
      float lip=exp(-pow((x-.022)/.016,2.)), mid=.9+m;
      body=mix(body,orange(1.12*edge((mid-.75-s)/.75)*edge((s+6.4-m)/1.8))+azure(1.12*edge((s-mid-.75)/.75))+vec3(.010,.012,.013),lip);
      c=mix(c,body,on);
    }
    return mix(ground,c*glow,power);
  }
  float hash(vec2 p){ vec3 q=fract(vec3(p.xyx)*.1031); q+=dot(q,q.yzx+33.33); return fract((q.x+q.y)*q.z); }
  void main(){
    vec2 at=vec2(gl_FragCoord.x,size.y-gl_FragCoord.y); vec3 c=look(view.xy+at*view.z);
    c=min(c,1.); c=mix(c*12.92,1.055*pow(max(c,1e-5),vec3(1./2.4))-.055,step(.0031308,c));
    /* two draws of chance, one step of colour wide: no bands, and nothing to see */
    vec2 h=gl_FragCoord.xy; c+=(vec3(hash(h),hash(h+71.7),hash(h+19.3))+vec3(hash(h+37.1),hash(h+5.9),hash(h+53.3))-1.)/255.; o=vec4(c,1);
  }`;
  const part = (type, src) => {
      const s = gl.createShader(type);
      gl.shaderSource(s, src);
      gl.compileShader(s);
      return s;
    },
    prog = gl.createProgram();
  gl.attachShader(prog, part(gl.VERTEX_SHADER, VERT));
  gl.attachShader(prog, part(gl.FRAGMENT_SHADER, FRAG));
  gl.linkProgram(prog);
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return flat();
  gl.useProgram(prog);
  pic.addEventListener("webglcontextlost", flat);
  const at = Object.fromEntries(
    ["size", "view", "lamps", "power", "glow"].map((n) => [n, gl.getUniformLocation(prog, n)]),
  );

  /* the lamps go there and back once in 28 seconds. They come up out of the dark near the middle of their way, where both are equally strong; there the picture also stands with reduced motion */
  const TURN = (2 * Math.PI) / 28,
    FIRST = -0.42,
    REST = 3.3,
    UP = 2.8,
    ease = (x) => {
      x = Math.min(1, Math.max(0, x));
      return x * x * x * (x * (6 * x - 15) + 10);
    };
  const calm = matchMedia("(prefers-reduced-motion:reduce)");
  let W = 0,
    H = 0,
    k = 1,
    up = 0,
    fine = 1,
    late = 0,
    glow = 1,
    t = 0,
    last = 0,
    held = false;
  const draw = () => {
    const s = calm.matches ? REST : t;
    gl.viewport(0, 0, W, H);
    gl.uniform2f(at.size, W, H);
    gl.uniform3f(at.view, 8.55 - W / k, up, 1 / k);
    gl.uniform1f(at.lamps, 1.55 * Math.sin(FIRST + s * TURN) + up * 0.5);
    gl.uniform1f(at.power, ease(s / UP));
    gl.uniform1f(at.glow, glow);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  };
  /* where the form's edge runs, at a height of the picture: the same line as in the shader */
  const edge = (y) => {
    let a = -6,
      b = 9;
    for (let i = 0; i < 24; i++) {
      const u = (a + b) / 2;
      if (2.65 + 0.6018 * u + 0.99825 * Math.sin(0.44 * u) < y) a = u;
      else b = u;
    }
    return 4.05 + 0.7986 * a - 0.75225 * Math.sin(0.44 * a);
  };
  /* the picture is drawn for 8.55 x 9.81. It fills the half, its right side always on the right, and the two lamps meet in the middle of what is seen of it (up: what is cut off at the top).
     The form ends above the words. In a strip at the foot of the page it comes down beside them, as far as every line keeps its distance, and ends over the last line of the page */
  const fit = () => {
    const d = Math.min(devicePixelRatio || 1, 2) * fine,
      w = Math.max(1, Math.round(pic.clientWidth * d)),
      h = Math.max(1, Math.round(pic.clientHeight * d));
    if (w !== W || h !== H) {
      W = pic.width = w;
      H = pic.height = h;
    }
    const strip = W / H > 1.15;
    k = strip ? (W / 8.55) * 0.8 : Math.max(W / 8.55, H / 9.81);
    up = Math.max(0, 7.5 - (words.offsetTop * d) / k);
    if (strip) {
      const o = half.getBoundingClientRect(),
        away = parseFloat(getComputedStyle(words).fontSize) * 1.1,
        lines = [...words.childNodes].map((n) => {
          const r = document.createRange();
          r.selectNodeContents(n);
          const b = r.getBoundingClientRect();
          return [((b.top - o.top) * d) / k, 8.55 - ((o.right - b.right - away) * d) / k];
        });
      up = Math.max(0, 6.72 - (H - 50 * d) / k);
      while (up < 6.2 && lines.some(([y, x]) => edge(up + y) < x)) up += 0.04;
    }
    draw();
  };
  const step = (now) => {
    const dt = last ? Math.min(now - last, 100) : 16;
    last = now;
    t += dt / 1000;
    glow += ((page.classList.contains("is-going") ? 1.16 : 1) - glow) * (1 - Math.exp(-dt / 700));
    draw(); /* while the reader is on the way to Microsoft or Google the light is a little stronger */
    /* a computer that cannot keep up gets fewer pixels, not fewer moments */
    late = dt > 34 ? late + 1 : Math.max(0, late - 2);
    if (late > 90 && fine > 0.5) {
      fine -= 0.25;
      late = 0;
      fit();
    }
    run = requestAnimationFrame(step);
  };

  const HOLD =
      '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 4.5h4v15h-4zM13.5 4.5h4v15h-4z"/></svg>',
    PLAY = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4v16l13-8z"/></svg>';
  const go = () => {
    cancelAnimationFrame(run);
    if (half.classList.contains("is-flat")) return;
    last = 0;
    const quiet = calm.matches;
    knob.hidden = quiet;
    knob.innerHTML = held ? PLAY : HOLD;
    knob.setAttribute("aria-label", held ? "Play the animation" : "Pause the animation");
    if (quiet || held) draw();
    else run = requestAnimationFrame(step);
  };
  knob.type = "button";
  knob.className = "lamps-hold";
  knob.addEventListener("click", () => {
    held = !held;
    go();
  });
  half.append(knob);
  new ResizeObserver(fit).observe(pic);
  if (document.fonts) document.fonts.ready.then(fit);
  calm.addEventListener("change", go);
  const dense = () =>
    matchMedia(`(resolution:${devicePixelRatio}dppx)`).addEventListener(
      "change",
      () => {
        fit();
        dense();
      },
      { once: true },
    );
  dense();
  fit();
  go();
}
