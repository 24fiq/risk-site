import Section from "@/components/Section";

export default function ServicesPage() {
  const items = [
    { title: "Process Hazard Analysis (PHA)", bullets: ["HAZID, HAZOP","LOPA & SIL verification","Action tracking & close-out"] },
    { title: "Fire & Explosion Risk", bullets: ["QRA & consequence modeling","Firewater demand & hydrant layout","NFPA/API/IEC compliance"] },
    { title: "Reliability & Integrity", bullets: ["RCM/FMEA","RBI strategy","Spares & CMMS readiness"] },
  ];
  return (
    <Section className="py-12">
      <h1 className="text-3xl font-semibold mb-6">Services</h1>
      <div className="grid gap-4 md:grid-cols-2">
        {items.map(s=>(
          <div key={s.title} className="rounded-2xl bg-white ring-1 ring-black/5 p-6">
            <h2 className="text-lg font-semibold">{s.title}</h2>
            <ul className="mt-3 list-disc pl-5 text-sm text-slate-700 space-y-1">
              {s.bullets.map(b=><li key={b}>{b}</li>)}
            </ul>
          </div>
        ))}
      </div>
    </Section>
  );
}
