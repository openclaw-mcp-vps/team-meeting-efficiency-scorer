export default function Home() {
  const faqs = [
    {
      q: 'Which calendars are supported?',
      a: 'MeetScore integrates with Google Calendar and Microsoft Outlook, covering the vast majority of teams.'
    },
    {
      q: 'How is the efficiency score calculated?',
      a: 'We analyze meeting duration vs stated outcomes, participant engagement signals, recurrence patterns, and on-time start rates to produce a 0–100 score.'
    },
    {
      q: 'Is my calendar data stored?',
      a: 'No raw calendar data is stored. We process metadata in-session and only persist aggregated analytics scores.'
    }
  ]

  return (
    <main className="max-w-3xl mx-auto px-6 py-20">
      {/* Hero */}
      <section className="text-center mb-20">
        <span className="inline-block bg-[#161b22] border border-[#30363d] text-[#58a6ff] text-xs font-semibold px-3 py-1 rounded-full mb-6 uppercase tracking-widest">
          For Team Leads &amp; Project Managers
        </span>
        <h1 className="text-4xl sm:text-5xl font-bold text-white leading-tight mb-5">
          Stop Wasting Time in<br />
          <span className="text-[#58a6ff]">Ineffective Meetings</span>
        </h1>
        <p className="text-[#8b949e] text-lg mb-8 max-w-xl mx-auto">
          MeetScore analyzes your calendar patterns, participant engagement, and outcomes to give every meeting an efficiency score — with actionable recommendations to fix what's broken.
        </p>
        <a
          href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || '#'}
          className="inline-block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold px-8 py-3 rounded-lg text-base transition-colors"
        >
          Start Scoring Meetings — $10/mo
        </a>
        <div className="mt-10 grid grid-cols-3 gap-6 text-center">
          {[['94%', 'of teams reduce meeting time within 30 days'], ['12 min', 'average time saved per meeting'], ['0 setup', 'no new tools — works with your calendar']].map(([stat, label]) => (
            <div key={stat} className="bg-[#161b22] border border-[#30363d] rounded-xl p-4">
              <div className="text-[#58a6ff] text-2xl font-bold">{stat}</div>
              <div className="text-[#8b949e] text-xs mt-1">{label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Pricing */}
      <section className="mb-20">
        <h2 className="text-2xl font-bold text-white text-center mb-8">Simple Pricing</h2>
        <div className="bg-[#161b22] border border-[#58a6ff] rounded-2xl p-8 max-w-sm mx-auto text-center">
          <div className="text-[#58a6ff] font-semibold text-sm uppercase tracking-widest mb-2">Pro</div>
          <div className="text-5xl font-bold text-white mb-1">$10</div>
          <div className="text-[#8b949e] text-sm mb-6">per month · cancel anytime</div>
          <ul className="text-left space-y-3 mb-8">
            {[
              'Google Calendar &amp; Outlook integration',
              'Per-meeting efficiency scores (0–100)',
              'Participant engagement analytics',
              'Actionable improvement recommendations',
              'Team-wide dashboard &amp; trends',
              'Weekly digest email report'
            ].map((f) => (
              <li key={f} className="flex items-start gap-2 text-sm text-[#c9d1d9]">
                <span className="text-[#58a6ff] mt-0.5">✓</span>
                <span dangerouslySetInnerHTML={{ __html: f }} />
              </li>
            ))}
          </ul>
          <a
            href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || '#'}
            className="block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold px-6 py-3 rounded-lg text-sm transition-colors"
          >
            Get Started
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section>
        <h2 className="text-2xl font-bold text-white text-center mb-8">Frequently Asked Questions</h2>
        <div className="space-y-4">
          {faqs.map(({ q, a }) => (
            <div key={q} className="bg-[#161b22] border border-[#30363d] rounded-xl p-6">
              <div className="font-semibold text-white mb-2">{q}</div>
              <div className="text-[#8b949e] text-sm leading-relaxed">{a}</div>
            </div>
          ))}
        </div>
      </section>

      <footer className="mt-20 text-center text-[#484f58] text-xs">
        &copy; {new Date().getFullYear()} MeetScore. All rights reserved.
      </footer>
    </main>
  )
}
