/* Bold layer: WebGL aurora (React Bits Aurora idea), scroll-velocity marquee, hero parallax, outline numerals, wordmark. */
(() => {
  const M = window.Motion || {}; const { animate, scroll, inView } = M;
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;

  // aurora shader
  const cv = document.querySelector(".bhero__gl");
  if (cv) {
    const gl = cv.getContext("webgl", { antialias: false, alpha: false });
    if (gl) {
      const vs = "attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}";
      const fs = `precision mediump float;uniform vec2 r;uniform float t;uniform vec2 m;
      float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
      float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
      float fbm(vec2 p){float v=0.,a=.5;for(int i=0;i<5;i++){v+=a*n(p);p=p*2.02+vec2(3.1,1.7);a*=.5;}return v;}
      void main(){vec2 uv=gl_FragCoord.xy/r;vec2 q=uv*vec2(r.x/r.y,1.);
        float tt=t*.07;
        float w=fbm(q*1.6+vec2(tt,-tt*.6)+fbm(q*2.4-tt)*1.2+(m-.5)*.4);
        float band=smoothstep(.25,.9,w)*smoothstep(.0,.9,uv.y*1.15+w*.3-.1);
        vec3 base=vec3(.024,.094,.114);
        vec3 teal=vec3(.047,.255,.322);
        vec3 glow=vec3(.5,.88,.82);
        vec3 c=mix(base,teal,smoothstep(.2,.7,w));
        c=mix(c,glow,pow(band,2.4)*.55*(.4+uv.x*.8));
        gl_FragColor=vec4(c,1.);}`;
      const sh = (t, s) => { const o = gl.createShader(t); gl.shaderSource(o, s); gl.compileShader(o); return o; };
      const pr = gl.createProgram(); gl.attachShader(pr, sh(gl.VERTEX_SHADER, vs)); gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, fs)); gl.linkProgram(pr); gl.useProgram(pr);
      const b = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
      const loc = gl.getAttribLocation(pr, "p"); gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
      const U = { r: gl.getUniformLocation(pr, "r"), t: gl.getUniformLocation(pr, "t"), m: gl.getUniformLocation(pr, "m") };
      let mx = .5, my = .5, tx = .5, ty = .5, vis = true, t0 = performance.now();
      const size = () => { const s = Math.min(devicePixelRatio || 1, 1.5) * .6; cv.width = cv.clientWidth * s; cv.height = cv.clientHeight * s; gl.viewport(0, 0, cv.width, cv.height); };
      size(); addEventListener("resize", size);
      new IntersectionObserver(e => { vis = e[0].isIntersecting; }).observe(cv);
      const hero = cv.parentElement;
      hero.addEventListener("pointermove", e => { const r = hero.getBoundingClientRect(); tx = (e.clientX - r.left) / r.width; ty = 1 - (e.clientY - r.top) / r.height; hero.style.setProperty("--cx", e.clientX - r.left + "px"); hero.style.setProperty("--cy", e.clientY - r.top + "px"); });
      const frame = now => { if (vis) { mx += (tx - mx) * .05; my += (ty - my) * .05; gl.uniform2f(U.r, cv.width, cv.height); gl.uniform1f(U.t, calm ? 6 : (now - t0) / 1000 + 6); gl.uniform2f(U.m, mx, my); gl.drawArrays(gl.TRIANGLES, 0, 3); } if (!calm) requestAnimationFrame(frame); };
      requestAnimationFrame(frame); if (calm) setTimeout(() => frame(0), 50);
      const g = document.createElement("div"); g.className = "cglow"; g.setAttribute("aria-hidden", "true"); hero.append(g);
    } else cv.style.background = "radial-gradient(60% 60% at 70% 30%,#1c6a73,#06181d)";
  }

  // hero card parallax
  const card = document.querySelector(".bhero__card img");
  if (card && scroll && animate && !calm) scroll(animate(card, { y: ["-6%", "10%"], scale: [1.05, 1.15] }, { ease: "linear" }), { target: card.parentElement, offset: ["start end", "end start"] });

  // marquee speeds up with scroll velocity (React Bits ScrollVelocity idea)
  const tr = document.querySelector(".marq__track");
  if (tr && !calm) {
    let last = scrollY, v = 0, a = tr.getAnimations()[0];
    const tick = () => { const d = scrollY - last; last = scrollY; v += (Math.min(Math.abs(d), 60) / 12 - v) * .1; if (a) a.playbackRate = 1 + v * 3; requestAnimationFrame(tick); };
    requestAnimationFrame(tick);
  }

  // outlined numerals fill when seen
  document.querySelectorAll(".section--ink .t-stat").forEach(el => inView ? inView(el, () => el.classList.add("is-on"), { amount: .6 }) : el.classList.add("is-on"));
  setTimeout(() => document.querySelectorAll(".section--ink .t-stat").forEach(el => el.classList.add("is-on")), 8000);

  // wordmark rise
  const fw = document.querySelector(".fw");
  if (fw) { inView ? inView(fw, () => { fw.dataset.shown = "1"; }, { amount: .25 }) : (fw.dataset.shown = "1"); setTimeout(() => { fw.dataset.shown = "1"; }, 7000); }
})();
