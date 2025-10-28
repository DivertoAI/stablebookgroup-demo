import { KnowledgeBaseItem } from './types';

export const knowledgeBase: KnowledgeBaseItem[] = [
  // DISTRIBUTION
  {
    question: 'What distribution services do you offer?',
    answer: 'We provide comprehensive distribution services including retail partnerships with bookstores and online retailers across North America and internationally, warehouse and fulfillment services, sales representation, returns processing, and detailed royalty reporting.',
    category: 'distribution'
  },
  {
    question: 'What territories do you cover?',
    answer: 'We distribute throughout North America (US and Canada) and have international partnerships covering Europe, Asia-Pacific, Latin America, and other key markets. Our network includes both physical bookstores and online retailers.',
    category: 'distribution'
  },
  {
    question: 'How does the distribution process work?',
    answer: 'Publishers send us their inventory, we store it in our warehouses, fulfill orders from retailers, manage returns, and provide regular sales reporting and royalty statements. We handle all logistics and retailer relationships.',
    category: 'distribution'
  },
  {
    question: 'Do you distribute digital books?',
    answer: 'Yes, we handle both physical and digital distribution. Our digital distribution includes major platforms like Amazon Kindle, Apple Books, Barnes & Noble Nook, and other e-book retailers globally.',
    category: 'distribution'
  },
  {
    question: 'What is your minimum catalog size?',
    answer: 'We typically work with publishers who have at least 3-5 active titles, though we evaluate each situation individually. For smaller catalogs with strong potential, we can sometimes make exceptions.',
    category: 'distribution'
  },

  // FOREIGN RIGHTS
  {
    question: 'What are foreign rights?',
    answer: 'Foreign rights refer to the licensing of translation and publishing rights to publishers in other countries and languages. We help you sell these rights to international publishers, generating additional revenue from your titles.',
    category: 'foreign-rights'
  },
  {
    question: 'What languages and territories do you cover for foreign rights?',
    answer: 'We have relationships with publishers in 20+ languages including Spanish, French, German, Italian, Japanese, Korean, Chinese, Portuguese, Russian, and many others. We cover all major international markets.',
    category: 'foreign-rights'
  },
  {
    question: 'How does foreign rights licensing work?',
    answer: 'We represent your titles at international book fairs, pitch to foreign publishers, negotiate contracts, and manage the licensing process. Foreign publishers pay advances and royalties for the right to translate and publish your books in their territories.',
    category: 'foreign-rights'
  },
  {
    question: 'What are typical foreign rights deals?',
    answer: 'Deals vary widely but typically include an advance payment and ongoing royalties (usually 8-10% of the foreign publisher\'s net receipts). We handle all negotiations and contract management on your behalf.',
    category: 'foreign-rights'
  },
  {
    question: 'How long does it take to sell foreign rights?',
    answer: 'It varies significantly by title and market. Some books sell within months, while others may take 1-2 years. We actively pitch your titles at major international book fairs (Frankfurt, London, Bologna) and throughout the year.',
    category: 'foreign-rights'
  },

  // PRODUCTION
  {
    question: 'What production services do you offer?',
    answer: 'We offer complete book production including cover design, interior layout and typesetting, file preparation for printing, both offset printing for large runs (1000+ copies) and print-on-demand for backlist titles, and quality control throughout the process.',
    category: 'production'
  },
  {
    question: 'What is the difference between offset printing and print-on-demand?',
    answer: 'Offset printing is cost-effective for large quantities (1000+ copies) with 3-4 week turnaround. Print-on-demand (POD) is ideal for backlist titles and smaller quantities, with 5-7 day turnaround but higher per-unit costs. We help you choose the right option for each title.',
    category: 'production'
  },
  {
    question: 'What is your typical production timeline?',
    answer: 'For offset printing: 3-4 weeks from final files to delivery. For print-on-demand: 5-7 days. Design services (cover and interior) typically take 2-3 weeks depending on complexity and revision rounds.',
    category: 'production'
  },
  {
    question: 'Do you handle cover design?',
    answer: 'Yes, our design team creates professional cover designs that work for both print and digital formats. We provide multiple concepts, revisions, and deliver print-ready files that meet all retailer specifications.',
    category: 'production'
  },
  {
    question: 'What file formats do you accept?',
    answer: 'We accept manuscripts in Microsoft Word, Google Docs, or InDesign. For covers, we work with Adobe Photoshop, Illustrator, or InDesign. We handle all file preparation and conversion for printing and distribution.',
    category: 'production'
  },

  // FULFILLMENT
  {
    question: 'How does fulfillment work?',
    answer: 'We receive your printed books at our warehouse facilities, store them securely, pick and pack orders as they come in from retailers or direct customers, ship using the most cost-effective methods, and manage all returns processing.',
    category: 'fulfillment'
  },
  {
    question: 'Where are your warehouses located?',
    answer: 'We have warehouse facilities strategically located in the United States to enable efficient distribution across North America. Additional locations are available for international distribution as needed.',
    category: 'fulfillment'
  },
  {
    question: 'How do you handle returns?',
    answer: 'We process all returns from retailers, inspect condition, update inventory, and provide regular returns reporting. Standard industry terms allow bookstores to return unsold inventory, and we manage this entire process on your behalf.',
    category: 'fulfillment'
  },
  {
    question: 'What are your warehousing fees?',
    answer: 'Warehousing fees vary based on inventory volume and storage duration. Our team can provide a detailed quote based on your specific needs during a consultation. We offer competitive rates aligned with industry standards.',
    category: 'fulfillment'
  },

  // GENERAL
  {
    question: 'What types of publishers do you work with?',
    answer: 'We work with independent publishers, university presses, literary publishers, and niche publishers across all genres including fiction, non-fiction, academic, children\'s books, and more. We also work with literary agents representing multiple publishers.',
    category: 'general'
  },
  {
    question: 'What are your fees?',
    answer: 'Our fees vary based on the specific services you need and the size of your catalog. We offer customized packages for distribution, foreign rights, production, and fulfillment. Our team can provide detailed pricing during a consultation call.',
    category: 'general'
  },
  {
    question: 'How long are your contracts?',
    answer: 'Standard distribution agreements are typically 3-year terms with provisions for renewal. We believe in building long-term partnerships with our publishers. Specific terms can be discussed during our consultation.',
    category: 'general'
  },
  {
    question: 'Do you work with self-published authors?',
    answer: 'We primarily work with established publishers rather than individual authors. However, we sometimes work with authors who have publishing rights to multiple successful titles. For self-published authors with 1-2 books, we recommend IngramSpark or similar services.',
    category: 'general'
  },
  {
    question: 'How do I get started?',
    answer: 'The best way to start is to schedule a consultation call with our team. We\'ll discuss your specific needs, catalog details, and goals, then provide a customized proposal for services. You can book a call right here through this chat.',
    category: 'general'
  },
  {
    question: 'Do you offer marketing and publicity services?',
    answer: 'While our core focus is distribution, foreign rights, and production, we do provide sales representation and support for your marketing efforts. For dedicated marketing and publicity services, we can recommend trusted partners in the industry.',
    category: 'general'
  },
  {
    question: 'What reporting do you provide?',
    answer: 'We provide detailed monthly sales reports showing unit sales by title and retailer, inventory levels, returns data, and royalty statements. You\'ll have access to an online portal with real-time reporting on your catalog performance.',
    category: 'general'
  },
  {
    question: 'Can you help with ISBN and copyright registration?',
    answer: 'We can guide you through the ISBN acquisition process and provide information on copyright registration, though publishers typically handle these directly. We ensure all your titles meet industry standards for distribution.',
    category: 'general'
  }
];

export function searchKnowledgeBase(query: string): KnowledgeBaseItem[] {
  const lowerQuery = query.toLowerCase();
  return knowledgeBase.filter(item =>
    item.question.toLowerCase().includes(lowerQuery) ||
    item.answer.toLowerCase().includes(lowerQuery)
  );
}
