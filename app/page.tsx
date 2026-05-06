export default function Page() {
  const faqs = [
    {
      q: "Which cloud providers do you monitor?",
      a: "We monitor AWS, Google Cloud, and Azure for billing anomalies, policy violations, and suspension signals via their native APIs and alert systems."
    },
    {
      q: "Where are my backups sent when a risk is detected?",
      a: "You configure one or more backup destinations (S3-compatible, GCS, Azure Blob, Backblaze B2). When risk thresholds are met, backups are triggered automatically to all configured targets."
    },
    {
      q: "How quickly does it react to a suspension signal?",
      a: "Our background workers poll every 60 seconds. Once a risk threshold is crossed, backup jobs are dispatched within 2 minutes, giving you a head start before any suspension takes effect."
    }
  ];

  return (
    <main className="min-h-screen bg-[#0d1117] text-[#c9d1d9]">
      {/* Hero */}
      <section className="max-w-3xl mx-auto px-6 pt-24 pb-16 text-center">
        <span className="inline-block mb-4 px-3 py-1 rounded-full bg-[#161b22] border border-[#30363d] text-xs text-[#58a6ff] uppercase tracking-widest">
          Cloud Backup Automation
        </span>
        <h1 className="text-4xl sm:text-5xl font-bold text-white leading-tight mb-6">
          Auto-backup before your cloud account gets suspended
        </h1>
        <p className="text-lg text-[#8b949e] mb-8 max-w-xl mx-auto">
          CloudGuard watches AWS, GCP, and Azure for suspension signals — billing anomalies, policy flags, quota breaches — and automatically fires off cross-cloud backups before you lose access.
        </p>
        <a
          href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#"}
          className="inline-block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-semibold px-8 py-3 rounded-lg transition-colors text-base"
        >
          Start protecting your data →
        </a>
        <p className="mt-4 text-sm text-[#8b949e]">$99/mo · Cancel anytime · Setup in under 10 minutes</p>
      </section>

      {/* Feature highlights */}
      <section className="max-w-3xl mx-auto px-6 pb-16 grid sm:grid-cols-3 gap-6 text-center">
        {[
          { icon: "🔍", title: "Continuous Monitoring", desc: "Polls cloud APIs every 60 seconds for suspension indicators" },
          { icon: "⚡", title: "Instant Backup Trigger", desc: "Dispatches backup jobs within 2 minutes of detecting risk" },
          { icon: "☁️", title: "Multi-Cloud Destinations", desc: "Backs up to S3, GCS, Azure Blob, Backblaze B2, and more" }
        ].map((f) => (
          <div key={f.title} className="bg-[#161b22] border border-[#30363d] rounded-xl p-6">
            <div className="text-3xl mb-3">{f.icon}</div>
            <h3 className="font-semibold text-white mb-2">{f.title}</h3>
            <p className="text-sm text-[#8b949e]">{f.desc}</p>
          </div>
        ))}
      </section>

      {/* Pricing */}
      <section className="max-w-md mx-auto px-6 pb-20">
        <h2 className="text-2xl font-bold text-white text-center mb-8">Simple pricing</h2>
        <div className="bg-[#161b22] border border-[#58a6ff] rounded-2xl p-8 text-center">
          <p className="text-sm text-[#58a6ff] uppercase tracking-widest mb-2">Pro Plan</p>
          <p className="text-5xl font-bold text-white mb-1">$99</p>
          <p className="text-[#8b949e] mb-6">per month</p>
          <ul className="text-left space-y-3 mb-8 text-sm">
            {[
              "Monitor up to 10 cloud accounts",
              "AWS, GCP & Azure support",
              "Unlimited backup destinations",
              "60-second polling interval",
              "Email + Slack alerts",
              "Audit log & backup history"
            ].map((item) => (
              <li key={item} className="flex items-center gap-2">
                <span className="text-[#58a6ff]">✓</span>
                <span className="text-[#c9d1d9]">{item}</span>
              </li>
            ))}
          </ul>
          <a
            href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#"}
            className="block w-full bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-semibold py-3 rounded-lg transition-colors"
          >
            Get started for $99/mo
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section className="max-w-2xl mx-auto px-6 pb-24">
        <h2 className="text-2xl font-bold text-white text-center mb-8">Frequently asked questions</h2>
        <div className="space-y-4">
          {faqs.map((faq) => (
            <div key={faq.q} className="bg-[#161b22] border border-[#30363d] rounded-xl p-6">
              <h3 className="font-semibold text-white mb-2">{faq.q}</h3>
              <p className="text-sm text-[#8b949e]">{faq.a}</p>
            </div>
          ))}
        </div>
      </section>

      <footer className="border-t border-[#30363d] text-center py-8 text-xs text-[#8b949e]">
        © {new Date().getFullYear()} CloudGuard. All rights reserved.
      </footer>
    </main>
  );
}
