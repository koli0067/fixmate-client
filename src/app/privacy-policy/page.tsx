export default function PrivacyPolicyPage() {
  return (
    <div className="min-h-screen bg-[#090d16] text-slate-100 py-14 px-4">
      <div className="max-w-3xl mx-auto bg-[#131b2e] border border-slate-800/80 rounded-2xl p-8 space-y-6">
        <div className="border-b border-slate-800 pb-4">
          <h1 className="text-2xl font-bold text-white">Privacy Policy</h1>
          <p className="text-xs text-slate-400 mt-1">
            Last updated: December 2026
          </p>
        </div>

        <section className="space-y-2 text-sm text-slate-300 leading-relaxed">
          <h2 className="text-base font-semibold text-teal-400">
            1. Information We Collect
          </h2>
          <p>
            FixMate collects basic account details such as your name, email
            address, phone number, area, and profile photo to help you book or
            provide repair services smoothly.
          </p>
        </section>

        <section className="space-y-2 text-sm text-slate-300 leading-relaxed">
          <h2 className="text-base font-semibold text-teal-400">
            2. How We Use Your Information
          </h2>
          <p>
            Your information is used strictly for managing your bookings,
            communicating with technicians or customers, processing payments,
            and improving platform security.
          </p>
        </section>

        <section className="space-y-2 text-sm text-slate-300 leading-relaxed">
          <h2 className="text-base font-semibold text-teal-400">
            3. Data Protection
          </h2>
          <p>
            We do not sell your personal information to third parties. If you
            have any questions about your data, please contact the FixMate
            support team.
          </p>
        </section>
      </div>
    </div>
  );
}