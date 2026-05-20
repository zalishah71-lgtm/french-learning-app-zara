* { box-sizing: border-box; }
body { margin: 0; font-family: Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif; color: #0f172a; }
button, input { font: inherit; }
.app { min-height: 100vh; padding: 20px; background: radial-gradient(circle at top left, #bbf7d0, transparent 32%), radial-gradient(circle at top right, #bfdbfe, transparent 30%), linear-gradient(135deg, #f8fafc, #ecfeff, #fdf2f8); overflow: hidden; position: relative; }
.wrap { max-width: 1180px; margin: 0 auto; position: relative; z-index: 2; }
.bgSticker { position: fixed; font-size: 70px; opacity: .18; z-index: 1; animation: float 5s ease-in-out infinite; pointer-events: none; }
@keyframes float { 0%,100% { transform: translateY(0) rotate(-4deg); } 50% { transform: translateY(-18px) rotate(6deg); } }
.hero { position: relative; overflow: hidden; background: #020617; color: white; border-radius: 38px; padding: 36px; box-shadow: 0 30px 80px rgba(15,23,42,.25); margin-bottom: 22px; }
.hero:before { content: ""; position: absolute; right: -40px; top: -40px; width: 240px; height: 240px; background: rgba(52,211,153,.25); filter: blur(35px); border-radius: 999px; }
.heroGrid { display: grid; grid-template-columns: 1fr 250px; gap: 28px; align-items: center; position: relative; z-index: 2; }
.badge { display: inline-flex; align-items: center; gap: 8px; padding: 9px 14px; border-radius: 999px; background: rgba(255,255,255,.1); color: #a7f3d0; font-weight: 800; font-size: 14px; }
h1 { font-size: clamp(42px, 7vw, 76px); line-height: .9; margin: 18px 0 14px; letter-spacing: -3px; }
.hero p { color: #cbd5e1; max-width: 640px; font-size: 18px; line-height: 1.6; }
.giraffe { width: 155px; border-radius: 28px 28px 0 0; background: white; padding: 8px; justify-self: end; filter: drop-shadow(0 22px 30px rgba(0,0,0,.4)); }
.progressBox { background: rgba(255,255,255,.1); border-radius: 28px; padding: 18px; margin-top: 16px; max-width: 330px; }
.progressBar { height: 14px; border-radius: 999px; background: rgba(255,255,255,.18); overflow: hidden; margin: 10px 0; }
.progressFill { height: 100%; width: 22%; border-radius: 999px; background: linear-gradient(90deg, #6ee7b7, #fde047); }
.stats { display: grid; grid-template-columns: repeat(4, 1fr); gap: 14px; margin-bottom: 18px; }
.stat { border-radius: 26px; padding: 20px; color: white; box-shadow: 0 18px 38px rgba(15,23,42,.13); }
.stat:nth-child(1){background:linear-gradient(135deg,#10b981,#0f766e)} .stat:nth-child(2){background:linear-gradient(135deg,#8b5cf6,#d946ef)} .stat:nth-child(3){background:linear-gradient(135deg,#ec4899,#e11d48)} .stat:nth-child(4){background:linear-gradient(135deg,#0ea5e9,#2563eb)}
.stat small { opacity: .82; font-weight: 800; } .stat strong { display:block; font-size: 34px; margin-top: 4px; }
.tabs { position: sticky; top: 12px; z-index: 5; display: flex; gap: 8px; overflow-x: auto; padding: 9px; background: rgba(255,255,255,.75); backdrop-filter: blur(12px); border-radius: 999px; box-shadow: 0 16px 40px rgba(15,23,42,.13); margin-bottom: 22px; }
.tab { border: 0; border-radius: 999px; padding: 13px 17px; font-weight: 900; color: #475569; background: transparent; cursor: pointer; white-space: nowrap; }
.tab.active { background: #020617; color: white; box-shadow: 0 10px 22px rgba(2,6,23,.18); }
.grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 16px; }
.card { background: rgba(255,255,255,.84); backdrop-filter: blur(10px); border-radius: 30px; padding: 22px; box-shadow: 0 18px 42px rgba(15,23,42,.11); }
.card h3 { margin: 8px 0; font-size: 24px; }
.card p { color: #475569; line-height: 1.55; }
.flashCard { min-height: 330px; border-radius: 38px; background: linear-gradient(135deg,#34d399,#22d3ee,#60a5fa); padding: 6px; box-shadow: 0 30px 80px rgba(15,23,42,.2); }
.flashInner { min-height: 318px; border-radius: 32px; background: rgba(255,255,255,.92); display:flex; flex-direction:column; align-items:center; justify-content:center; text-align:center; padding: 30px; }
.bigWord { font-size: clamp(45px,7vw,70px); font-weight: 1000; letter-spacing: -2px; }
.controls { display:flex; gap:10px; flex-wrap:wrap; justify-content:center; margin-top: 22px; }
.btn { border:0; border-radius: 20px; padding: 15px 22px; background:#020617; color:white; font-weight:900; cursor:pointer; } .btn.green { background:#10b981; }
.catRow { display:flex; gap:8px; overflow-x:auto; padding-bottom:12px; } .cat { border:0; border-radius:999px; background:white; padding:10px 14px; font-weight:900; color:#475569; cursor:pointer; } .cat.active { background:#10b981; color:white; }
.wordBubble { border: 0; display: inline-block; margin: 4px; border-radius: 16px; padding: 8px 12px; background: rgba(255,255,255,.86); box-shadow: 0 6px 16px rgba(15,23,42,.08); cursor: pointer; font-weight: 800; color:#0f172a; }
.wordBubble:hover { background: #ecfdf5; transform: translateY(-1px); }
.tip { position: fixed; left: 50%; bottom: 24px; transform: translateX(-50%); width: min(92%, 390px); background: #020617; color: white; border-radius: 28px; padding: 18px; z-index: 20; box-shadow: 0 28px 70px rgba(2,6,23,.35); }
.tip small { color:#6ee7b7; font-weight:800; } .tip h2 { margin:6px 0; font-size:30px; }
.translation { background:#f1f5f9; border-radius:20px; padding:12px; color:#475569; margin-top:10px; }
.lessonCard { margin-bottom: 14px; } .pill { display:inline-block; border-radius:999px; padding:6px 12px; background:#fce7f3; color:#be185d; font-size:12px; font-weight:900; margin-bottom:10px; }
.convTitle { background: linear-gradient(90deg,#8b5cf6,#d946ef); color:white; margin:-22px -22px 18px; padding:22px; border-radius:30px 30px 0 0; }
.searchBox { display:flex; gap:10px; align-items:center; background:rgba(255,255,255,.85); border-radius:24px; padding:12px 16px; box-shadow:0 14px 32px rgba(15,23,42,.1); margin-bottom:16px; }
.searchBox input { border:0; outline:0; width:100%; background:transparent; padding:8px; }
.dictGrid { display:grid; grid-template-columns: repeat(2,1fr); gap: 12px; }
@media (max-width: 800px){ .heroGrid, .stats, .grid, .dictGrid { grid-template-columns: 1fr; } .hero { padding: 25px; border-radius: 30px; } .giraffe { justify-self:start; width:120px; } .bgSticker { font-size: 48px; } }
