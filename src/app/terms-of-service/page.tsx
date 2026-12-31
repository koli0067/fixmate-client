export default function TermsOfServicePage() {
  return (
    <div className="min-h-screen bg-[#090d16] text-slate-100 py-14 px-4">
      <div className="max-w-3xl mx-auto bg-[#131b2e] border border-slate-800/80 rounded-2xl p-8 space-y-6">
        <div className="border-b border-slate-800 pb-4">
          <h1 className="text-2xl font-bold text-white">Terms of Service</h1>
          <p className="text-xs text-slate-400 mt-1">
            Last updated: December 2026
          </p>
        </div>

        <section className="space-y-2 text-sm text-slate-300 leading-relaxed">
          <h2 className="text-base font-semibold text-teal-400">
            1. Account Responsibility
          </h2>
          <p>
            You are responsible for keeping your FixMate account information
            accurate and your login credentials secure.
          </p>
        </section>

        <section className="space-y-2 text-sm text-slate-300 leading-relaxed">
          <h2 className="text-base font-semibold text-teal-400">
            2. Bookings & Payments
          </h2>
          <p>
            Customers agree to provide accurate service details when booking a
            repair. Technicians agree to deliver listed services professionally
            and transparently.
          </p>
        </section>

        <section className="space-y-2 text-sm text-slate-300 leading-relaxed">
          <h2 className="text-base font-semibold text-teal-400">
            3. Acceptable Use
          </h2>
          <p>
            Any misuse of the platform, including fraudulent bookings or
            unauthorized access attempts, may result in account suspension.
          </p>
        </section>
      </div>
    </div>
  );
}