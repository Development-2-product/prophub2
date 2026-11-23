import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { TrendingUp, ShieldCheck, Globe2, PieChart, ArrowRight, Calculator, Calendar, IndianRupee, Percent } from 'lucide-react';
import { Link } from 'react-router-dom';
import PageHero from '@/components/sections/PageHero';
import SectionHeading from '@/components/ui/SectionHeading';
import Reveal from '@/components/ui/Reveal';
import CTASection from '@/components/sections/CTASection';
import Button from '@/components/ui/Button';

const benefits = [
  { icon: TrendingUp, title: 'Stronger Returns', desc: 'Data-driven acquisition and active management that target above-market yields and capital growth.' },
  { icon: ShieldCheck, title: 'Risk-Managed', desc: 'Every recommendation is stress-tested for vacancy, rate, and exit-timing scenarios before you commit.' },
  { icon: Globe2, title: 'Cross-Border Access', desc: 'Off-market opportunities and local expertise across 22 markets — all through a single advisor.' },
  { icon: PieChart, title: 'Portfolio Diversification', desc: 'We help you spread capital across geographies and asset classes to balance risk and return.' },
];
const performance = [
  { market: 'Dubai Residential', yield: '6.8%', growth: '+12.4%' },
  { market: 'London Prime', yield: '4.2%', growth: '+5.1%' },
  { market: 'Singapore Commercial', yield: '5.5%', growth: '+8.7%' },
  { market: 'New York Mixed-Use', yield: '5.1%', growth: '+7.3%' },
];

const formatInr = (value: number) => `₹${Math.round(value).toLocaleString('en-IN')}`;

export default function Investors() {
  return (
    <>
      <PageHero
        crumb="Investors"
        eyebrow="For Investors"
        title={<>Smarter capital allocation, backed by real data</>}
        subtitle="Whether you are investing your first million or managing a mature portfolio, our advisory team helps you deploy capital where the numbers actually work."
        image="https://images.pexels.com/photos/14840824/pexels-photo-14840824.jpeg?auto=compress&cs=tinysrgb&h=900&w=1600"
      />

      <section className="py-24 px-5 lg:px-8">
        <div className="max-w-7xl mx-auto grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {benefits.map((b, i) => {
            const Icon = b.icon;
            return (
              <Reveal key={b.title} delay={i * 0.1}>
                <div className="h-full text-center group">
                  <div className="w-16 h-16 rounded-2xl bg-navy-800 text-gold-400 flex items-center justify-center mx-auto mb-5 group-hover:bg-gold-500 group-hover:text-navy-900 transition-colors">
                    <Icon size={28} />
                  </div>
                  <h3 className="font-heading font-bold text-navy-800 mb-2">{b.title}</h3>
                  <p className="text-sm text-navy-500 leading-relaxed">{b.desc}</p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </section>

      <section className="py-24 bg-navy-50 px-5 lg:px-8">
        <div className="max-w-5xl mx-auto">
          <SectionHeading
            eyebrow="Market Snapshot"
            title={<>Where our clients are invested today</>}
            subtitle="Illustrative yields and growth across the markets we track. Your advisor will share live, deal-specific projections during your consultation."
          />
          <div className="mt-12 bg-white rounded-2xl shadow-premium overflow-hidden border border-navy-100">
            <div className="grid grid-cols-3 px-6 py-4 bg-navy-800 text-white font-heading font-semibold text-sm">
              <span>Market</span>
              <span className="text-right">Avg. Yield</span>
              <span className="text-right">12mo Growth</span>
            </div>
            {performance.map((row, i) => (
              <motion.div
                key={row.market}
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="grid grid-cols-3 px-6 py-5 border-t border-navy-100 items-center hover:bg-navy-50/50 transition-colors"
              >
                <span className="font-medium text-navy-800">{row.market}</span>
                <span className="text-right font-heading font-bold text-gold-600">{row.yield}</span>
                <span className="text-right font-heading font-semibold text-green-600">{row.growth}</span>
              </motion.div>
            ))}
          </div>
          <p className="text-xs text-navy-400 mt-4 text-center">
            Figures are illustrative for demo purposes and do not constitute investment advice.
          </p>
        </div>
      </section>

      <InvestorEmiCalculator />

      <section className="py-24 px-5 lg:px-8">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
          <Reveal>
            <img
              src="https://images.pexels.com/photos/36733315/pexels-photo-36733315.jpeg?auto=compress&cs=tinysrgb&h=700&w=1000"
              alt="Investment strategy meeting"
              className="rounded-3xl shadow-premium-lg w-full object-cover h-[440px]"
            />
          </Reveal>
          <div>
            <SectionHeading
              align="left"
              eyebrow="How We Work With Investors"
              title={<>A disciplined process from first call to first acquisition</>}
              subtitle="We take the time to understand your goals before we recommend a single property — then we move quickly when the right opportunity appears."
            />
            <div className="mt-8 space-y-4">
              {[
                'Discovery call to understand goals, timeline, and risk appetite',
                'Bespoke investment strategy with target returns and market focus',
                'Curated deal flow including off-market opportunities',
                'Full acquisition support and ongoing performance review',
              ].map((item, i) => (
                <Reveal key={item} delay={i * 0.1}>
                  <div className="flex items-start gap-3">
                    <span className="shrink-0 w-8 h-8 rounded-lg bg-gold-500 text-navy-900 font-heading font-bold flex items-center justify-center text-sm">
                      {i + 1}
                    </span>
                    <p className="text-navy-700 leading-relaxed pt-1">{item}</p>
                  </div>
                </Reveal>
              ))}
            </div>
            <div className="mt-9 flex flex-wrap gap-4">
              <Button to="/contact" variant="primary" icon={<ArrowRight size={18} />}>
                Book Investor Consultation
              </Button>
              <Link
                to="/calculators"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl border-2 border-navy-200 text-navy-800 font-heading font-semibold hover:bg-navy-50 transition-colors"
              >
                Try Our ROI Calculator
              </Link>
            </div>
          </div>
        </div>
      </section>

      <CTASection
        title="Let's build your portfolio together"
        subtitle="Book a free consultation with our investment advisory team and get a bespoke strategy tailored to your goals."
      />
    </>
  );
}

function InvestorEmiCalculator() {
  const [amount, setAmount] = useState(10000000);
  const [rate, setRate] = useState(8.5);
  const [years, setYears] = useState(20);

  const result = useMemo(() => {
    const months = years * 12;
    const monthlyRate = rate / 1200;
    const factor = Math.pow(1 + monthlyRate, months);
    const emi = monthlyRate === 0 ? amount / months : (amount * monthlyRate * factor) / (factor - 1);
    const total = emi * months;
    return { emi, interest: total - amount, total };
  }, [amount, rate, years]);

  return (
    <section className="bg-navy-950 px-5 py-24 text-white lg:px-8">
      <div className="mx-auto grid max-w-7xl gap-14 lg:grid-cols-[0.8fr_1.2fr] lg:items-center">
        <div>
          <span className="flex h-14 w-14 items-center justify-center rounded-lg bg-gold-500 text-navy-950"><Calculator size={26} /></span>
          <p className="mt-7 text-xs font-semibold uppercase tracking-[0.18em] text-gold-400">Investment planning</p>
          <h2 className="mt-3 text-3xl font-bold leading-tight sm:text-4xl">Calculate your property loan EMI</h2>
          <p className="mt-5 max-w-lg leading-7 text-navy-200">Adjust the loan amount, expected interest rate, and tenure to understand your monthly commitment before evaluating an investment.</p>
        </div>

        <div className="rounded-lg bg-white p-6 text-navy-800 shadow-premium-lg sm:p-8">
          <div className="space-y-7">
            <EmiControl icon={<IndianRupee size={17} />} label="Loan amount" value={amount} display={formatInr(amount)} min={500000} max={100000000} step={500000} onChange={setAmount} />
            <EmiControl icon={<Percent size={17} />} label="Interest rate" value={rate} display={`${rate.toFixed(1)}%`} min={1} max={18} step={0.1} onChange={setRate} />
            <EmiControl icon={<Calendar size={17} />} label="Loan tenure" value={years} display={`${years} years`} min={1} max={30} step={1} onChange={setYears} />
          </div>
          <div className="mt-8 grid grid-cols-1 gap-3 border-t border-navy-100 pt-7 sm:grid-cols-3">
            <EmiResult label="Monthly EMI" value={formatInr(result.emi)} highlight />
            <EmiResult label="Total interest" value={formatInr(result.interest)} />
            <EmiResult label="Total payable" value={formatInr(result.total)} />
          </div>
          <p className="mt-5 text-xs leading-5 text-navy-400">This estimate uses a reducing-balance calculation and excludes taxes, insurance, and lender fees.</p>
        </div>
      </div>
    </section>
  );
}

interface EmiControlProps {
  icon: React.ReactNode;
  label: string;
  value: number;
  display: string;
  min: number;
  max: number;
  step: number;
  onChange: (value: number) => void;
}

function EmiControl({ icon, label, value, display, min, max, step, onChange }: EmiControlProps) {
  return (
    <label className="block">
      <span className="mb-3 flex items-center justify-between gap-4">
        <span className="flex items-center gap-2 text-sm font-semibold text-navy-600"><span className="text-gold-600">{icon}</span>{label}</span>
        <span className="text-right font-heading font-bold text-navy-900">{display}</span>
      </span>
      <input type="range" value={value} min={min} max={max} step={step} onChange={(event) => onChange(Number(event.target.value))} className="h-2 w-full cursor-pointer appearance-none rounded-full bg-navy-100 accent-gold-500" />
    </label>
  );
}

function EmiResult({ label, value, highlight = false }: { label: string; value: string; highlight?: boolean }) {
  return <div className={`min-w-0 rounded-lg p-4 ${highlight ? 'bg-navy-800 text-white' : 'bg-navy-50'}`}><p className={`break-words text-lg font-bold ${highlight ? 'text-gold-400' : 'text-navy-800'}`}>{value}</p><p className={`mt-1 text-xs ${highlight ? 'text-navy-200' : 'text-navy-500'}`}>{label}</p></div>;
}
