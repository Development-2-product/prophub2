import { useState, useMemo } from 'react';
import { Calculator, TrendingUp, IndianRupee, Percent, Calendar } from 'lucide-react';
import PageHero from '@/components/sections/PageHero';
import Reveal from '@/components/ui/Reveal';
import CTASection from '@/components/sections/CTASection';

const formatInr = (value: number) => `₹${Math.round(value).toLocaleString('en-IN')}`;

export default function Calculators() {
  return (
    <>
      <PageHero
        crumb="Calculators"
        eyebrow="Tools"
        title={<>Plan your numbers before you commit</>}
        subtitle="Use our free EMI and ROI calculators to stress-test a deal before you sign. No sign-up required — just adjust the sliders and see the numbers update live."
        image="https://images.pexels.com/photos/36733315/pexels-photo-36733315.jpeg?auto=compress&cs=tinysrgb&h=900&w=1600"
      />

      <section className="py-24 px-5 lg:px-8">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-8">
          <EmiCalculator />
          <RoiCalculator />
        </div>
      </section>

      <CTASection
        title="Want help interpreting your numbers?"
        subtitle="Our advisors will walk you through the results and model scenarios tailored to your specific deal — completely free."
      />
    </>
  );
}

function EmiCalculator() {
  const [amount, setAmount] = useState(5000000);
  const [rate, setRate] = useState(6.5);
  const [years, setYears] = useState(20);

  const { emi, totalInterest, totalPayable } = useMemo(() => {
    const r = rate / 12 / 100;
    const n = years * 12;
    const e = (amount * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
    const total = e * n;
    return { emi: e, totalInterest: total - amount, totalPayable: total };
  }, [amount, rate, years]);

  return (
    <Reveal>
      <div className="bg-white rounded-3xl p-8 border border-navy-100 shadow-premium-lg">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-12 h-12 rounded-xl bg-navy-800 text-gold-400 flex items-center justify-center">
            <Calculator size={24} />
          </div>
          <div>
            <h2 className="font-heading text-xl font-bold text-navy-800">EMI Calculator</h2>
            <p className="text-sm text-navy-500">Estimate your monthly mortgage payment.</p>
          </div>
        </div>

        <Slider label="Loan Amount" value={amount} min={500000} max={100000000} step={500000} onChange={setAmount} format={formatInr} icon={<IndianRupee size={16} />} />
        <Slider label="Interest Rate" value={rate} min={0.5} max={15} step={0.1} onChange={setRate} format={(v) => `${v}%`} icon={<Percent size={16} />} />
        <Slider label="Loan Term" value={years} min={1} max={30} step={1} onChange={setYears} format={(v) => `${v} yrs`} icon={<Calendar size={16} />} />

        <div className="mt-6 grid grid-cols-3 gap-3">
          <Result label="Monthly EMI" value={formatInr(emi)} highlight />
          <Result label="Total Interest" value={formatInr(totalInterest)} />
          <Result label="Total Payable" value={formatInr(totalPayable)} />
        </div>
      </div>
    </Reveal>
  );
}

function RoiCalculator() {
  const [price, setPrice] = useState(10000000);
  const [rent, setRent] = useState(50000);
  const [expenses, setExpenses] = useState(10000);
  const [appreciation, setAppreciation] = useState(4);

  const { cashFlow, annualRoi, totalRoi } = useMemo(() => {
    const monthlyNet = rent - expenses;
    const annualNet = monthlyNet * 12;
    const cash = annualNet;
    const annualRoi = (annualNet / price) * 100;
    const totalRoi = annualRoi + appreciation;
    return { cashFlow: cash, annualRoi, totalRoi };
  }, [price, rent, expenses, appreciation]);

  return (
    <Reveal delay={0.1}>
      <div className="bg-white rounded-3xl p-8 border border-navy-100 shadow-premium-lg">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-12 h-12 rounded-xl bg-gold-500 text-navy-900 flex items-center justify-center">
            <TrendingUp size={24} />
          </div>
          <div>
            <h2 className="font-heading text-xl font-bold text-navy-800">ROI Calculator</h2>
            <p className="text-sm text-navy-500">Estimate rental yield and total return.</p>
          </div>
        </div>

        <Slider label="Property Price" value={price} min={1000000} max={200000000} step={1000000} onChange={setPrice} format={formatInr} icon={<IndianRupee size={16} />} />
        <Slider label="Monthly Rent" value={rent} min={5000} max={1000000} step={5000} onChange={setRent} format={formatInr} icon={<IndianRupee size={16} />} />
        <Slider label="Monthly Expenses" value={expenses} min={0} max={250000} step={2500} onChange={setExpenses} format={formatInr} icon={<IndianRupee size={16} />} />
        <Slider label="Annual Appreciation" value={appreciation} min={0} max={15} step={0.5} onChange={setAppreciation} format={(v) => `${v}%`} icon={<Percent size={16} />} />

        <div className="mt-6 grid grid-cols-3 gap-3">
          <Result label="Annual Cash Flow" value={formatInr(cashFlow)} highlight />
          <Result label="Rental Yield" value={`${annualRoi.toFixed(1)}%`} />
          <Result label="Total ROI" value={`${totalRoi.toFixed(1)}%`} />
        </div>
      </div>
    </Reveal>
  );
}

interface SliderProps {
  label: string;
  value: number;
  min: number;
  max: number;
  step: number;
  onChange: (v: number) => void;
  format: (v: number) => string;
  icon: React.ReactNode;
}

function Slider({ label, value, min, max, step, onChange, format, icon }: SliderProps) {
  return (
    <div className="mb-5">
      <div className="flex items-center justify-between mb-2">
        <span className="flex items-center gap-2 text-sm font-heading font-semibold text-navy-700">
          <span className="text-gold-600">{icon}</span>
          {label}
        </span>
        <span className="font-heading font-bold text-navy-800">{format(value)}</span>
      </div>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="w-full h-2 rounded-full appearance-none cursor-pointer bg-navy-100 accent-gold-500"
      />
    </div>
  );
}

function Result({ label, value, highlight }: { label: string; value: string; highlight?: boolean }) {
  return (
    <div className={`rounded-xl p-4 text-center ${highlight ? 'bg-navy-800 text-white' : 'bg-navy-50 text-navy-700'}`}>
      <p className={`font-heading text-lg font-bold ${highlight ? 'text-gold-400' : 'text-navy-800'}`}>{value}</p>
      <p className={`text-xs mt-1 ${highlight ? 'text-navy-100' : 'text-navy-500'}`}>{label}</p>
    </div>
  );
}
