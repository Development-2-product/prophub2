import { Search, Building2, TrendingUp, ShieldCheck, Wrench, LineChart, FileText, Handshake, Home, type LucideIcon } from 'lucide-react';

export interface Service {
  id: number;
  icon: LucideIcon;
  title: string;
  short: string;
  description: string;
  features: string[];
}

export const services: Service[] = [
  { id: 1, icon: Search, title: 'Property Acquisition', short: 'Find the right asset with expert sourcing and due diligence.', description: 'Our acquisition team identifies off-market and on-market opportunities that match your strategy, then negotiates the best terms and manages the entire purchase process end to end.', features: ['Off-market sourcing', 'Due diligence', 'Price negotiation', 'Legal coordination'] },
  { id: 2, icon: Building2, title: 'Property Management', short: 'Hands-off management for your residential and commercial portfolio.', description: 'From tenant sourcing to maintenance and rent collection, we handle the day-to-day so your assets perform effortlessly while you stay informed through a dedicated client portal.', features: ['Tenant sourcing', 'Rent collection', '24/7 maintenance', 'Full reporting'] },
  { id: 3, icon: TrendingUp, title: 'Investment Advisory', short: 'Data-driven advice on where and when to deploy your capital.', description: 'We build and refine investment strategies using market intelligence, yield modelling, and risk analysis — helping you allocate capital across geographies and asset classes with confidence.', features: ['Market intelligence', 'Yield modelling', 'Risk analysis', 'Portfolio strategy'] },
  { id: 4, icon: ShieldCheck, title: 'Asset Protection', short: 'Structuring and insurance to safeguard your wealth.', description: 'We help you structure ownership correctly, secure the right insurance, and put governance in place so your property wealth is protected for the long term.', features: ['Ownership structuring', 'Insurance review', 'Compliance', 'Governance setup'] },
  { id: 5, icon: Wrench, title: 'Maintenance & Renovation', short: 'Preserve and enhance value with trusted contractors.', description: 'Our vetted contractor network handles everything from routine maintenance to full renovations — delivering quality work, transparent pricing, and minimal disruption to occupants.', features: ['Vetted contractors', 'Preventative maintenance', 'Renovation management', 'Quality control'] },
  { id: 6, icon: LineChart, title: 'Portfolio Performance', short: 'Track yields, occupancy, and appreciation in real time.', description: 'A live performance dashboard consolidates every property in your portfolio — rent, occupancy, expenses, and appreciation — so you always know exactly how your assets are performing.', features: ['Live dashboards', 'Yield tracking', 'Expense reporting', 'Benchmarking'] },
  { id: 7, icon: FileText, title: 'Legal & Compliance', short: 'Stay compliant across every jurisdiction you invest in.', description: 'Our legal partners ensure every transaction, tenancy, and holding structure meets local regulations — keeping your portfolio clean, compliant, and audit-ready.', features: ['Tenancy agreements', 'Regulatory review', 'Tax structuring', 'Audit support'] },
  { id: 8, icon: Handshake, title: 'Tenant Relations', short: 'Happy tenants mean stable income and lower turnover.', description: 'We manage the full tenant relationship — onboarding, communication, renewals, and dispute resolution — to maximise retention and protect your rental income.', features: ['Onboarding', 'Renewal management', 'Dispute resolution', 'Satisfaction tracking'] },
];

export const quickServices = [
  { icon: Search, label: 'Acquisition', desc: 'Source the right assets' },
  { icon: Home, label: 'Management', desc: 'Hands-off operations' },
  { icon: TrendingUp, label: 'Advisory', desc: 'Data-driven strategy' },
  { icon: ShieldCheck, label: 'Protection', desc: 'Safeguard your wealth' },
];

export const stats = [
  { value: '₹19,920 Cr+', label: 'Assets Under Management' },
  { value: '1,800+', label: 'Properties Managed' },
  { value: '96%', label: 'Client Retention Rate' },
  { value: '22', label: 'Global Markets' },
];

export const steps = [
  { icon: Search, title: 'Consult & Discover', desc: 'We start with a free consultation to understand your goals, timeline, and risk appetite.' },
  { icon: LineChart, title: 'Strategy & Planning', desc: 'We craft a tailored property strategy with clear financial modelling and market analysis.' },
  { icon: Building2, title: 'Acquire & Onboard', desc: 'We source, negotiate, and acquire — then onboard the asset into our management platform.' },
  { icon: TrendingUp, title: 'Manage & Grow', desc: 'We manage operations and actively review performance to optimise returns over time.' },
];

export const whyChooseUs = [
  { icon: ShieldCheck, title: 'Trusted Expertise', desc: 'Two decades of cross-market experience guiding acquisition, management, and exit decisions.' },
  { icon: TrendingUp, title: 'Performance First', desc: 'Every recommendation is backed by data, yield modelling, and a clear return rationale.' },
  { icon: Handshake, title: 'Client-Centric', desc: 'A dedicated advisor and a transparent portal keep you informed and in control at all times.' },
  { icon: Building2, title: 'End-to-End Service', desc: 'One partner from discovery to disposal — acquisition, management, legal, and compliance.' },
];
