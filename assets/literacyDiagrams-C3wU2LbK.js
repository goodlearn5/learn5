function e(e=2,t=-4,n){let r=Number.isFinite(Number(e))?Number(e):2,i=Number.isFinite(Number(t))?Number(t):-4,a=n||`L: y = ${r===1?``:r===-1?`-`:r}x${i===0?``:i>0?` + ${i}`:` - ${Math.abs(i)}`}`,o=e=>200+e*20,s=e=>150-e*20,c=[],l=(e,t)=>{e>=-9.001&&e<=9.001&&t>=-6.501&&t<=6.501&&(c.some(n=>Math.hypot(n[0]-e,n[1]-t)<.05)||c.push([e,t]))};l(-9,r*-9+i),l(9,r*9+i),r!==0&&(l((6.5-i)/r,6.5),l((-6.5-i)/r,-6.5));let u=c[0]||[-9,i],d=c[1]||[9,i],f=i>=-6.5&&i<=6.5,p=r===0?null:-i/r,m=p!==null&&Math.abs(p)<=9&&!(Math.abs(p)<.05&&Math.abs(i)<.05),h=e=>Number.isInteger(e)?`${e}`:e.toFixed(1).replace(/\.0$/,``),g=d[1]>=u[1]?d:u,_=Math.min(310,Math.max(40,o(g[0])-(o(g[0])>250?60:-8))),v=Math.min(270,Math.max(38,s(g[1])+(s(g[1])<60?18:-8)));return`<svg viewBox="0 0 400 300" width="100%" height="220" xmlns="http://www.w3.org/2000/svg" style="background:#f8fafc;border-radius:12px;border:1.5px solid #cbd5e1;">
    <defs>
      <pattern id="grid-coord" width="20" height="20" patternUnits="userSpaceOnUse">
        <path d="M 20 0 L 0 0 0 20" fill="none" stroke="#e2e8f0" stroke-width="1"/>
      </pattern>
      <marker id="arrow-coord" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M 0 0 L 10 5 L 0 10 z" fill="#475569"/>
      </marker>
    </defs>
    <rect width="100%" height="100%" rx="12" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>
    <rect width="100%" height="100%" rx="12" fill="url(#grid-coord)" />
    <!-- 坐標軸 -->
    <line x1="20" y1="150" x2="380" y2="150" stroke="#475569" stroke-width="2" marker-end="url(#arrow-coord)"/>
    <line x1="200" y1="280" x2="200" y2="20" stroke="#475569" stroke-width="2" marker-end="url(#arrow-coord)"/>
    <text x="385" y="155" font-size="14" font-weight="bold" fill="#334155">x</text>
    <text x="205" y="18" font-size="14" font-weight="bold" fill="#334155">y</text>
    <text x="186" y="165" font-size="13" font-weight="bold" fill="#64748b">O</text>
    <!-- 直線 L -->
    <line x1="${o(u[0]).toFixed(1)}" y1="${s(u[1]).toFixed(1)}" x2="${o(d[0]).toFixed(1)}" y2="${s(d[1]).toFixed(1)}" stroke="#2563eb" stroke-width="3" stroke-linecap="round"/>
    <!-- 截距點標註 -->
    ${f?`<circle cx="200" cy="${s(i).toFixed(1)}" r="4.5" fill="#ef4444"/><text x="138" y="${(s(i)+5).toFixed(1)}" font-size="12" font-weight="bold" fill="#dc2626">B(0, ${h(i)})</text>`:``}
    ${m?`<circle cx="${o(p).toFixed(1)}" cy="150" r="4.5" fill="#ef4444"/><text x="${(o(p)-8).toFixed(1)}" y="140" font-size="12" font-weight="bold" fill="#dc2626">A(${h(p)}, 0)</text>`:``}
    <text x="${_.toFixed(1)}" y="${v.toFixed(1)}" font-size="13.5" font-weight="bold" fill="#1d4ed8">${a}</text>
  </svg>`}function t(e=60,t=70,n=50){let r=Math.max(20,Math.min(115,Number(t)||70))*Math.PI/180,i=Math.max(20,Math.min(115,Number(n)||50))*Math.PI/180,a=Math.sin(r+i),o=a>.1?220*Math.sin(i)/a:154,s=60+o*Math.cos(r),c=196-o*Math.sin(r);if(c<38){let e=158/(196-c);s=60+(s-60)*e,c=38}s=Math.max(40,Math.min(310,s));let l=s-280,u=c-196,d=Math.hypot(l,u)||1,f=280+l/d*24,p=196+u/d*24;return`<svg viewBox="0 0 380 240" width="100%" height="200" xmlns="http://www.w3.org/2000/svg" style="background:#f8fafc;border-radius:12px;border:1.5px solid #cbd5e1;">
    <rect width="100%" height="100%" rx="12" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>
    <polygon points="${s.toFixed(1)},${c.toFixed(1)} 60,196 280,196" fill="#eff6ff" stroke="#3b82f6" stroke-width="2.5" stroke-linejoin="round"/>
    <!-- BC 邊延長線至 D 與頂點 C 外角弧 -->
    <line x1="280" y1="196" x2="358" y2="196" stroke="#3b82f6" stroke-width="2.5" stroke-linecap="round"/>
    <path d="M ${f.toFixed(1)},${p.toFixed(1)} A 24,24 0 0,1 304,196" fill="none" stroke="#dc2626" stroke-width="2.2"/>
    <text x="292" y="176" font-size="13" font-weight="bold" fill="#dc2626">∠ACD = ?</text>
    <!-- 頂點與已知內角標記 -->
    <text x="${(s-24).toFixed(1)}" y="${(c-12).toFixed(1)}" font-size="15" font-weight="bold" fill="#1e3a8a">A (${e}°)</text>
    <text x="32" y="216" font-size="15" font-weight="bold" fill="#1e3a8a">B (${t}°)</text>
    <text x="274" y="218" font-size="15" font-weight="bold" fill="#1e3a8a">C</text>
    <text x="352" y="218" font-size="15" font-weight="bold" fill="#1e3a8a">D</text>
  </svg>`}function n(e=`series`,t=`4Ω`,n=`6Ω`,r=`12V`){return e===`parallel`?`<svg viewBox="0 0 420 250" width="100%" height="210" xmlns="http://www.w3.org/2000/svg" style="background:#f8fafc;border-radius:12px;border:1.5px solid #cbd5e1;">
      <rect width="100%" height="100%" rx="12" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>
      <!-- 電池 -->
      <line x1="50" y1="125" x2="120" y2="125" stroke="#334155" stroke-width="2.5"/>
      <line x1="120" y1="105" x2="120" y2="145" stroke="#ef4444" stroke-width="3"/>
      <line x1="130" y1="115" x2="130" y2="135" stroke="#334155" stroke-width="4"/>
      <text x="110" y="98" font-size="12" font-weight="bold" fill="#ef4444">+</text>
      <text x="135" y="98" font-size="12" font-weight="bold" fill="#334155">-</text>
      <text x="108" y="165" font-size="13" font-weight="bold" fill="#0f172a">V = ${r}</text>
      <!-- 主導線 -->
      <line x1="130" y1="125" x2="200" y2="125" stroke="#334155" stroke-width="2.5"/>
      <line x1="200" y1="65" x2="200" y2="185" stroke="#334155" stroke-width="2.5"/>
      <!-- 上支路 R1 -->
      <line x1="200" y1="65" x2="250" y2="65" stroke="#334155" stroke-width="2.5"/>
      <rect x="250" y="55" width="50" height="20" fill="#e0e7ff" stroke="#4338ca" stroke-width="2"/>
      <text x="262" y="70" font-size="13" font-weight="bold" fill="#312e81">${t}</text>
      <line x1="300" y1="65" x2="350" y2="65" stroke="#334155" stroke-width="2.5"/>
      <!-- 下支路 R2 -->
      <line x1="200" y1="185" x2="250" y2="185" stroke="#334155" stroke-width="2.5"/>
      <rect x="250" y="175" width="50" height="20" fill="#fee2e2" stroke="#b91c1c" stroke-width="2"/>
      <text x="262" y="190" font-size="13" font-weight="bold" fill="#991b1b">${n}</text>
      <line x1="300" y1="185" x2="350" y2="185" stroke="#334155" stroke-width="2.5"/>
      <!-- 匯流 -->
      <line x1="350" y1="65" x2="350" y2="185" stroke="#334155" stroke-width="2.5"/>
      <line x1="350" y1="125" x2="380" y2="125" stroke="#334155" stroke-width="2.5"/>
      <line x1="380" y1="125" x2="380" y2="225" stroke="#334155" stroke-width="2.5"/>
      <line x1="380" y1="225" x2="240" y2="225" stroke="#334155" stroke-width="2.5"/>
      <line x1="210" y1="225" x2="50" y2="225" stroke="#334155" stroke-width="2.5"/>
      <line x1="50" y1="225" x2="50" y2="125" stroke="#334155" stroke-width="2.5"/>
      <!-- 開關 S（閉合通路） -->
      <line x1="210" y1="225" x2="240" y2="225" stroke="#10b981" stroke-width="3.5"/>
      <circle cx="210" cy="225" r="4" fill="#10b981"/>
      <circle cx="240" cy="225" r="4" fill="#10b981"/>
      <text x="195" y="244" font-size="12" font-weight="bold" fill="#047857">開關 S（閉合）</text>
    </svg>`:`<svg viewBox="0 0 400 220" width="100%" height="190" xmlns="http://www.w3.org/2000/svg" style="background:#f8fafc;border-radius:12px;border:1.5px solid #cbd5e1;">
    <rect width="100%" height="100%" rx="12" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>
    <rect x="40" y="40" width="320" height="140" fill="none" stroke="#334155" stroke-width="2.5" rx="10"/>
    <!-- 電池 (上方) -->
    <rect x="170" y="32" width="60" height="16" fill="#f8fafc"/>
    <line x1="190" y1="28" x2="190" y2="52" stroke="#ef4444" stroke-width="3"/>
    <line x1="205" y1="34" x2="205" y2="46" stroke="#334155" stroke-width="4"/>
    <text x="180" y="24" font-size="12" font-weight="bold" fill="#ef4444">+</text>
    <text x="210" y="24" font-size="12" font-weight="bold" fill="#334155">-</text>
    <text x="180" y="68" font-size="13" font-weight="bold" fill="#0f172a">${r}</text>
    <!-- 電阻 R1 (右側) -->
    <rect x="345" y="70" width="30" height="40" fill="#e0e7ff" stroke="#4338ca" stroke-width="2"/>
    <text x="315" y="95" font-size="13" font-weight="bold" fill="#312e81">${t}</text>
    <!-- 電阻 R2 (右側偏下) -->
    <rect x="345" y="125" width="30" height="40" fill="#fee2e2" stroke="#b91c1c" stroke-width="2"/>
    <text x="315" y="150" font-size="13" font-weight="bold" fill="#991b1b">${n}</text>
    <!-- 安培計 A (下方) -->
    <circle cx="200" cy="180" r="16" fill="#f0fdf4" stroke="#16a34a" stroke-width="2"/>
    <text x="195" y="185" font-size="14" font-weight="bold" fill="#15803d">A</text>
    <text x="182" y="209" font-size="12" font-weight="bold" fill="#15803d">安培計</text>
  </svg>`}function r(e=0,t=20,n=5,r=10){let i=Math.max(0,Number(e)||0),a=Math.max(i+1,Number(t)||20),o=Math.max(1,Number(n)||5),s=Math.max(o+1,Number(r)||10),c=a,l=e=>50+e/s*260,u=e=>180-e/c*115,d=l(o),f=l(s),p=u(i),m=u(a);return`<svg viewBox="0 0 380 230" width="100%" height="200" xmlns="http://www.w3.org/2000/svg" style="background:#f8fafc;border-radius:12px;border:1.5px solid #cbd5e1;">
    <defs>
      <marker id="arrow-vt" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M 0 0 L 10 5 L 0 10 z" fill="#475569"/>
      </marker>
    </defs>
    <rect width="100%" height="100%" rx="12" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>
    <!-- 坐標軸 -->
    <line x1="50" y1="180" x2="348" y2="180" stroke="#475569" stroke-width="2" marker-end="url(#arrow-vt)"/>
    <line x1="50" y1="180" x2="50" y2="30" stroke="#475569" stroke-width="2" marker-end="url(#arrow-vt)"/>
    <text x="352" y="185" font-size="12.5" font-weight="bold" fill="#334155">t (s)</text>
    <text x="24" y="25" font-size="12.5" font-weight="bold" fill="#334155">v (m/s)</text>
    <text x="36" y="195" font-size="12" font-weight="bold" fill="#64748b">0</text>
    <!-- 區塊填色 -->
    <polygon points="50,180 50,${p.toFixed(1)} ${d.toFixed(1)},${m.toFixed(1)} ${d.toFixed(1)},180" fill="#3b82f6" fill-opacity="0.15"/>
    <polygon points="${d.toFixed(1)},${m.toFixed(1)} ${f.toFixed(1)},${m.toFixed(1)} ${f.toFixed(1)},180 ${d.toFixed(1)},180" fill="#10b981" fill-opacity="0.15"/>
    <!-- 曲線：0~t1 等加速，t1~t2 等速 -->
    <line x1="50" y1="${p.toFixed(1)}" x2="${d.toFixed(1)}" y2="${m.toFixed(1)}" stroke="#2563eb" stroke-width="3"/>
    <line x1="${d.toFixed(1)}" y1="${m.toFixed(1)}" x2="${f.toFixed(1)}" y2="${m.toFixed(1)}" stroke="#2563eb" stroke-width="3"/>
    <!-- 虛線與標記 -->
    <line x1="${d.toFixed(1)}" y1="180" x2="${d.toFixed(1)}" y2="${m.toFixed(1)}" stroke="#94a3b8" stroke-width="1.5" stroke-dasharray="3,3"/>
    <line x1="${f.toFixed(1)}" y1="180" x2="${f.toFixed(1)}" y2="${m.toFixed(1)}" stroke="#94a3b8" stroke-width="1.5" stroke-dasharray="3,3"/>
    <line x1="50" y1="${m.toFixed(1)}" x2="${d.toFixed(1)}" y2="${m.toFixed(1)}" stroke="#94a3b8" stroke-width="1.5" stroke-dasharray="3,3"/>
    <text x="${(d-4).toFixed(1)}" y="198" font-size="12" font-weight="bold" fill="#0f172a">${o}</text>
    <text x="${(f-6).toFixed(1)}" y="198" font-size="12" font-weight="bold" fill="#0f172a">${s}</text>
    <text x="22" y="${(m+4).toFixed(1)}" font-size="12" font-weight="bold" fill="#0f172a">${a}</text>
    ${i>0?`<text x="22" y="${(p+4).toFixed(1)}" font-size="12" font-weight="bold" fill="#0f172a">${i}</text>`:``}
    <text x="${((50+d)/2-22).toFixed(1)}" y="${(180-(180-m)*.28).toFixed(1)}" font-size="11.5" font-weight="bold" fill="#1d4ed8">甲區(位移)</text>
    <text x="${((d+f)/2-28).toFixed(1)}" y="${((m+180)/2+4).toFixed(1)}" font-size="11.5" font-weight="bold" fill="#047857">乙區(位移)</text>
  </svg>`}function i(e=`甲物質`,t=`乙物質`){return`<svg viewBox="0 0 380 230" width="100%" height="200" xmlns="http://www.w3.org/2000/svg" style="background:#f8fafc;border-radius:12px;border:1.5px solid #cbd5e1;">
    <defs>
      <marker id="arrow-density" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M 0 0 L 10 5 L 0 10 z" fill="#475569"/>
      </marker>
    </defs>
    <rect width="100%" height="100%" rx="12" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>
    <!-- 坐標軸 -->
    <line x1="50" y1="180" x2="350" y2="180" stroke="#475569" stroke-width="2" marker-end="url(#arrow-density)"/>
    <line x1="50" y1="180" x2="50" y2="30" stroke="#475569" stroke-width="2" marker-end="url(#arrow-density)"/>
    <text x="305" y="205" font-size="12.5" font-weight="bold" fill="#334155">體積 V (cm³)</text>
    <text x="20" y="23" font-size="12.5" font-weight="bold" fill="#334155">質量 M (g)</text>
    <text x="36" y="195" font-size="12" font-weight="bold" fill="#64748b">0</text>
    <!-- 直線 甲 (較陡，密度較大：V=20, M=50 -> D=2.5) -->
    <line x1="50" y1="180" x2="190" y2="60" stroke="#2563eb" stroke-width="3"/>
    <circle cx="150" cy="94" r="4" fill="#2563eb"/>
    <text x="172" y="53" font-size="13" font-weight="bold" fill="#1d4ed8">${e} (D甲)</text>
    <line x1="150" y1="180" x2="150" y2="94" stroke="#94a3b8" stroke-width="1.5" stroke-dasharray="3,3"/>
    <line x1="50" y1="94" x2="150" y2="94" stroke="#94a3b8" stroke-width="1.5" stroke-dasharray="3,3"/>
    <text x="142" y="196" font-size="12" font-weight="bold" fill="#0f172a">20</text>
    <text x="25" y="98" font-size="12" font-weight="bold" fill="#0f172a">50</text>
    <!-- 直線 乙 (較緩，密度較小：V=40, M=40 -> D=1.0) -->
    <line x1="50" y1="180" x2="310" y2="90" stroke="#059669" stroke-width="3"/>
    <circle cx="250" cy="111" r="4" fill="#059669"/>
    <text x="275" y="83" font-size="13" font-weight="bold" fill="#047857">${t} (D乙)</text>
    <line x1="250" y1="180" x2="250" y2="111" stroke="#94a3b8" stroke-width="1.5" stroke-dasharray="3,3"/>
    <line x1="50" y1="111" x2="250" y2="111" stroke="#94a3b8" stroke-width="1.5" stroke-dasharray="3,3"/>
    <text x="242" y="196" font-size="12" font-weight="bold" fill="#0f172a">40</text>
    <text x="25" y="116" font-size="12" font-weight="bold" fill="#0f172a">40</text>
  </svg>`}function a(){let e=(e,t,n=14)=>`<circle cx="${e}" cy="${t}" r="${n}" fill="#334155" stroke="#94a3b8" stroke-width="1"/><path d="M ${e},${t-n} A ${n},${n} 0 0,1 ${e},${t+n} Z" fill="#fbbf24"/>`;return`<svg viewBox="0 0 430 250" width="100%" height="210" xmlns="http://www.w3.org/2000/svg" style="background:#0f172a;border-radius:12px;border:1.5px solid #334155;">
    <rect width="100%" height="100%" rx="12" fill="#0f172a" stroke="#334155" stroke-width="1.5"/>
    <!-- 平行太陽光（右側射入 ←） -->
    <line x1="398" y1="18" x2="398" y2="232" stroke="#f59e0b" stroke-width="3"/>
    <line x1="392" y1="60" x2="365" y2="60" stroke="#fbbf24" stroke-width="1.8" stroke-dasharray="3,2"/>
    <polygon points="365,60 372,56 372,64" fill="#fbbf24"/>
    <line x1="392" y1="190" x2="365" y2="190" stroke="#fbbf24" stroke-width="1.8" stroke-dasharray="3,2"/>
    <polygon points="365,190 372,186 372,194" fill="#fbbf24"/>
    <text x="382" y="125" font-size="12.5" font-weight="bold" fill="#fbbf24" text-anchor="middle" writing-mode="vertical-rl">太陽光 ←</text>
    <!-- 標題 -->
    <text x="16" y="24" font-size="11.5" font-weight="bold" fill="#cbd5e1">北極上空俯視（逆時針公轉）</text>
    <!-- 地球（右半向陽晝面，左半背陽夜面） -->
    <circle cx="195" cy="125" r="26" fill="#38bdf8"/>
    <path d="M 195,99 A 26,26 0 0,0 195,151 Z" fill="#0369a1"/>
    <text x="195" y="130" font-size="12" font-weight="bold" fill="#ffffff" text-anchor="middle">地球</text>
    <!-- 公轉軌道 -->
    <ellipse cx="195" cy="125" rx="118" ry="74" fill="none" stroke="#64748b" stroke-width="1.5" stroke-dasharray="4,4"/>
    <!-- A: 朔（新月，右側日地之間；右半受光、朝地球面全暗） -->
    ${e(313,125)}
    <text x="313" y="102" font-size="11.5" font-weight="bold" fill="#f8fafc" text-anchor="middle">A：朔（新月）</text>
    <!-- B: 上弦月（上方；俯視右半受光，地球見右半亮） -->
    ${e(195,51)}
    <text x="218" y="48" font-size="11.5" font-weight="bold" fill="#f8fafc">B：上弦月</text>
    <text x="218" y="62" font-size="10" fill="#94a3b8">（地視右半亮）</text>
    <!-- C: 望（滿月，左側背日側；俯視右半受光、朝地球面全亮） -->
    ${e(77,125)}
    <text x="77" y="102" font-size="11.5" font-weight="bold" fill="#f8fafc" text-anchor="middle">C：望（滿月）</text>
    <!-- D: 下弦月（下方；俯視右半受光，地球見左半亮） -->
    ${e(195,199)}
    <text x="218" y="196" font-size="11.5" font-weight="bold" fill="#f8fafc">D：下弦月</text>
    <text x="218" y="210" font-size="10" fill="#94a3b8">（地視左半亮）</text>
  </svg>`}function o(){return`<svg viewBox="0 0 380 230" width="100%" height="200" xmlns="http://www.w3.org/2000/svg" style="background:#f1f5f9;border-radius:12px;border:1.5px solid #cbd5e1;">
    <rect width="100%" height="100%" rx="12" fill="#f1f5f9" stroke="#cbd5e1" stroke-width="1.5"/>
    <!-- 外圈 100m -->
    <path d="M 50,120 Q 90,40 200,50 Q 320,60 330,130 Q 340,200 210,195 Q 80,210 50,120 Z" fill="none" stroke="#15803d" stroke-width="2"/>
    <text x="75" y="115" font-size="11" font-weight="bold" fill="#166534">100m</text>
    <!-- 次圈 200m -->
    <path d="M 90,125 Q 120,70 200,75 Q 280,80 290,130 Q 295,175 200,170 Q 110,180 90,125 Z" fill="none" stroke="#16a34a" stroke-width="2"/>
    <text x="110" y="125" font-size="11" font-weight="bold" fill="#15803d">200m</text>
    <!-- 山頂甲 300m -->
    <path d="M 120,125 Q 135,95 165,100 Q 185,115 170,140 Q 135,150 120,125 Z" fill="none" stroke="#84cc16" stroke-width="2"/>
    <circle cx="150" cy="120" r="3" fill="#dc2626"/>
    <text x="145" y="113" font-size="13" font-weight="bold" fill="#b91c1c">▲ 甲峰 (350m)</text>
    <!-- 山頂乙 300m -->
    <path d="M 220,125 Q 235,95 265,100 Q 285,115 270,140 Q 235,150 220,125 Z" fill="none" stroke="#84cc16" stroke-width="2"/>
    <circle cx="250" cy="120" r="3" fill="#dc2626"/>
    <text x="245" y="113" font-size="13" font-weight="bold" fill="#b91c1c">▲ 乙峰 (320m)</text>
    <!-- 鞍部丙 -->
    <text x="190" y="130" font-size="13" font-weight="bold" fill="#2563eb">★ 丙</text>
    <text x="175" y="148" font-size="11" font-weight="bold" fill="#1d4ed8">(鞍部)</text>
    <!-- 比例尺與指北針 -->
    <line x1="280" y1="205" x2="350" y2="205" stroke="#0f172a" stroke-width="3"/>
    <text x="295" y="220" font-size="11" font-weight="bold" fill="#0f172a">0   500m</text>
    <polygon points="340,30 345,15 350,30 345,26" fill="#ef4444"/>
    <text x="342" y="42" font-size="11" font-weight="bold" fill="#0f172a">N</text>
  </svg>`}function s(e=`demand_increase`){let t=e===`demand_increase`||e===`demand_decrease`,n=e===`demand_increase`||e===`supply_increase`?48:-48,r=185+n/2,i=120/210,a=t?110-n/2*i:110+n/2*i;return`<svg viewBox="0 0 380 230" width="100%" height="200" xmlns="http://www.w3.org/2000/svg" style="background:#f8fafc;border-radius:12px;border:1.5px solid #cbd5e1;">
    <defs>
      <marker id="arrow-sd" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M 0 0 L 10 5 L 0 10 z" fill="#475569"/>
      </marker>
    </defs>
    <rect width="100%" height="100%" rx="12" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>
    <!-- 坐標軸 -->
    <line x1="50" y1="190" x2="350" y2="190" stroke="#475569" stroke-width="2" marker-end="url(#arrow-sd)"/>
    <line x1="50" y1="190" x2="50" y2="25" stroke="#475569" stroke-width="2" marker-end="url(#arrow-sd)"/>
    <text x="322" y="210" font-size="12.5" font-weight="bold" fill="#334155">數量 (Q)</text>
    <text x="18" y="20" font-size="12.5" font-weight="bold" fill="#334155">價格 (P)</text>
    <text x="36" y="205" font-size="12" font-weight="bold" fill="#64748b">0</text>
    <!-- 供給曲線 S -->
    <line x1="80" y1="170" x2="290" y2="50" stroke="#059669" stroke-width="2.5"/>
    <text x="294" y="45" font-size="12.5" font-weight="bold" fill="#059669">S (供給)</text>
    <!-- 需求曲線 D -->
    <line x1="80" y1="50" x2="290" y2="170" stroke="#dc2626" stroke-width="2.5"/>
    <text x="294" y="182" font-size="12.5" font-weight="bold" fill="#dc2626">D (原需求)</text>
    <!-- 移動後曲線 -->
    ${t?`<line x1="${80+n}" y1="50" x2="${290+n}" y2="170" stroke="#dc2626" stroke-width="2.5" stroke-dasharray="5,4"/>
       <text x="${Math.min(345,Math.max(25,295+n))}" y="170" font-size="13" font-weight="bold" fill="#b91c1c">D'</text>`:`<line x1="${80+n}" y1="170" x2="${290+n}" y2="50" stroke="#059669" stroke-width="2.5" stroke-dasharray="5,4"/>
       <text x="${Math.min(345,Math.max(25,295+n))}" y="52" font-size="13" font-weight="bold" fill="#047857">S'</text>`}
    <!-- 均衡點移動 -->
    <circle cx="185" cy="110" r="4.5" fill="#1e293b"/>
    <text x="169" y="100" font-size="11.5" font-weight="bold" fill="#0f172a">E</text>
    <circle cx="${r.toFixed(1)}" cy="${a.toFixed(1)}" r="4.5" fill="#2563eb"/>
    <text x="${(r+(n>0?8:-22)).toFixed(1)}" y="${(a+(a<110?-8:16)).toFixed(1)}" font-size="11.5" font-weight="bold" fill="#1d4ed8">E'</text>
    <line x1="185" y1="110" x2="${r.toFixed(1)}" y2="${a.toFixed(1)}" stroke="#2563eb" stroke-width="2" marker-end="url(#arrow-sd)"/>
  </svg>`}function c(){return`<svg viewBox="0 0 440 220" width="100%" height="200" xmlns="http://www.w3.org/2000/svg" style="background:#ffffff;border-radius:12px;border:1.5px solid #cbd5e1;">
    <rect width="100%" height="100%" rx="12" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.5"/>
    <rect x="0" y="0" width="440" height="42" fill="#1e3a8a" rx="12"/>
    <rect x="0" y="24" width="440" height="18" fill="#1e3a8a"/>
    <text x="20" y="27" font-size="15" font-weight="bold" fill="#ffffff">🚆 Sunville Express Bus Timetable (Weekdays)</text>
    <!-- 表格線 -->
    <rect x="15" y="55" width="410" height="150" fill="none" stroke="#e2e8f0" stroke-width="1.5" rx="6"/>
    <!-- 欄位標題 -->
    <rect x="15" y="55" width="410" height="30" fill="#f1f5f9"/>
    <text x="25" y="75" font-size="12" font-weight="bold" fill="#334155">Bus No.</text>
    <text x="95" y="75" font-size="12" font-weight="bold" fill="#334155">Departure</text>
    <text x="195" y="75" font-size="12" font-weight="bold" fill="#334155">Destination</text>
    <text x="310" y="75" font-size="12" font-weight="bold" fill="#334155">Duration</text>
    <text x="380" y="75" font-size="12" font-weight="bold" fill="#334155">Fare</text>
    <!-- 橫線 -->
    <line x1="15" y1="85" x2="425" y2="85" stroke="#cbd5e1" stroke-width="1"/>
    <line x1="15" y1="115" x2="425" y2="115" stroke="#f1f5f9" stroke-width="1"/>
    <line x1="15" y1="145" x2="425" y2="145" stroke="#f1f5f9" stroke-width="1"/>
    <line x1="15" y1="175" x2="425" y2="175" stroke="#f1f5f9" stroke-width="1"/>
    <!-- 內容 -->
    <text x="25" y="105" font-size="12" font-weight="bold" fill="#1e40af">#101</text>
    <text x="95" y="105" font-size="12" fill="#334155">07:30 AM</text>
    <text x="195" y="105" font-size="12" fill="#334155">Green Garden</text>
    <text x="310" y="105" font-size="12" fill="#334155">35 mins</text>
    <text x="380" y="105" font-size="12" font-weight="bold" fill="#15803d">$30</text>

    <text x="25" y="135" font-size="12" font-weight="bold" fill="#1e40af">#205</text>
    <text x="95" y="135" font-size="12" fill="#334155">08:15 AM</text>
    <text x="195" y="135" font-size="12" fill="#334155">City Library</text>
    <text x="310" y="135" font-size="12" fill="#334155">20 mins</text>
    <text x="380" y="135" font-size="12" font-weight="bold" fill="#15803d">$25</text>

    <text x="25" y="165" font-size="12" font-weight="bold" fill="#1e40af">#308</text>
    <text x="95" y="165" font-size="12" fill="#334155">09:00 AM</text>
    <text x="195" y="165" font-size="12" fill="#334155">Science Museum</text>
    <text x="310" y="165" font-size="12" fill="#334155">45 mins</text>
    <text x="380" y="165" font-size="12" font-weight="bold" fill="#15803d">$40</text>

    <text x="25" y="195" font-size="12" font-weight="bold" fill="#1e40af">#402</text>
    <text x="95" y="195" font-size="12" fill="#334155">10:20 AM</text>
    <text x="195" y="195" font-size="12" fill="#334155">Central Airport</text>
    <text x="310" y="195" font-size="12" fill="#334155">60 mins</text>
    <text x="380" y="195" font-size="12" font-weight="bold" fill="#15803d">$65</text>
  </svg>`}function l(){return`<svg viewBox="0 0 440 230" width="100%" height="205" xmlns="http://www.w3.org/2000/svg" style="background:#fffbeb;border-radius:12px;border:1.5px solid #fef3c7;">
    <rect width="100%" height="100%" rx="12" fill="#fffbeb" stroke="#fde68a" stroke-width="1.5"/>
    <rect x="0" y="0" width="440" height="42" fill="#b45309" rx="12"/>
    <rect x="0" y="24" width="440" height="18" fill="#b45309"/>
    <text x="20" y="27" font-size="15" font-weight="bold" fill="#ffffff">☕ Sunshine Bistro - Special Weekend Lunch Combo</text>
    <rect x="15" y="55" width="410" height="160" fill="#ffffff" stroke="#fde68a" stroke-width="1.5" rx="8"/>
    <text x="30" y="80" font-size="13" font-weight="bold" fill="#92400e">【Main Dishes】</text>
    <text x="45" y="102" font-size="12" fill="#451a03">• Beef Burger with Fries ..................... $180</text>
    <text x="45" y="122" font-size="12" fill="#451a03">• Grilled Chicken Salad (Gluten-Free) ... $160</text>
    <text x="45" y="142" font-size="12" fill="#451a03">• Seafood Pasta with Cream Sauce ..... $210</text>
    
    <text x="250" y="80" font-size="13" font-weight="bold" fill="#92400e">【Beverages】</text>
    <text x="250" y="102" font-size="12" fill="#451a03">• Iced Latte ............ $70</text>
    <text x="250" y="122" font-size="12" fill="#451a03">• Fresh Orange Juice $60</text>
    <text x="250" y="142" font-size="12" fill="#451a03">• Green Tea ........... $50</text>
    
    <!-- 促銷說明 -->
    <rect x="25" y="160" width="390" height="42" fill="#fef2f2" stroke="#fecaca" stroke-width="1" rx="6"/>
    <text x="35" y="178" font-size="11.5" font-weight="bold" fill="#b91c1c">🎉 Special Deal: Order any Main Dish to get any Beverage for HALF PRICE!</text>
    <text x="35" y="194" font-size="11" fill="#7f1d1d">※ Free refill for Green Tea. 10% service charge is included.</text>
  </svg>`}function u(){let e=3.5,t=(t,n,r)=>{let i=n*e;return`<rect x="${t}" y="${(195-i).toFixed(1)}" width="28" height="${i.toFixed(1)}" fill="${r}" rx="3"/>`},n=(t,n,r)=>`<text x="${t}" y="${(195-n*e-5).toFixed(1)}" font-size="10" font-weight="bold" fill="${r}" text-anchor="middle">${n}%</text>`;return`<svg viewBox="0 0 460 240" width="100%" height="210" xmlns="http://www.w3.org/2000/svg" style="background:#f8fafc;border-radius:12px;border:1.5px solid #cbd5e1;">
    <rect width="100%" height="100%" rx="12" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>
    <rect x="0" y="0" width="460" height="40" fill="#0f172a" rx="12"/>
    <rect x="0" y="22" width="460" height="18" fill="#0f172a"/>
    <text x="16" y="26" font-size="12.5" font-weight="bold" fill="#f8fafc">📊 Global Renewable Energy Share (2020 vs 2026 est.)</text>
    
    <!-- 嚴格線性 Y 軸刻度 (0% ~ 40%) -->
    <line x1="55" y1="55" x2="55" y2="195" stroke="#94a3b8" stroke-width="1.5"/>
    <line x1="55" y1="195" x2="435" y2="195" stroke="#94a3b8" stroke-width="1.5"/>
    
    <text x="48" y="59" font-size="10" fill="#64748b" text-anchor="end">40%</text>
    <line x1="52" y1="55" x2="435" y2="55" stroke="#e2e8f0" stroke-dasharray="3,3"/>
    
    <text x="48" y="94" font-size="10" fill="#64748b" text-anchor="end">30%</text>
    <line x1="52" y1="90" x2="435" y2="90" stroke="#e2e8f0" stroke-dasharray="3,3"/>
    
    <text x="48" y="129" font-size="10" fill="#64748b" text-anchor="end">20%</text>
    <line x1="52" y1="125" x2="435" y2="125" stroke="#e2e8f0" stroke-dasharray="3,3"/>
    
    <text x="48" y="164" font-size="10" fill="#64748b" text-anchor="end">10%</text>
    <line x1="52" y1="160" x2="435" y2="160" stroke="#e2e8f0" stroke-dasharray="3,3"/>

    <text x="48" y="198" font-size="10" fill="#64748b" text-anchor="end">0%</text>

    <!-- 柱狀圖：Solar (2020: 18%, 2026: 38%) -->
    ${t(80,18,`#93c5fd`)}
    ${t(112,38,`#2563eb`)}
    <text x="110" y="212" font-size="11" font-weight="bold" fill="#334155" text-anchor="middle">Solar</text>
    ${n(126,38,`#1e40af`)}

    <!-- 柱狀圖：Wind (2020: 20%, 2026: 32%) -->
    ${t(175,20,`#86efac`)}
    ${t(207,32,`#16a34a`)}
    <text x="205" y="212" font-size="11" font-weight="bold" fill="#334155" text-anchor="middle">Wind</text>
    ${n(221,32,`#15803d`)}

    <!-- 柱狀圖：Hydro (2020: 16%, 2026: 19%) -->
    ${t(270,16,`#fde047`)}
    ${t(302,19,`#ca8a04`)}
    <text x="300" y="212" font-size="11" font-weight="bold" fill="#334155" text-anchor="middle">Hydro</text>
    ${n(316,19,`#854d0e`)}

    <!-- 柱狀圖：Bio (2020: 9%, 2026: 11%) -> 11% 高於 10% 線 (y=156.5 < 160) -->
    ${t(365,9,`#fca5a5`)}
    ${t(397,11,`#dc2626`)}
    <text x="395" y="212" font-size="11" font-weight="bold" fill="#334155" text-anchor="middle">Bio</text>
    ${n(411,11,`#991b1b`)}

    <!-- 圖例 -->
    <rect x="330" y="13" width="11" height="11" fill="#93c5fd" rx="2"/>
    <text x="345" y="22" font-size="9.5" fill="#f8fafc">2020</text>
    <rect x="378" y="13" width="11" height="11" fill="#2563eb" rx="2"/>
    <text x="393" y="22" font-size="9.5" fill="#f8fafc">2026 (Est.)</text>
  </svg>`}function d(){return`<svg viewBox="0 0 460 220" width="100%" height="200" xmlns="http://www.w3.org/2000/svg" style="background:#fdf4ff;border-radius:12px;border:1.5px solid #f0abfc;">
    <rect width="100%" height="100%" rx="12" fill="#fdf4ff" stroke="#f0abfc" stroke-width="1.5"/>
    <rect x="0" y="0" width="460" height="38" fill="#701a75" rx="12"/>
    <rect x="0" y="22" width="460" height="16" fill="#701a75"/>
    <text x="20" y="25" font-size="14" font-weight="bold" fill="#fae8ff">📈 Trend of AI vs Human Diagnostic Accuracy Rate (2018-2026)</text>
    
    <!-- 坐標軸 -->
    <line x1="50" y1="50" x2="50" y2="180" stroke="#a21caf" stroke-width="1.5"/>
    <line x1="50" y1="180" x2="430" y2="180" stroke="#a21caf" stroke-width="1.5"/>
    
    <!-- 刻度 -->
    <text x="18" y="60" font-size="10" fill="#86198f">99%</text>
    <text x="18" y="115" font-size="10" fill="#86198f">85%</text>
    <text x="18" y="170" font-size="10" fill="#86198f">70%</text>
    
    <!-- 折線: Human (穩定在 86% ~ 88%) -->
    <polyline points="70,112 150,110 230,109 310,108 390,107" fill="none" stroke="#64748b" stroke-width="2.5" stroke-dasharray="4,4"/>
    <circle cx="390" cy="107" r="4" fill="#64748b"/>
    <text x="398" y="111" font-size="9.5" font-weight="bold" fill="#475569">Human (88%)</text>
    
    <!-- 折線: AI (從 72% 飆升至 97%) -->
    <polyline points="70,165 150,140 230,105 310,75 390,56" fill="none" stroke="#d946ef" stroke-width="3"/>
    <circle cx="390" cy="56" r="4" fill="#a21caf"/>
    <text x="398" y="59" font-size="9.5" font-weight="bold" fill="#a21caf">AI (97%)</text>
    
    <!-- X軸年份 -->
    <text x="70" y="196" font-size="10" fill="#701a75" text-anchor="middle">2018</text>
    <text x="150" y="196" font-size="10" fill="#701a75" text-anchor="middle">2020</text>
    <text x="230" y="196" font-size="10" fill="#701a75" text-anchor="middle">2022</text>
    <text x="310" y="196" font-size="10" fill="#701a75" text-anchor="middle">2024</text>
    <text x="390" y="196" font-size="10" fill="#701a75" text-anchor="middle">2026</text>
  </svg>`}export{c as a,e as c,t as d,r as f,l as i,a as l,o as n,u as o,i as r,d as s,n as t,s as u};