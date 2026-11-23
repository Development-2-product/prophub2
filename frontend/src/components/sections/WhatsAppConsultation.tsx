import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowLeft, CheckCircle2, Send, X } from 'lucide-react';
import { openWhatsApp } from '@/utils/whatsapp';

type Answers = {
  service: string;
  budget: string;
  name: string;
  phone: string;
  location: string;
  timeline: string;
};

const initialAnswers: Answers = { service: '', budget: '', name: '', phone: '', location: '', timeline: '' };
const services = ['Buy a property', 'Sell a property', 'Property management', 'Investment advice'];
const budgets = ['Under ₹50 lakh', '₹50 lakh - ₹1 crore', '₹1 crore - ₹5 crore', 'Above ₹5 crore'];
const timelines = ['Immediately', 'Within 3 months', '3 - 6 months', 'Just exploring'];

export default function WhatsAppConsultation() {
  const [open, setOpen] = useState(false);
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState(initialAnswers);
  const [complete, setComplete] = useState(false);

  const reset = () => {
    setStep(0);
    setAnswers(initialAnswers);
    setComplete(false);
  };

  const choose = (field: keyof Answers, value: string) => {
    setAnswers((current) => ({ ...current, [field]: value }));
    setStep((current) => current + 1);
  };

  const goBack = () => {
    setStep((current) => current === 5 ? 2 : Math.max(0, current - 1));
  };

  const submitDetails = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const finalAnswers = {
      ...answers,
      name: String(data.get('name') ?? '').trim(),
      phone: String(data.get('phone') ?? '').trim(),
      location: String(data.get('location') ?? '').trim(),
    };
    setAnswers(finalAnswers);
    setStep(5);
  };

  const finish = (timeline: string) => {
    const finalAnswers = { ...answers, timeline };
    setAnswers(finalAnswers);
    setComplete(true);
    openWhatsApp([
      'Hello PropHub, I would like a consultation.',
      '',
      `Name: ${finalAnswers.name}`,
      `Phone: ${finalAnswers.phone}`,
      `Service required: ${finalAnswers.service}`,
      `Affordable budget: ${finalAnswers.budget}`,
      `Preferred location: ${finalAnswers.location}`,
      `Timeline: ${finalAnswers.timeline}`,
      '',
      'Please contact me with suitable options.',
    ].join('\n'));
  };

  return (
    <div className="fixed bottom-5 right-5 z-[60] sm:bottom-7 sm:right-7">
      <AnimatePresence>
        {open && (
          <motion.section
            initial={{ opacity: 0, y: 16, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.97 }}
            className="absolute bottom-20 right-0 flex h-[min(580px,calc(100vh-120px))] w-[min(380px,calc(100vw-40px))] flex-col overflow-hidden rounded-lg border border-navy-100 bg-white shadow-premium-lg"
            aria-label="WhatsApp consultation"
          >
            <header className="flex items-center gap-3 bg-[#075e54] px-4 py-4 text-white">
              {step > 0 && !complete && <button onClick={goBack} className="rounded-full p-1 hover:bg-white/10" aria-label="Previous question"><ArrowLeft size={19} /></button>}
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-[#128c7e]"><WhatsAppIcon /></span>
              <div className="min-w-0 flex-1"><p className="font-heading font-semibold">PropHub Consultant</p><p className="text-xs text-white/75">Typically replies shortly</p></div>
              <button onClick={() => setOpen(false)} className="rounded-full p-1 hover:bg-white/10" aria-label="Close consultation"><X size={20} /></button>
            </header>

            <div className="flex-1 overflow-y-auto bg-[#efeae2] p-4">
              <ChatBubble>Hello 👋 Welcome to PropHub. I’ll collect a few details to help our advisor understand what you need.</ChatBubble>
              {complete ? (
                <div className="mt-8 text-center">
                  <CheckCircle2 className="mx-auto text-[#128c7e]" size={44} />
                  <h3 className="mt-4 text-xl font-bold text-navy-800">Thank you for consulting</h3>
                  <p className="mt-2 text-sm leading-6 text-navy-600">Your details are ready in WhatsApp. Please tap Send there, and we will contact you shortly.</p>
                  <button onClick={reset} className="mt-6 text-sm font-semibold text-[#075e54]">Start another enquiry</button>
                </div>
              ) : (
                <div className="mt-4">
                  {step === 0 && <Question title="What type of service do you require?" options={services} onChoose={(value) => choose('service', value)} />}
                  {step === 1 && <Question title="What price range can you afford?" options={budgets} onChoose={(value) => choose('budget', value)} />}
                  {step === 2 && (
                    <form onSubmit={submitDetails} className="space-y-3">
                      <ChatBubble>Please share your contact and preferred location.</ChatBubble>
                      <input name="name" required autoComplete="name" placeholder="Your full name" className={inputClass} defaultValue={answers.name} />
                      <input name="phone" required type="tel" autoComplete="tel" pattern="[0-9+() -]{8,18}" placeholder="Your phone number" className={inputClass} defaultValue={answers.phone} />
                      <input name="location" required placeholder="Preferred property location" className={inputClass} defaultValue={answers.location} />
                      <button type="submit" className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#128c7e] px-4 py-3 font-heading text-sm font-semibold text-white"><Send size={16} />Continue</button>
                    </form>
                  )}
                  {step === 5 && <Question title="When are you planning to proceed?" options={timelines} onChoose={finish} />}
                </div>
              )}
            </div>
          </motion.section>
        )}
      </AnimatePresence>

      <button
        onClick={() => setOpen((current) => !current)}
        className="flex h-16 w-16 items-center justify-center rounded-full bg-[#25d366] text-white shadow-lg transition-transform hover:scale-105 focus:outline-none focus:ring-4 focus:ring-[#25d366]/30"
        aria-label={open ? 'Close WhatsApp consultation' : 'Open WhatsApp consultation'}
        title="Chat with us on WhatsApp"
      >
        {open ? <X size={28} /> : <WhatsAppIcon size={32} />}
      </button>
    </div>
  );
}

function Question({ title, options, onChoose }: { title: string; options: string[]; onChoose: (value: string) => void }) {
  return <div><ChatBubble>{title}</ChatBubble><div className="mt-3 grid gap-2">{options.map((option) => <button key={option} onClick={() => onChoose(option)} className="rounded-lg border border-[#128c7e]/25 bg-white px-4 py-3 text-left text-sm font-medium text-navy-700 transition-colors hover:border-[#128c7e] hover:bg-green-50">{option}</button>)}</div></div>;
}

function ChatBubble({ children }: { children: React.ReactNode }) {
  return <p className="max-w-[92%] rounded-lg rounded-tl-none bg-white px-4 py-3 text-sm leading-6 text-navy-700 shadow-sm">{children}</p>;
}

function WhatsAppIcon({ size = 23 }: { size?: number }) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M20.5 3.5A11.8 11.8 0 0 0 12.1 0C5.6 0 .3 5.3.3 11.8c0 2.1.5 4.1 1.6 5.9L.2 24l6.4-1.7a11.7 11.7 0 0 0 5.5 1.4h.1c6.5 0 11.8-5.3 11.8-11.8 0-3.2-1.2-6.1-3.5-8.4Zm-8.4 18.2c-1.7 0-3.5-.5-5-1.4l-.4-.2-3.8 1 1-3.7-.2-.4a9.8 9.8 0 1 1 8.4 4.7Zm5.4-7.3c-.3-.1-1.7-.8-2-1-.3-.1-.5-.1-.7.2l-1 1.2c-.2.2-.4.2-.7.1-1.7-.8-2.8-1.5-3.9-3.4-.3-.5.3-.5.8-1.6.1-.2 0-.4 0-.6l-.9-2.1c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.6.1-.9.4-.3.4-1.2 1.2-1.2 2.9s1.2 3.3 1.4 3.6c.2.2 2.4 3.7 5.9 5.2 2.2.9 3.1 1 4.2.8.7-.1 1.7-.7 1.9-1.4.2-.7.2-1.3.2-1.4-.1-.2-.3-.3-.6-.4Z" /></svg>;
}

const inputClass = 'w-full rounded-lg border border-navy-200 bg-white px-4 py-3 text-sm text-navy-800 outline-none focus:border-[#128c7e]';
