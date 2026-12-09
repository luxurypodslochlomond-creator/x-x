import { RECORD_COVER_SCREEN, IMAGES } from '@/components/climate/categoryImages';

// Editorial summaries, not endorsements. Images are illustrations, not evidence.
export const PRINCIPLE_SOURCES = [
  {
    id: 'source-climate', title: 'The harm is not shared equally.', label: 'IPCC · Synthesis Report · 2023 · A.1–A.2',
    body: 'The IPCC concludes that human activities, principally greenhouse-gas emissions, have unequivocally caused global warming. Vulnerable communities that contributed least are disproportionately affected.',
    limit: 'A global assessment. It does not attribute every disaster to climate change, or every emission to digital technology.',
    href: 'https://www.ipcc.ch/report/ar6/syr/resources/spm-headline-statements/',
    image: RECORD_COVER_SCREEN, alt: 'The record’s painting of the living Earth beneath its atmosphere',
  },
  {
    id: 'source-data', title: 'People became an input to a business model.', label: 'US Federal Trade Commission · staff report · 19 September 2024',
    body: 'An inquiry into nine social-media and video-streaming companies found extensive collection and monetisation of personal information, inadequate safeguards, and business incentives in tension with privacy.',
    limit: 'Findings about the companies and practices examined, not proof that every service behaves identically today.',
    href: 'https://www.ftc.gov/reports/look-behind-screens-examining-data-practices-social-media-video-streaming-services',
    image: 'https://media.base44.com/images/public/6889f31e76713b9cd47e043c/d841bf52c99e1d926b55313720cdc453_generated_image.png',
    alt: 'Paper-cut illustration of a whole person standing apart from an inventory grid',
  },
  {
    id: 'source-ranking', title: 'A reaction is not the same as agreement.', label: 'Milli et al. · PNAS Nexus · March 2025',
    body: 'An audit found that engagement-based ranking amplified emotionally charged, out-group-hostile political content compared with a reverse-chronological timeline. Participants did not prefer the political posts selected by the algorithm.',
    limit: 'One platform, 806 participants, data collected in February 2023. Not a finding about all algorithms or all content.',
    href: 'https://academic.oup.com/pnasnexus/article/4/3/pgaf062/8052060',
    image: 'https://media.base44.com/images/public/6889f31e76713b9cd47e043c/1d4e555641095e9aea448e87ca6df6bc_generated_image.png',
    alt: 'Printmaking illustration of small speech shapes being amplified by a funnel',
  },
  {
    id: 'source-energy', title: 'Our tools have a physical cost, too.', label: 'International Energy Agency · Key Questions on Energy and AI · 2026',
    body: 'The IEA reports that global data-centre electricity demand grew 17% in 2025. Its central projection roughly doubles consumption from 485 TWh in 2025 to 950 TWh in 2030.',
    limit: 'All data centres, not AI alone. A projection is not an outcome; electricity use is not the same as emissions. This record has no measured footprint.',
    href: 'https://www.iea.org/reports/key-questions-on-energy-and-ai/executive-summary',
    image: 'https://media.base44.com/images/public/6889f31e76713b9cd47e043c/fe219e16c4118f8af4389550ece52887_generated_image.png',
    alt: 'Woodcut illustration of a server connected to a physical electricity socket and the ground',
  },
  {
    id: 'source-future', title: 'Less harm is still possible.', label: 'IPCC · Synthesis Report · 2023 · B.1, C.1–C.3',
    body: 'Every increment of warming increases hazards. Deep, rapid and sustained emissions reductions and accelerated adaptation would reduce future losses and damages. Choices made this decade have consequences for thousands of years.',
    limit: 'Evidence for collective action, not evidence that reading or building this website has reduced emissions.',
    href: 'https://www.ipcc.ch/report/ar6/syr/resources/spm-headline-statements/',
    image: IMAGES.mangroves, alt: 'Illustration made for the record of mangroves at the meeting of land and water',
  },
];