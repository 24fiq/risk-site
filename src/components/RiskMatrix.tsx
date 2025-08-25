"use client";
import { useState } from "react";

export default function RiskMatrix() {
  const severities = ["Negligible","Minor","Moderate","Major","Catastrophic"];
  const likelihoods = ["Rare","Unlikely","Possible","Likely","Almost certain"];
  const [sev, setSev] = useState(3);
  const [lik, setLik] = useState(3);
  const score = sev * lik;
  const color = score >= 15 ? "bg-red-500" : score >= 8 ? "bg-amber-500" : "bg-emerald-500";
  const label = score >= 15 ? "High" : score >= 8 ? "Medium" : "Low";

  const Btn = ({active, onClick, children}:{active:boolean; onClick:()=>void; children:React.ReactNode}) => (
    <button onClick={onClick} className={`rounded-xl px-3 py-2 ring-1 ring-black/5 ${active?'bg-black text-white':'bg-white hover:bg-slate-50'}`}>
      {children}
    </button>
  );

  return (
    <div className="rounded-2xl bg-white ring-1 ring-black/5 p-6">
      <div className="grid gap-6 md:grid-cols-3">
        <div>
          <h4 className="mb-2 text-sm font-semibold text-slate-700">Severity</h4>
          <div className="grid grid-cols-2 gap-2 md:grid-cols-1">
            {severities.map((s,i)=>(
              <Btn key={s} active={sev===i+1} onClick={()=>setSev(i+1)}>{i+1}. {s}</Btn>
            ))}
          </div>
        </div>
        <div>
          <h4 className="mb-2 text-sm font-semibold text-slate-700">Likelihood</h4>
          <div className="grid grid-cols-2 gap-2 md:grid-cols-1">
            {likelihoods.map((l,i)=>(
              <Btn key={l} active={lik===i+1} onClick={()=>setLik(i+1)}>{i+1}. {l}</Btn>
            ))}
          </div>
        </div>
        <div className="flex flex-col items-center justify-center rounded-2xl bg-slate-50 p-6">
          <span className="text-sm text-slate-600">Risk score</span>
          <div className={`mt-2 rounded-xl px-4 py-3 text-2xl font-bold text-white ${color}`}>{score} ({label})</div>
          <p className="mt-3 text-center text-xs text-slate-600">5×5 matrix (score = severity × likelihood).</p>
        </div>
      </div>
    </div>
  );
}
