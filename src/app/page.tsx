import Image from "next/image";
import Section from "@/components/Section";
import RiskMatrix from "@/components/RiskMatrix";
import { Calculator, FileText, Mail } from "lucide-react";

export default function Home() {
  return (
    <>
      {/* Hero */}
      <div className="relative">
        <Image
          src="/images/g.jpeg" alt="Industrial plant"
          width={2400} height={1200} priority
          className="h-[60vh] w-full object-cover"
        />
        <div className="absolute inset-0 bg-black/50" />
        <div className="absolute inset-0 flex items-center">
          <div className="mx-auto max-w-7xl px-6 text-white">
            <div className="max-w-2xl">
              <div className="mb-3 inline-flex rounded-full bg-white/10 px-3 py-1 text-xs">Risk Engineering • Compliance • Reliability</div>
              <h1 className="text-4xl font-semibold sm:text-5xl">Reduce risk. Boost resilience.</h1>
              <p className="mt-4 text-lg text-white/80">We help high-hazard industries identify, quantify, and control operational risks with pragmatic engineering and world-class standards.</p>
              <div className="mt-8 flex flex-wrap gap-3">
                <a href="#calculator" className="rounded-2xl bg-white px-4 py-2 text-black inline-flex items-center gap-2"><Calculator size={18}/> Try Risk Calculator</a>
                <a className="rounded-2xl bg-white/10 ring-1 ring-white/30 px-4 py-2 inline-flex items-center gap-2" href="#"><FileText size={18}/> Capability statement</a>
                <a className="rounded-2xl bg-white/10 ring-1 ring-white/30 px-4 py-2 inline-flex items-center gap-2" href="#contact"><Mail size={18}/> Request proposal</a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Services */}
      <Section className="py-12">
        <div className="mb-6 flex items-end justify-between">
          <h2 className="text-2xl font-semibold">Services</h2>
          <a className="text-sm text-slate-600 hover:text-slate-900" href="/services">View all services →</a>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {[
            { title: "Process Hazard Analysis (PHA)", desc: "HAZID, HAZOP, LOPA and SIL verification led by TÜV certified engineers.", img: "/images/f.jpeg", color: "bg-blue-50" },
            { title: "Fire & Explosion Risk", desc: "QRA, fire protection engineering, codes & standards compliance.", img: "/images/e.jpeg", color: "bg-red-50" },
            { title: "Reliability & Integrity", desc: "RCM/FMEA, RBI, uptime modeling, maintenance strategy & CMMS readiness.", img: "/images/h.avif", color: "bg-green-50" },
          ].map((s)=>(
            <div
              key={s.title}
              className={`rounded-2xl ${s.color} ring-1 ring-black/5 overflow-hidden transition transform hover:scale-105 hover:shadow-lg`}
            >
              <Image src={s.img} alt={s.title} width={1200} height={800} className="h-40 w-full object-cover"/>
              <div className="p-5">
                <h3 className="text-base font-semibold">{s.title}</h3>
                <p className="mt-2 text-sm text-slate-600">{s.desc}</p>
                <div className="mt-4">
                  <a className="rounded-xl px-3 py-1.5 ring-1 ring-black/5 inline-block hover:bg-slate-50" href="#">Learn more</a>
                </div>
              </div>
            </div>
          ))}

        </div>
      </Section>

      {/* Risk Calculator */}
      <Section className="py-12 bg-gradient-to-r from-slate-50 to-slate-200" >
        <div className="mb-4" id="calculator">
          <h2 className="text-2xl font-semibold">Quick Risk Calculator</h2>
          <p className="text-slate-600">5×5 matrix to estimate priority. Customize thresholds later.</p>
        </div>
        <RiskMatrix />
      </Section>

      {/* Contact */}
      <Section className="py-12 bg-gradient-to-r from-blue-50 via-purple-50 to-pink-50" >
        <div id="contact" className="grid gap-6 md:grid-cols-2">
          <div>
            <h3 className="text-lg font-semibold">Contact us</h3>
            <p className="mt-2 text-sm text-slate-600">Tell us about your site, process and objectives. We’ll respond within 1 business day.</p>
            <form className="mt-4 grid gap-3">
              <input className="rounded-2xl border px-4 py-2 ring-1 ring-black/5" placeholder="Name" />
              <input className="rounded-2xl border px-4 py-2 ring-1 ring-black/5" placeholder="Email" />
              <textarea className="rounded-2xl border px-4 py-2 ring-1 ring-black/5" placeholder="Brief description" rows={4}/>
              <div><button className="rounded-2xl bg-black px-4 py-2 text-white">Send enquiry</button></div>
            </form>
          </div>
          <div className="rounded-2xl bg-slate-50 p-6">
            <h4 className="text-sm font-semibold">Offices</h4>
            <p className="mt-2 text-sm text-slate-600">Kuala Lumpur • Singapore • Jakarta</p>
            <h4 className="mt-6 text-sm font-semibold">Email</h4>
            <p className="mt-2 text-sm text-slate-600">hello@yourcompany.com</p>
          </div>
        </div>
      </Section>
    </>
  );
}
