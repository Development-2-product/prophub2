export interface BlogPost {
  id: number;
  title: string;
  excerpt: string;
  category: string;
  date: string;
  readTime: string;
  image: string;
  author: string;
  takeaways: string[];
  sections: { heading: string; paragraphs: string[] }[];
}

const entries = [
  ['Why 2026 Is a Pivotal Year for Cross-Border Property Investment', 'Interest rate cycles are turning, currency spreads are widening, and new residency-linked programmes are reshaping where smart capital is flowing.', 'Market Outlook', 'Aug 02, 2026', '8 min read', '7350894', 'PropHub Research'],
  ['The Hidden Costs of Self-Managing a Rental Portfolio', 'Most investors underestimate the time, legal exposure, and vacancy drag of running properties themselves. We break down the true cost.', 'Property Management', 'Jul 24, 2026', '6 min read', '8134821', 'Sarah Lin'],
  ['How to Stress-Test a Property Deal Before You Commit', 'A practical framework for modelling downside scenarios, vacancy shocks, and exit timing — so you only sign when the numbers work under pressure.', 'Investment Strategy', 'Jul 15, 2026', '10 min read', '1181738', 'James Whitfield'],
  ['Structuring Ownership: Holding Property Across Borders', 'From SPVs to family trusts, the structure you choose drives your tax, inheritance, and compliance outcome.', 'Legal & Compliance', 'Jul 03, 2026', '9 min read', '3861563', 'Adrian Rossi'],
  ['What a 96% Tenant Retention Rate Actually Takes', 'Retention is cheaper than acquisition — for tenants and for owners. We share the operational playbook that keeps occupancy above market.', 'Property Management', 'Jun 21, 2026', '5 min read', '9170385', 'Marcus Chen'],
  ['From Single Asset to Portfolio: A Scaling Playbook', 'Moving from one property to ten changes everything about financing, management, and risk. Here is the staged approach we use to scale.', 'Investment Strategy', 'Jun 09, 2026', '7 min read', '15629500', 'PropHub Advisory'],
] as const;

export const blogPosts: BlogPost[] = entries.map(([title, excerpt, category, date, readTime, imageId, author], index) => ({
  id: index + 1,
  title,
  excerpt,
  category,
  date,
  readTime,
  image: `https://images.pexels.com/photos/${imageId}/pexels-photo-${imageId}.jpeg?auto=compress&cs=tinysrgb&h=650&w=940`,
  author,
  takeaways: ['Review the assumptions behind the decision', 'Compare risks and costs before committing', 'Use local professional advice where required'],
  sections: [
    { heading: 'The decision context', paragraphs: [excerpt, 'A disciplined process combines reliable evidence, clear objectives, and an operating plan that can withstand changing conditions.'] },
    { heading: 'A practical framework', paragraphs: ['Compare the available options using realistic costs, timelines, and downside scenarios. Document the assumptions so they can be reviewed as conditions change.', 'The strongest decisions connect the numbers with the legal, technical, and operational realities of the asset.'] },
    { heading: 'What to do next', paragraphs: ['Define your thresholds, gather the required information, and obtain asset-specific advice before taking action.'] },
  ],
}));
