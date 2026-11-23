import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, CheckCircle2, MessageCircle, ShieldCheck } from 'lucide-react';
import ServiceCard from '@/components/sections/ServiceCard';
import { services } from '@/data/services';
import { createWhatsAppUrl } from '@/utils/whatsapp';

export default function ServiceDetails() {
  const { id } = useParams();
  const service = services.find((item) => item.id === Number(id));
  if (!service) return <MissingService />;

  const Icon = service.icon;
  const related = services.filter((item) => item.id !== service.id).slice(0, 3);
  const consultationUrl = createWhatsAppUrl(`Hello PropHub, I would like a consultation about ${service.title}. Please share the process, scope, and fees.`);

  return (
    <main className="bg-white pb-24">
      <header className="bg-navy-950 px-5 pb-20 pt-32 text-white lg:px-8"><div className="mx-auto max-w-7xl"><Link to="/services" className="inline-flex items-center gap-2 text-sm text-navy-200 hover:text-gold-300"><ArrowLeft size={17} />All services</Link><div className="mt-10 grid gap-10 lg:grid-cols-[1fr_340px] lg:items-center"><div><p className="text-sm font-semibold uppercase tracking-[0.18em] text-gold-400">PropHub service</p><h1 className="mt-4 text-4xl font-bold sm:text-5xl">{service.title}</h1><p className="mt-6 max-w-3xl text-lg leading-8 text-navy-200">{service.description}</p><a href={consultationUrl} target="_blank" rel="noreferrer" className="mt-8 inline-flex items-center gap-2 rounded-lg bg-gold-500 px-6 py-3.5 font-semibold text-navy-950 hover:bg-gold-400"><MessageCircle size={19} />Discuss on WhatsApp</a></div><div className="flex aspect-square items-center justify-center rounded-lg bg-white/5 text-gold-400"><Icon size={120} strokeWidth={1.2} /></div></div></div></header>

      <section className="px-5 py-20 lg:px-8"><div className="mx-auto grid max-w-7xl gap-14 lg:grid-cols-2"><div><p className="text-xs font-semibold uppercase tracking-[0.18em] text-gold-600">What is included</p><h2 className="mt-3 text-3xl font-bold text-navy-800">Complete support, clearly defined</h2><p className="mt-5 leading-8 text-navy-600">{service.short} Every engagement begins with a review of your goals, current position, timing, and risk requirements. We then agree a clear scope, responsibilities, reporting schedule, and measurable outcomes.</p><p className="mt-4 leading-8 text-navy-600">You work with a dedicated advisor supported by specialist teams. Recommendations are documented, important decisions remain transparent, and progress is communicated from onboarding through completion.</p></div><div className="grid gap-4 sm:grid-cols-2">{service.features.map((feature, index) => <div key={feature} className="rounded-lg border border-navy-100 bg-navy-50 p-5"><span className="flex h-9 w-9 items-center justify-center rounded-lg bg-navy-800 text-gold-400"><CheckCircle2 size={19} /></span><h3 className="mt-4 font-bold text-navy-800">{feature}</h3><p className="mt-2 text-sm leading-6 text-navy-500">Planned, coordinated, and reported by your PropHub service team.</p><span className="mt-4 block text-xs font-semibold text-gold-600">Stage {index + 1}</span></div>)}</div></div></section>

      <section className="bg-navy-50 px-5 py-20 lg:px-8"><div className="mx-auto max-w-7xl"><div className="max-w-2xl"><p className="text-xs font-semibold uppercase tracking-[0.18em] text-gold-600">Our process</p><h2 className="mt-3 text-3xl font-bold text-navy-800">How the engagement works</h2></div><div className="mt-10 grid gap-6 md:grid-cols-4">{['Discovery and assessment', 'Strategy and clear scope', 'Delivery and coordination', 'Reporting and optimisation'].map((stage, index) => <div key={stage} className="border-t-2 border-gold-500 pt-5"><span className="text-sm font-bold text-gold-600">0{index + 1}</span><h3 className="mt-3 font-bold text-navy-800">{stage}</h3><p className="mt-2 text-sm leading-6 text-navy-500">{index === 0 ? 'We understand your objectives, assets, constraints, and preferred timeline.' : index === 1 ? 'You receive a documented recommendation, deliverables, timeline, and fee.' : index === 2 ? 'Our specialists manage each agreed workstream and keep you informed.' : 'We measure results, share clear reports, and identify the next priorities.'}</p></div>)}</div></div></section>

      <section className="px-5 py-20 lg:px-8"><div className="mx-auto grid max-w-7xl gap-10 rounded-lg bg-navy-800 p-8 text-white md:grid-cols-[1fr_auto] md:items-center md:p-12"><div><div className="flex items-center gap-2 text-gold-400"><ShieldCheck size={22} /><span className="text-sm font-semibold">Transparent consultation</span></div><h2 className="mt-4 text-3xl font-bold">Is {service.title.toLowerCase()} right for you?</h2><p className="mt-3 max-w-2xl leading-7 text-navy-200">Tell us what you are trying to achieve. We will explain the recommended scope, expected timeline, information required, and fees before you commit.</p></div><Link to="/contact" className="inline-flex items-center justify-center gap-2 rounded-lg bg-gold-500 px-6 py-3.5 font-semibold text-navy-950">Book consultation <ArrowRight size={18} /></Link></div></section>

      <section className="px-5 pt-10 lg:px-8"><div className="mx-auto max-w-7xl"><h2 className="text-3xl font-bold text-navy-800">Explore other services</h2><div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{related.map((item, index) => <ServiceCard key={item.id} service={item} index={index} />)}</div></div></section>
    </main>
  );
}

function MissingService() {
  return <main className="min-h-screen bg-navy-50 px-5 pb-24 pt-40 text-center"><h1 className="text-3xl font-bold text-navy-800">Service not found</h1><p className="mt-3 text-navy-500">The requested service is unavailable.</p><Link to="/services" className="mt-7 inline-flex items-center gap-2 rounded-lg bg-navy-800 px-6 py-3 font-semibold text-white"><ArrowLeft size={17} />Back to services</Link></main>;
}
