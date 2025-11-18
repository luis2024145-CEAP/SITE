// CARREGAMENTO
let p = 0;
const bar = document.getElementById("bar");
const percent = document.getElementById("percent");
const loadInterval = setInterval(() => {
  p += 2;
  bar.style.width = p + "%";
  percent.textContent = p + "%";
  if(p >= 100) {
    clearInterval(loadInterval);
    setTimeout(startMatrix, 1500);
  }
}, 60);

// PARTÍCULAS DO LOADER
const lcanvas = document.getElementById("loader-particles");
const lctx = lcanvas.getContext("2d");
lcanvas.width = innerWidth; lcanvas.height = innerHeight;
function loaderParticles() {
  lctx.fillStyle = "rgba(0,0,0,0.05)";
  lctx.fillRect(0,0,lcanvas.width,lcanvas.height);
  for(let i = 0; i < 8; i++) {
    let x = Math.random() * innerWidth;
    let y = Math.random() * innerHeight;
    lctx.beginPath(); lctx.arc(x,y,3,0,Math.PI*2);
    lctx.fillStyle = "#0ff"; lctx.fill();
  }
  requestAnimationFrame(loaderParticles);
}
loaderParticles();

function startMatrix() {
  document.getElementById("loader").style.opacity = "0";
  setTimeout(() => {
    document.getElementById("loader").style.display = "none";
    document.getElementById("matrix").style.display = "block";
    matrixRain();
    setTimeout(showPresentation, 8000);
  }, 1000);
}

// MATRIX RAIN
function matrixRain() {
  const canvas = document.getElementById("matrix");
  const ctx = canvas.getContext("2d");
  canvas.width = innerWidth; canvas.height = innerHeight;
  const chars = "01アイウエオカキクケコ";
  const fontSize = 20;
  const columns = canvas.width / fontSize;
  const drops = Array(Math.floor(columns)).fill(1);

  function draw() {
    ctx.fillStyle = "rgba(0,0,0,0.05)";
    ctx.fillRect(0,0,canvas.width,canvas.height);
    ctx.fillStyle = "#0ff";
    ctx.font = fontSize + "px monospace";
    for(let i = 0; i < drops.length; i++) {
      const text = chars[Math.floor(Math.random() * chars.length)];
      ctx.fillText(text, i * fontSize, drops[i] * fontSize);
      if(drops[i] * fontSize > canvas.height && Math.random() > 0.975) drops[i] = 0;
      drops[i]++;
    }
  }
  setInterval(draw, 35);
}

function showPresentation() {
  document.getElementById("matrix").style.opacity = "0";
  setTimeout(() => {
    document.getElementById("matrix").style.display = "none";
    document.getElementById("presentation").classList.remove("hidden");
  }, 1000);
}

function startAI() {
  document.getElementById("presentation").style.opacity = "0";
  setTimeout(() => {
    document.getElementById("presentation").style.display = "none";
    document.getElementById("ai").classList.remove("hidden");
    startBackground();
  }, 1000);
}

// FUNDO SUAVE (NUNCA COBRE A IA)
function startBackground() {
  const canvas = document.getElementById("bg");
  const ctx = canvas.getContext("2d");
  canvas.width = innerWidth; canvas.height = innerHeight;
  function anim() {
    ctx.fillStyle = "rgba(0,0,0,0.03)";
    ctx.fillRect(0,0,canvas.width,canvas.height);
    requestAnimationFrame(anim);
  }
  anim();
}

// IA 100% FUNCIONAL
function calc() {
  const input = document.getElementById("cmd");
  const result = document.getElementById("result");
  const graph = document.getElementById("graph");
  const ctx = graph.getContext("2d");
  ctx.clearRect(0,0,graph.width,graph.height);

  let cmd = input.value.toLowerCase().trim();
  if(!cmd) return;

  let expr = cmd
    .replace(/raiz\(/g, "Math.sqrt(")
    .replace(/sen\(/g, "Math.sin(toRad(")
    .replace(/cos\(/g, "Math.cos(toRad(")
    .replace(/tan\(/g, "Math.tan(toRad(")
    .replace(/\^/g, "**")
    .replace(/pi/g, "Math.PI");

  function toRad(deg) { return deg * Math.PI / 180; }

  try {
    let res = eval(expr);

    if(cmd.includes("fatorial")) {
      let n = parseInt(cmd.match(/\d+/)[0]);
      let f = 1; for(let i=2; i<=n; i++) f *= i;
      res = f;
    }
    if(cmd.includes("fibonacci")) {
      let n = parseInt(cmd.match(/\d+/)[0]);
      let a=0,b=1,seq=[0,1];
      for(let i=2; i<n; i++) { let c=a+b; seq.push(c); a=b; b=c; }
      res = seq.join(" → ");
    }

    result.innerHTML = `<span style="color:#0f9">► </span>${res}`;

    if(cmd.includes("x")) {
      ctx.strokeStyle = "#0ff"; ctx.lineWidth = 10; ctx.beginPath();
      for(let px=0; px<graph.width; px+=2) {
        let x = (px - graph.width/2) / 50;
        let y = eval(expr.replace(/x/g, x));
        if(!isFinite(y)) continue;
        let py = graph.height/2 - y*50;
        px===0 ? ctx.moveTo(px,py) : ctx.lineTo(px,py);
      }
      ctx.stroke();
      // eixos
      ctx.strokeStyle = "#0ff8"; ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.moveTo(0, graph.height/2); ctx.lineTo(graph.width, graph.height/2);
      ctx.moveTo(graph.width/2, 0); ctx.lineTo(graph.width/2, graph.height);
      ctx.stroke();
    }
  } catch {
    result.innerHTML = "ERRO NA EXPRESSÃO";
  }
}

document.getElementById("cmd").addEventListener("keyup", e => {
  if(e.key === "Enter") calc();
});