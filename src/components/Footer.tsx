export default function Footer() {
  return (
    <footer className="border-t bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 text-sm text-slate-600">
        <div className="grid gap-6 md:grid-cols-2">
          <div>
            <h3 className="font-semibold">Contact</h3>
            <p className="mt-2">Kuala Lumpur • Singapore • Jakarta</p>
            <p className="mt-1">hello@yourcompany.com</p>
          </div>
          <div>
            <h3 className="font-semibold">About</h3>
            <p className="mt-2">Risk engineering for high-hazard industries. ISO 31000 aligned.</p>
          </div>
        </div>
        <div className="mt-6 flex items-center justify-between text-xs text-slate-500">
          <span>© {new Date().getFullYear()} Your Company Sdn Bhd</span>
          <a href="#" className="hover:text-slate-800">Privacy & Terms</a>
        </div>
      </div>
    </footer>
  );
}
