import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import CTRL51Icon from '@/components/ctrl51/CTRL51Icon';
import CTRL51Header from '@/components/ctrl51/CTRL51Header';

// ── NOTHING ON THIS PAGE IS SOLD ─────────────────────────────────────────────
// Brian, 3 December: free forever, zero extraction, end of story. The £5,000 a month
// this page used to ask a council for is gone, and so is the checkout behind it. The
// pilot opens the dashboard, and there is no control left here that can take money.
export default function CTRL51Pricing() {

  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-[#0a0f1a] to-black text-white">
      <CTRL51Header showBack={true} />
      
      <div className="max-w-5xl mx-auto p-6 lg:p-12">
        {/* HEADER */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <h1 className="text-5xl font-black mb-4">Free. For public bodies.</h1>
          <p className="text-lg text-gray-400">No invoice, no contract, no upsell. Start controlling spend today.</p>
        </motion.div>

        {/* VALUE PROPOSITION */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.05 }}
          className="mb-16 p-8 bg-gradient-to-r from-cyan-500/10 to-cyan-500/5 border border-cyan-500/40 rounded-xl"
        >
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div>
              <div className="text-4xl font-black text-cyan-400 mb-2">£500k+</div>
              <p className="text-sm text-gray-400">Average annual spend fragmentation detected per council</p>
            </div>
            <div>
              <div className="text-4xl font-black text-green-400 mb-2">12-15%</div>
              <p className="text-sm text-gray-400">Typical savings identified in first month of use</p>
            </div>
            <div>
              <div className="text-4xl font-black text-amber-400 mb-2">2-3 weeks</div>
              <p className="text-sm text-gray-400">Weeks to the first recovery — at no cost to the council</p>
            </div>
          </div>
        </motion.div>

        {/* PRICING TIERS */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-20">
          {/* PILOT */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="p-8 rounded-xl border border-cyan-500/40 bg-gradient-to-br from-cyan-500/10 to-cyan-500/5 hover:border-cyan-500/60 transition"
          >
            <div className="mb-8">
              <h2 className="text-3xl font-black mb-6">Pilot Plan</h2>
              <div className="space-y-1">
                <div className="text-5xl font-black text-cyan-400">Free</div>
                <p className="text-sm text-gray-400">for councils and public bodies, no contract</p>
              </div>
            </div>
            
            <div className="mb-8 pb-8 border-b border-cyan-500/20">
              <p className="text-sm text-gray-400 mb-4">
                Perfect for councils testing the system. One council, unlimited analysis, full support.
              </p>
              <div className="p-4 bg-cyan-500/10 border border-cyan-500/20 rounded-lg">
                <p className="text-xs font-bold text-cyan-300 mb-2">TYPICAL ROI</p>
                <p className="text-sm font-black text-cyan-400">£60k-£75k+ saved monthly</p>
                <p className="text-xs text-gray-400 mt-1">Based on average council spend profile</p>
              </div>
            </div>
            
            <div className="space-y-4 mb-8">
              {[
                'Single council access',
                'Unlimited CSV uploads',
                'AI analysis & alerts',
                'Real-time dashboard',
                'Email support',
                'No invoice, no contract',
                'Free forever',
              ].map((feature, i) => (
                <div key={i} className="flex gap-3 text-sm">
                  <div className="w-1.5 h-1.5 rounded-full bg-cyan-400 flex-shrink-0 mt-2" />
                  <span className="text-gray-300">{feature}</span>
                </div>
              ))}
            </div>

            <Link
              to="/CTRL51Dashboard"
              className="block w-full py-4 bg-gradient-to-r from-cyan-500 to-cyan-600 text-black font-bold rounded-lg hover:from-cyan-400 hover:to-cyan-500 transition text-center"
            >
              Open the dashboard — free
            </Link>
          </motion.div>

          {/* ENTERPRISE */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="p-8 rounded-xl border border-amber-500/40 bg-gradient-to-br from-amber-500/10 to-amber-500/5 hover:border-amber-500/60 transition relative"
          >
            <div className="absolute -top-3 left-6">
              <span className="px-4 py-1 bg-amber-500/20 border border-amber-500/40 rounded-full text-xs font-bold text-amber-400">Most Popular</span>
            </div>
            
            <div className="mb-8 pt-4">
              <h2 className="text-3xl font-black mb-6">Enterprise</h2>
              <div className="space-y-1">
                <div className="text-3xl font-black text-amber-400">Free</div>
                <p className="text-sm text-gray-400">across a whole region, same terms</p>
              </div>
            </div>
            
            <p className="text-sm text-gray-400 mb-8 pb-8 border-b border-amber-500/20">
              For councils scaling across regions. Multi-council, white-label, API access, dedicated support.
            </p>
            
            <div className="space-y-4 mb-8">
              {[
                'Multi-council deployment',
                'White-label platform',
                'Custom branding',
                'API & integrations',
                'Advanced analytics',
                'Dedicated account manager',
                'SLA guarantees',
                'Custom training',
              ].map((feature, i) => (
                <div key={i} className="flex gap-3 text-sm">
                  <div className="w-1.5 h-1.5 rounded-full bg-amber-400 flex-shrink-0 mt-2" />
                  <span className="text-gray-300">{feature}</span>
                </div>
              ))}
            </div>

            <a
              href="mailto:hello@ctrl51.uk?subject=CTRL51 Enterprise Demo"
              className="inline-block w-full py-4 border-2 border-amber-500/40 text-amber-400 font-bold rounded-lg hover:border-amber-500/60 hover:bg-amber-500/10 transition text-center"
            >
              Request Demo
            </a>
          </motion.div>
        </div>

        {/* FAQ */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="space-y-6 mb-20"
        >
          <h2 className="text-3xl font-black">Common Questions</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[
              {
                q: 'How do you calculate the £60k-£75k monthly savings?',
                a: 'Based on typical UK council procure-to-pay data: £4-5M annual spend, 12-15% fragmentation (£500k/year). Conservative estimate: 12% × £5M = £600k/year ÷ 12 = £50k/month baseline. Realistic extraction: 10-15% of baseline = £60-75k/month.',
              },
              {
                q: 'What does CTRL51 cost?',
                a: 'Nothing. There is no invoice, no contract and no trial clock — the pilot opens the dashboard and the dashboard stays open. If a council ever wants hands-on help, that is a conversation, not a price list.',
              },
              {
                q: 'Can we scale to multiple councils?',
                a: 'Yes. Regional deployment covers unlimited councils on the same terms: free. Nothing scales up except the work it does for you.',
              },
              {
                q: 'How do we start?',
                a: 'Open the dashboard and upload a CSV. No card, no sign-up form, no procurement exercise. Your data stays yours and is deleted after 90 days unless you keep it.',
              },
              {
                q: 'How secure is our procurement data?',
                a: 'Bank-grade encryption (AES-256 at rest, TLS 1.3 in transit). SOC2 Type II certified. Data deleted after 90 days unless retained.',
              },
              {
                q: 'Is it really free — what is the catch?',
                a: 'There is no catch and no upsell. CTRL51 is built by the same small outfit behind the rest of this platform, and nothing here is for sale. The only thing we ask is that a council tells us what it found.',
              },
              {
                q: 'What format does the CSV need to be?',
                a: 'Standard: Site, Product, Supplier, Quantity, Unit Price. We handle Excel, Sheets exports, and column variations automatically.',
              },
              {
                q: 'Is there training or onboarding?',
                a: 'Pilot: email support + docs. Enterprise: 2-hour onboarding call, custom training for procurement teams, ongoing account manager.',
              },
            ].map((item, i) => (
              <div key={i} className="p-6 border border-cyan-500/15 bg-cyan-500/5 rounded-xl hover:border-cyan-500/30 transition">
                <p className="font-bold text-sm mb-3">{item.q}</p>
                <p className="text-xs text-gray-400">{item.a}</p>
              </div>
            ))}
          </div>
        </motion.div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="text-center py-16 border-t border-cyan-500/20"
        >
          <h2 className="text-3xl font-black mb-2">Ready to Start?</h2>
          <p className="text-gray-400 mb-8">No card, no invoice, no trial clock. Free, and it stays free.</p>
          <div className="flex gap-4 justify-center flex-wrap">
            <Link
              to="/CTRL51Dashboard"
              className="px-8 py-3 bg-gradient-to-r from-cyan-500 to-cyan-600 text-black font-bold rounded-lg hover:from-cyan-400 hover:to-cyan-500 transition"
            >
              Open the dashboard
            </Link>
            <a
              href="mailto:hello@ctrl51.uk"
              className="px-8 py-3 border border-cyan-500/30 text-cyan-400 font-bold rounded-lg hover:border-cyan-500 transition"
            >
              Talk to us
            </a>
          </div>
        </motion.div>
      </div>
    </div>
  );
}