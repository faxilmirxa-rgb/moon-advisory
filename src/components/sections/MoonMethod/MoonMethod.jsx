import { useEffect, useRef, useCallback } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Container } from "../../primitives/Container";

gsap.registerPlugin(ScrollTrigger);

const GOLD = "#D4A843";
const GOLD_RGB = "212,168,67";

const PHASES = [
  {
    n: "01", key: "Scan", title: "Project Scan",
    desc: "We study the plans and find what's leaking value.",
    items: ["Unit mix vs demand", "Layouts, views & sellability"],
    side: "left",
  },
  {
    n: "02", key: "Fit", title: "Market Fit",
    desc: "We map the project against real buyer demand.",
    items: ["Winning price ranges", "Competitor strengths & gaps"],
    side: "right",
  },
  {
    n: "03", key: "Fix", title: "Product Fix",
    desc: "We reshape the product to command a premium.",
    items: ["Elevation Design", "Design linked to buyer preference"],
    side: "left",
  },
  {
    n: "04", key: "GTM", title: "Go-To-Market",
    desc: "We launch it as a distinct, desirable event.",
    items: ["Clear positioning", "Experience inputs"],
    side: "right",
  },
];

/* ═══════════ DEEP CONCEPTUAL BACKGROUND ═══════════ */
function ConceptualBackground() {
  return (
    <svg className="absolute inset-0 w-full h-full pointer-events-none"
      viewBox="0 0 1440 1600" preserveAspectRatio="xMidYMid slice"
      fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <defs>
        <radialGradient id="mbGold" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor={GOLD} stopOpacity="0.1" />
          <stop offset="100%" stopColor={GOLD} stopOpacity="0" />
        </radialGradient>
        <radialGradient id="mbCyan" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="var(--color-signal,#22d3ee)" stopOpacity="0.07" />
          <stop offset="100%" stopColor="var(--color-signal,#22d3ee)" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* ── Ambient light ── */}
      <circle cx="300" cy="250" r="300" fill="url(#mbCyan)">
        <animate attributeName="r" values="300;330;300" dur="10s" repeatCount="indefinite"/>
      </circle>
      <circle cx="1150" cy="550" r="280" fill="url(#mbGold)">
        <animate attributeName="r" values="280;310;280" dur="12s" repeatCount="indefinite"/>
      </circle>
      <circle cx="350" cy="950" r="250" fill="url(#mbGold)" opacity="0.6">
        <animate attributeName="r" values="250;275;250" dur="9s" repeatCount="indefinite"/>
      </circle>
      <circle cx="1100" cy="1200" r="220" fill="url(#mbCyan)" opacity="0.5">
        <animate attributeName="r" values="220;245;220" dur="11s" repeatCount="indefinite"/>
      </circle>

      {/* ═══ PHASE 1 — SCAN: magnifying glass, floor plan, data grid ═══ */}
      <g opacity="0.09" stroke="white" strokeWidth="0.6">
        {/* Floor plan sketch (top-left) */}
        <rect x="80" y="120" width="180" height="120" rx="2" strokeDasharray="5 4"/>
        <line x1="80" y1="180" x2="260" y2="180" strokeDasharray="3 4"/>
        <line x1="160" y1="120" x2="160" y2="240" strokeDasharray="3 4"/>
        <rect x="90" y="130" width="60" height="40" rx="1" opacity="0.4" strokeDasharray="2 3"/>
        <rect x="170" y="130" width="80" height="40" rx="1" opacity="0.4" strokeDasharray="2 3"/>
        <rect x="90" y="190" width="60" height="40" rx="1" opacity="0.3" strokeDasharray="2 3"/>
        <rect x="170" y="190" width="80" height="40" rx="1" opacity="0.3" strokeDasharray="2 3"/>
        {/* Dimension arrows */}
        <line x1="80" y1="260" x2="260" y2="260" strokeDasharray="1 6" opacity="0.3"/>
        <line x1="80" y1="255" x2="80" y2="265" opacity="0.3"/>
        <line x1="260" y1="255" x2="260" y2="265" opacity="0.3"/>
        {/* Magnifying glass */}
        <circle cx="320" cy="180" r="35" strokeDasharray="4 3" opacity="0.5"/>
        <circle cx="320" cy="180" r="20" strokeDasharray="2 3" opacity="0.3"/>
        <line x1="344" y1="204" x2="370" y2="230" strokeWidth="1.2" opacity="0.4"/>
        {/* Scan lines inside lens */}
        <line x1="305" y1="170" x2="335" y2="170" opacity="0.2" strokeDasharray="2 2"/>
        <line x1="305" y1="180" x2="335" y2="180" opacity="0.2" strokeDasharray="2 2"/>
        <line x1="305" y1="190" x2="335" y2="190" opacity="0.2" strokeDasharray="2 2"/>
      </g>

      {/* ═══ PHASE 2 — FIT: graph/chart, buyer silhouettes, price dial ═══ */}
      <g opacity="0.09" stroke="white" strokeWidth="0.6">
        {/* Bar chart (right side) */}
        <line x1="1100" y1="520" x2="1100" y2="400" strokeDasharray="1 4" opacity="0.3"/>
        <line x1="1100" y1="520" x2="1300" y2="520" strokeDasharray="1 4" opacity="0.3"/>
        <rect x="1120" y="460" width="25" height="60" rx="2" opacity="0.35" fill="white" stroke="none"/>
        <rect x="1155" y="430" width="25" height="90" rx="2" opacity="0.25" fill="white" stroke="none"/>
        <rect x="1190" y="445" width="25" height="75" rx="2" opacity="0.3" fill="white" stroke="none"/>
        <rect x="1225" y="415" width="25" height="105" rx="2" opacity="0.2" fill={GOLD} stroke="none"/>
        <rect x="1260" y="450" width="25" height="70" rx="2" opacity="0.25" fill="white" stroke="none"/>
        {/* Trend line */}
        <path d="M1132 458 L1167 428 L1202 442 L1237 410 L1272 448" stroke={GOLD} strokeWidth="0.8" opacity="0.25" strokeDasharray="3 3"/>
        {/* Target circle */}
        <circle cx="1050" cy="460" r="30" strokeDasharray="4 3" opacity="0.3"/>
        <circle cx="1050" cy="460" r="15" strokeDasharray="2 3" opacity="0.2"/>
        <circle cx="1050" cy="460" r="4" fill={GOLD} opacity="0.2" stroke="none"/>
      </g>

      {/* ═══ PHASE 3 — FIX: building elevation, wrench, blueprint ═══ */}
      <g opacity="0.09" stroke="white" strokeWidth="0.6">
        {/* Building elevation (left) */}
        <path d="M100 880 L100 780 L150 750 L200 780 L200 880" strokeDasharray="4 3"/>
        <rect x="120" y="800" width="25" height="30" rx="1" strokeDasharray="2 3" opacity="0.4"/>
        <rect x="160" y="800" width="25" height="30" rx="1" strokeDasharray="2 3" opacity="0.4"/>
        <rect x="120" y="845" width="25" height="35" rx="1" strokeDasharray="2 3" opacity="0.3"/>
        <rect x="160" y="845" width="25" height="35" rx="1" strokeDasharray="2 3" opacity="0.3"/>
        {/* Chimney / roof detail */}
        <line x1="130" y1="780" x2="130" y2="760" opacity="0.3"/>
        <rect x="125" y="755" width="10" height="8" rx="1" opacity="0.2"/>
        {/* Second taller building */}
        <path d="M230 880 L230 740 L280 740 L280 880" strokeDasharray="4 3" opacity="0.6"/>
        <rect x="240" y="760" width="15" height="20" rx="1" strokeDasharray="2 3" opacity="0.3"/>
        <rect x="260" y="760" width="15" height="20" rx="1" strokeDasharray="2 3" opacity="0.3"/>
        <rect x="240" y="795" width="15" height="20" rx="1" strokeDasharray="2 3" opacity="0.25"/>
        <rect x="260" y="795" width="15" height="20" rx="1" strokeDasharray="2 3" opacity="0.25"/>
        <rect x="240" y="830" width="15" height="20" rx="1" strokeDasharray="2 3" opacity="0.2"/>
        <rect x="260" y="830" width="15" height="20" rx="1" strokeDasharray="2 3" opacity="0.2"/>
        <rect x="245" y="860" width="25" height="20" rx="1" strokeDasharray="2 3" opacity="0.3"/>
        {/* Ground line */}
        <line x1="80" y1="880" x2="300" y2="880" strokeDasharray="1 6" opacity="0.25"/>
        {/* Arrow up (elevation) */}
        <path d="M320 870 L320 760" strokeDasharray="3 4" opacity="0.3"/>
        <path d="M315 770 L320 755 L325 770" fill="none" opacity="0.3"/>
      </g>

      {/* ═══ PHASE 4 — GTM: rocket, trajectory, launch pad ═══ */}
      <g opacity="0.09" stroke="white" strokeWidth="0.6">
        {/* Rocket */}
        <path d="M1200 1100 L1215 1060 L1220 1040 L1225 1060 L1240 1100" strokeDasharray="0" opacity="0.5"/>
        <line x1="1210" y1="1100" x2="1200" y2="1120" opacity="0.3" strokeDasharray="2 3"/>
        <line x1="1230" y1="1100" x2="1240" y2="1120" opacity="0.3" strokeDasharray="2 3"/>
        <circle cx="1220" cy="1070" r="5" strokeDasharray="2 2" opacity="0.4"/>
        {/* Exhaust */}
        <g stroke={GOLD} opacity="0.2">
          <path d="M1220 1105 L1220 1180" strokeDasharray="3 8">
            <animate attributeName="stroke-dashoffset" values="0;-22" dur="1.5s" repeatCount="indefinite"/>
          </path>
          <path d="M1215 1110 L1210 1170" strokeDasharray="2 10">
            <animate attributeName="stroke-dashoffset" values="0;-24" dur="1.8s" repeatCount="indefinite"/>
          </path>
          <path d="M1225 1110 L1230 1170" strokeDasharray="2 10">
            <animate attributeName="stroke-dashoffset" values="0;-24" dur="2s" repeatCount="indefinite"/>
          </path>
        </g>
        {/* Launch pad */}
        <line x1="1180" y1="1105" x2="1260" y2="1105" opacity="0.3" strokeDasharray="4 3"/>
        <line x1="1190" y1="1105" x2="1190" y2="1125" opacity="0.2"/>
        <line x1="1250" y1="1105" x2="1250" y2="1125" opacity="0.2"/>
        {/* Trajectory curve */}
        <path d="M1220 1040 Q1280 920 1350 850" strokeDasharray="4 6" opacity="0.2" stroke={GOLD}/>
        {/* Stars */}
        <g fill="white" stroke="none" opacity="0.15">
          <circle cx="1280" cy="1000" r="1.5"/>
          <circle cx="1310" cy="1040" r="1"/>
          <circle cx="1260" cy="970" r="1"/>
          <circle cx="1340" cy="980" r="1.5"/>
          <circle cx="1160" cy="1020" r="1"/>
        </g>
      </g>

      {/* ── Central road/path sketch ── */}
      <g opacity="0.06" stroke="white" strokeWidth="0.5">
        <path d="M720 0 L720 1600" strokeDasharray="12 8"/>
        <path d="M710 0 L710 1600" strokeDasharray="1 20" opacity="0.3"/>
        <path d="M730 0 L730 1600" strokeDasharray="1 20" opacity="0.3"/>
      </g>

      {/* ── Connecting flow lines between phases ── */}
      <g opacity="0.06" stroke={GOLD} strokeWidth="0.7">
        <path d="M720 320 C800 380 640 440 720 500" strokeDasharray="4 8">
          <animate attributeName="stroke-dashoffset" values="0;-24" dur="5s" repeatCount="indefinite"/>
        </path>
        <path d="M720 620 C640 680 800 740 720 800" strokeDasharray="4 8">
          <animate attributeName="stroke-dashoffset" values="0;-24" dur="5.5s" repeatCount="indefinite"/>
        </path>
        <path d="M720 920 C800 980 640 1040 720 1100" strokeDasharray="4 8">
          <animate attributeName="stroke-dashoffset" values="0;-24" dur="5s" repeatCount="indefinite"/>
        </path>
      </g>

      {/* ── Corner brackets ── */}
      <g opacity="0.035" stroke="white" strokeWidth="0.5">
        <path d="M30 30 L30 90"/><path d="M30 30 L90 30"/>
        <path d="M1410 30 L1410 90"/><path d="M1410 30 L1350 30"/>
        <path d="M30 1570 L30 1510"/><path d="M30 1570 L90 1570"/>
        <path d="M1410 1570 L1410 1510"/><path d="M1410 1570 L1350 1570"/>
      </g>

      {/* ── Floating particles ── */}
      <g>
        {[
          {cx:100,cy:500,dur:"14s",r:1.5,color:"white",op:0.14},
          {cx:350,cy:700,dur:"16s",r:1.2,color:GOLD,op:0.18},
          {cx:500,cy:1200,dur:"12s",r:1.8,color:"white",op:0.1},
          {cx:950,cy:400,dur:"18s",r:1.5,color:GOLD,op:0.2},
          {cx:1300,cy:800,dur:"13s",r:2,color:GOLD,op:0.16},
          {cx:600,cy:300,dur:"15s",r:1.2,color:"white",op:0.12},
          {cx:800,cy:1100,dur:"11s",r:1.5,color:GOLD,op:0.14},
          {cx:200,cy:1300,dur:"17s",r:1,color:"white",op:0.1},
          {cx:1100,cy:1400,dur:"14s",r:1.8,color:GOLD,op:0.18},
          {cx:400,cy:200,dur:"19s",r:1,color:"white",op:0.08},
        ].map((p,i)=>(
          <circle key={i} cx={p.cx} cy={p.cy} r={p.r} fill={p.color} opacity={p.op}>
            <animate attributeName="cy" values={`${p.cy};${p.cy-600}`} dur={p.dur} repeatCount="indefinite"/>
            <animate attributeName="opacity" values={`0;${p.op};0`} dur={p.dur} repeatCount="indefinite"/>
          </circle>
        ))}
      </g>

      {/* Scanlines */}
      <rect x="0" y="0" width="1440" height="1.5" fill="white" opacity="0.02">
        <animate attributeName="y" values="-2;1600" dur="10s" repeatCount="indefinite"/>
      </rect>
      <rect x="0" y="0" width="1440" height="1" fill={GOLD} opacity="0.012">
        <animate attributeName="y" values="1600;-2" dur="14s" repeatCount="indefinite"/>
      </rect>
    </svg>
  );
}

/* ═══════════ BORDER SHINE ═══════════ */
function BorderShineCard({children,className="",style={}}) {
  const outerRef=useRef(null);
  const glowRef=useRef(null);
  const innerRef=useRef(null);

  const handleMove=useCallback((e)=>{
    if(!outerRef.current) return;
    const rect=outerRef.current.getBoundingClientRect();
    const x=e.clientX-rect.left, y=e.clientY-rect.top;
    if(glowRef.current){
      glowRef.current.style.opacity="1";
      glowRef.current.style.background=`radial-gradient(500px circle at ${x}px ${y}px,rgba(255,255,255,0.5) 0%,rgba(255,255,255,0.12) 25%,transparent 55%)`;
    }
    if(innerRef.current){
      innerRef.current.style.opacity="1";
      innerRef.current.style.background=`radial-gradient(300px circle at ${x}px ${y}px,rgba(255,255,255,0.025) 0%,transparent 60%)`;
    }
  },[]);

  const handleLeave=useCallback(()=>{
    if(glowRef.current) glowRef.current.style.opacity="0";
    if(innerRef.current) innerRef.current.style.opacity="0";
  },[]);

  return (
    <div ref={outerRef} className={className} style={{...style,position:"relative"}}
      onMouseMove={handleMove} onMouseLeave={handleLeave}>
      <div ref={glowRef} className="pointer-events-none absolute -inset-[1px] z-30"
        style={{borderRadius:"inherit",opacity:0,transition:"opacity 0.3s",
          mask:"linear-gradient(#000 0 0) content-box,linear-gradient(#000 0 0)",
          WebkitMask:"linear-gradient(#000 0 0) content-box,linear-gradient(#000 0 0)",
          maskComposite:"exclude",WebkitMaskComposite:"xor",padding:"1.5px"}}/>
      <div ref={innerRef} className="pointer-events-none absolute inset-0 z-20"
        style={{borderRadius:"inherit",opacity:0,transition:"opacity 0.4s"}}/>
      {children}
    </div>
  );
}

/* ═══════════ ROADMAP NODE (center dot) ═══════════ */
function RoadNode({phase,visible}) {
  return (
    <div className="absolute left-1/2 -translate-x-1/2 z-20 hidden lg:flex items-center justify-center"
      style={{top:"2rem"}}>
      <span className="relative grid h-14 w-14 place-items-center rounded-full font-heading text-base font-bold transition-all duration-300 cursor-default"
        style={{
          border:`1.5px solid rgba(${GOLD_RGB},${visible?0.6:0.15})`,
          background:"rgba(0,0,0,0.8)",
          backdropFilter:"blur(12px)",
          color:visible?GOLD:"rgba(255,255,255,0.5)",
          boxShadow:visible?`0 0 24px -4px rgba(${GOLD_RGB},0.35), inset 0 0 12px -6px rgba(${GOLD_RGB},0.2)`:"none",
          transition:"all 0.6s ease",
        }}
        onMouseEnter={(e)=>{
          e.currentTarget.style.borderColor=GOLD;
          e.currentTarget.style.color=GOLD;
          e.currentTarget.style.boxShadow=`0 0 30px -2px rgba(${GOLD_RGB},0.5), inset 0 0 16px -4px rgba(${GOLD_RGB},0.3)`;
          e.currentTarget.style.transform="scale(1.1)";
        }}
        onMouseLeave={(e)=>{
          e.currentTarget.style.borderColor=`rgba(${GOLD_RGB},${visible?0.6:0.15})`;
          e.currentTarget.style.color=visible?GOLD:"rgba(255,255,255,0.5)";
          e.currentTarget.style.boxShadow=visible?`0 0 24px -4px rgba(${GOLD_RGB},0.35), inset 0 0 12px -6px rgba(${GOLD_RGB},0.2)`:"none";
          e.currentTarget.style.transform="scale(1)";
        }}
      >
        {phase.n}
        {/* Outer ring pulse */}
        {visible && (
          <span className="absolute inset-0 rounded-full pointer-events-none"
            style={{
              border:`1px solid ${GOLD}`,
              animation:"ringPulse 2.5s ease-out infinite",
            }}/>
        )}
      </span>
    </div>
  );
}

/* ═══════════ MOBILE NODE ═══════════ */
function MobileNode({phase}) {
  return (
    <div className="flex lg:hidden items-center gap-4 mb-4">
      <span className="grid h-12 w-12 place-items-center rounded-full font-heading text-sm font-bold shrink-0"
        style={{
          border:`1.5px solid rgba(${GOLD_RGB},0.4)`,
          background:"rgba(0,0,0,0.7)",
          color:GOLD,
          boxShadow:`0 0 16px -4px rgba(${GOLD_RGB},0.3)`,
        }}>
        {phase.n}
      </span>
      <div className="h-px flex-1" style={{background:`linear-gradient(90deg,rgba(${GOLD_RGB},0.3),transparent)`}}/>
    </div>
  );
}

/* ═══════════ PHASE CARD ═══════════ */
function PhaseCard({phase}) {
  const card3d=[
    "0 1px 0 0 rgba(255,255,255,0.04)",
    "0 -1px 0 0 rgba(0,0,0,0.5)",
    "inset 0 1px 0 0 rgba(255,255,255,0.05)",
    "inset 0 -1px 0 0 rgba(0,0,0,0.3)",
    "0 10px 40px -12px rgba(0,0,0,0.55)",
    "0 25px 70px -25px rgba(0,0,0,0.35)",
  ].join(", ");

  return (
    <BorderShineCard className="rounded-3xl overflow-hidden"
      style={{
        background:"linear-gradient(170deg,rgba(255,255,255,0.05) 0%,rgba(255,255,255,0.015) 100%)",
        borderTop:"1px solid rgba(255,255,255,0.1)",
        borderLeft:"1px solid rgba(255,255,255,0.06)",
        borderRight:"1px solid rgba(255,255,255,0.03)",
        borderBottom:"1px solid rgba(0,0,0,0.3)",
        backdropFilter:"blur(16px)",
        boxShadow:card3d,
      }}>
      <div className="relative p-6 md:p-8">
        {/* Gold accent top line */}
        <div className="absolute top-0 left-6 right-6 h-[1.5px]"
          style={{background:`linear-gradient(90deg,transparent,rgba(${GOLD_RGB},0.3) 40%,rgba(${GOLD_RGB},0.3) 60%,transparent)`,borderRadius:"1px"}}/>

        <div className="flex items-center justify-between gap-4">
          <h3 className="font-heading text-2xl md:text-3xl font-bold">{phase.title}</h3>
          <span className="font-body text-[10px] uppercase tracking-widest px-3 py-1 rounded-full shrink-0"
            style={{background:`rgba(${GOLD_RGB},0.12)`,color:GOLD,border:`1px solid rgba(${GOLD_RGB},0.2)`}}>
            {phase.key}
          </span>
        </div>
        <p className="font-body text-base text-lunar mt-3">{phase.desc}</p>

        <div className="mt-5 grid gap-3" style={{gridTemplateColumns:phase.items.length>1?"repeat(auto-fit,minmax(min(100%,200px),1fr))":"1fr"}}>
          {phase.items.map((it)=>(
            <div key={it} className="flex items-center gap-3 rounded-xl px-4 py-3 cursor-default"
              style={{
                border:"1px solid rgba(255,255,255,0.05)",
                background:"rgba(0,0,0,0.2)",
                transition:"all 0.15s ease-out",
              }}
              onMouseEnter={(e)=>{
                const el=e.currentTarget;
                el.style.transform="scale(1.02) translateX(3px)";
                el.style.borderColor=`rgba(${GOLD_RGB},0.2)`;
                el.style.background="rgba(255,255,255,0.04)";
                el.style.boxShadow=`0 2px 12px -4px rgba(${GOLD_RGB},0.12)`;
              }}
              onMouseLeave={(e)=>{
                const el=e.currentTarget;
                el.style.transform="scale(1) translateX(0)";
                el.style.borderColor="rgba(255,255,255,0.05)";
                el.style.background="rgba(0,0,0,0.2)";
                el.style.boxShadow="none";
              }}>
              <span className="h-1.5 w-1.5 rounded-full shrink-0"
                style={{background:GOLD,boxShadow:`0 0 6px 1px rgba(${GOLD_RGB},0.4)`}}/>
              <span className="font-body text-sm text-full-moon/90">{it}</span>
            </div>
          ))}
        </div>
      </div>
    </BorderShineCard>
  );
}

/* ═══════════ CONNECTOR ARM (desktop) ═══════════ */
function ConnectorArm({side}) {
  const isLeft = side === "left";
  return (
    <div className="absolute top-[2.2rem] hidden lg:block z-10"
      style={{
        [isLeft ? "right" : "left"]: 0,
        width: "calc(50% - 2rem)",
        height: "1.5px",
        background: `linear-gradient(${isLeft ? "270deg" : "90deg"}, rgba(${GOLD_RGB},0.3), transparent)`,
      }}
    />
  );
}

/* ═══════════ KEYFRAMES ═══════════ */
function InjectKeyframes() {
  useEffect(()=>{
    const id="moon-method-kf";
    if(document.getElementById(id)) return;
    const s=document.createElement("style");
    s.id=id;
    s.textContent=`
      @keyframes lineGlow{
        0%,100%{box-shadow:0 0 8px 0 rgba(${GOLD_RGB},0.5);}
        50%{box-shadow:0 0 20px 3px rgba(${GOLD_RGB},0.8);}
      }
      @keyframes ringPulse{
        0%{transform:scale(1);opacity:0.5;}
        100%{transform:scale(1.8);opacity:0;}
      }
      @keyframes roadDash{
        0%{stroke-dashoffset:0;}
        100%{stroke-dashoffset:-30;}
      }
    `;
    document.head.appendChild(s);
    return ()=>{document.getElementById(id)?.remove();};
  },[]);
  return null;
}

/* ═══════════════════════ MAIN ═══════════════════════ */
export function MoonMethod() {
  const root = useRef(null);
  const roadRef = useRef(null);
  const progressRef = useRef(null);

  useEffect(()=>{
    const ctx = gsap.context(()=>{
      /* Heading */
      const ht = gsap.timeline({scrollTrigger:{trigger:root.current,start:"top 78%",once:true}});
      ht.fromTo("[data-eyebrow]",{y:30,opacity:0},{y:0,opacity:1,duration:0.8,ease:"power3.out"},0);
      ht.fromTo("[data-heading]",{y:70,opacity:0,filter:"blur(14px)"},{y:0,opacity:1,filter:"blur(0px)",duration:1.2,ease:"power3.out"},0.1);
      ht.fromTo("[data-body]",{y:35,opacity:0},{y:0,opacity:1,duration:0.9,ease:"power3.out"},0.35);

      /* Road appears */
      ht.fromTo("[data-road]",{opacity:0},{opacity:1,duration:1,ease:"power2.out"},0.5);

      /* Progress line scroll-driven */
      if(progressRef.current && roadRef.current) {
        gsap.fromTo(progressRef.current,{scaleY:0},{
          scaleY:1,ease:"none",
          scrollTrigger:{trigger:roadRef.current,start:"top 65%",end:"bottom 50%",scrub:true},
        });
      }

      /* Phase cards: alternating slide from left/right */
      gsap.utils.toArray("[data-phase-row]").forEach((el,i)=>{
        const isLeft = el.getAttribute("data-side")==="left";
        gsap.fromTo(el,
          {x:isLeft?-80:80,opacity:0,scale:0.95,filter:"blur(8px)"},
          {x:0,opacity:1,scale:1,filter:"blur(0px)",duration:1.1,ease:"power3.out",
            scrollTrigger:{trigger:el,start:"top 85%",once:true}},
        );
      });

      /* BG parallax */
      gsap.matchMedia().add("(min-width:768px)",()=>{
        gsap.to("[data-method-bg]",{y:-100,ease:"none",
          scrollTrigger:{trigger:root.current,start:"top bottom",end:"bottom top",scrub:1.5}});
      });
    },root);
    return ()=>ctx.revert();
  },[]);

  return (
    <section id="method" ref={root}
      className="relative bg-new-moon text-full-moon py-24 md:py-40 overflow-hidden"
      style={{perspective:"1200px"}}>

      <InjectKeyframes/>

      <div data-method-bg className="absolute inset-0"><ConceptualBackground/></div>

      {/* Vignette */}
      <div className="pointer-events-none absolute inset-0"
        style={{background:"radial-gradient(ellipse 85% 55% at 50% 30%,transparent 25%,rgba(0,0,0,0.5) 100%)"}}/>
      <div className="pointer-events-none absolute inset-x-0 top-0 h-40"
        style={{background:"linear-gradient(to bottom,var(--color-new-moon,#0a0a0a),transparent)"}}/>
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-40"
        style={{background:"linear-gradient(to top,var(--color-new-moon,#0a0a0a),transparent)"}}/>

      <Container className="relative z-10">
        {/* ═══ Heading ═══ */}
        <div className="max-w-3xl">
          <p data-eyebrow className="font-body text-xs uppercase tracking-[0.3em] text-signal">
            The Moon Method
          </p>
          <h2 data-heading className="font-heading text-4xl md:text-6xl font-bold tracking-tight mt-6 leading-[1.0]">
            A method, not<br/>a meeting.
          </h2>
          <p data-body className="font-body text-lg text-lunar mt-8 leading-relaxed">
            Four phases that turn a set of plans into an engineered, differentiated launch —
            with a measurable financial outcome at every step.
          </p>
        </div>

        {/* ═══ Roadmap ═══ */}
        <div ref={roadRef} data-road className="mt-20 md:mt-28 relative">
          {/* ── Central road (desktop only) ── */}
          <div className="absolute left-1/2 -translate-x-1/2 top-0 bottom-0 w-[2px] hidden lg:block">
            {/* Track */}
            <div className="absolute inset-0" style={{
              background:"rgba(255,255,255,0.06)",
              borderRadius:"1px",
            }}/>
            {/* Animated dashes */}
            <svg className="absolute inset-0 w-full h-full overflow-visible" preserveAspectRatio="none">
              <line x1="1" y1="0" x2="1" y2="100%"
                stroke={`rgba(${GOLD_RGB},0.12)`} strokeWidth="2" strokeDasharray="8 14"
                style={{animation:"roadDash 3s linear infinite"}}/>
            </svg>
            {/* Progress glow */}
            <div ref={progressRef} className="absolute inset-0 origin-top"
              style={{
                width:"2px",
                background:`linear-gradient(180deg,var(--color-signal,#22d3ee),${GOLD})`,
                borderRadius:"1px",
                animation:"lineGlow 3s ease-in-out infinite",
              }}/>
          </div>

          {/* ── Phase rows ── */}
          <div className="flex flex-col gap-12 md:gap-16 lg:gap-20">
            {PHASES.map((phase,i)=>{
              const isLeft = phase.side === "left";
              return (
                <div
                  key={phase.n}
                  data-phase-row
                  data-side={phase.side}
                  className="relative"
                >
                  {/* Center node (desktop) */}
                  <RoadNode phase={phase} visible={true}/>

                  {/* Connector arm */}
                  <ConnectorArm side={phase.side}/>

                  {/* Card container: alternates sides */}
                  <div className={`
                    lg:w-[calc(50%-3rem)]
                    ${isLeft ? "lg:mr-auto lg:pr-0" : "lg:ml-auto lg:pl-0"}
                  `}>
                    {/* Mobile node */}
                    <MobileNode phase={phase}/>

                    {/* The card */}
                    <PhaseCard phase={phase}/>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Road end cap */}
          <div className="absolute left-1/2 -translate-x-1/2 bottom-0 hidden lg:block z-20">
            <div className="w-3 h-3 rounded-full" style={{
              background:GOLD,
              boxShadow:`0 0 16px 4px rgba(${GOLD_RGB},0.4)`,
            }}/>
          </div>
        </div>
      </Container>
    </section>
  );
}