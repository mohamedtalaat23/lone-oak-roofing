// Replace these sample details and the local artwork when adapting the demo.
export const company = {
  brand: 'Lone Oak',
  trade: 'Roofing',
  get name() {
    return this.brand + ' ' + this.trade
  },
  city: 'Austin',
  region: 'Central Texas',
  state: 'TX',
  phone: '(512) 555-0148',
  get tel() {
    return 'tel:+1' + this.phone.replace(/\D/g, '')
  },
  areas: [
    'Austin',
    'Round Rock',
    'Cedar Park',
    'Georgetown',
    'Leander',
    'Pflugerville',
    'Lakeway',
    'Dripping Springs',
    'Buda',
    'Kyle',
    'Bee Cave',
    'Hutto',
  ],
  headline: ['Texas tough.', 'Built to last'],
  get intro() {
    return (
      'Roof replacement, repair, and storm restoration for ' + this.region + ' homes and businesses.'
    )
  },
  projects: [
    {
      id: 'brick',
      name: 'Architectural shingles',
      city: 'Round Rock',
      before: 'Weathered brown shingles on a brick ranch',
      after: 'New charcoal shingles on the same brick ranch',
    },
    {
      id: 'farm',
      name: 'Standing seam metal',
      city: 'Dripping Springs',
      before: 'Faded shingles above a farmhouse porch',
      after: 'Graphite metal roof above the same porch',
    },
  ],
  services: [
    {
      name: 'Roof Replacement',
      photo: 'ridge',
      text: 'Compare architectural shingles and standing seam metal. Your estimate covers tear-off, underlayment, flashing, ventilation, and cleanup.',
    },
    {
      name: 'Roof Repair',
      photo: 'crew',
      text: 'A ceiling stain can start several feet from the leak. We trace the water to its source, then repair damaged shingles, flashing, or pipe boots.',
    },
    {
      name: 'Storm Damage Repair',
      photo: 'storm',
      text: 'After hail or high winds, we photograph damaged areas, explain temporary protection options, and outline what needs to be restored.',
    },
    {
      name: 'Roof Inspections',
      photo: 'inspector',
      text: 'Get a photo walkthrough of your roof, from the ridges and valleys to the vents. We flag urgent issues and point out what can wait.',
    },
    {
      name: 'Commercial Roofing',
      photo: 'commercial',
      text: 'Plan repairs, maintenance, or replacement for a low-slope roof. We coordinate access and staging around your business hours.',
    },
  ],
  examples: [
    {
      quote:
        'I could see exactly where the leak started. They walked me through the photos and explained why a repair was enough.',
      by: 'Jamie R.',
      city: 'Cedar Park',
      service: 'Roof repair',
    },
    {
      quote:
        'The estimate broke down the two materials we were considering. That made it much easier to choose a roof for our home.',
      by: 'Alex M.',
      city: 'Austin',
      service: 'Roof replacement',
    },
  ],
}

export const links = [
  ['Services', '#services'],
  ['Our Work', '#work'],
  ['About Us', '#about'],
  ['Service Areas', '#areas'],
  ['FAQs', '#faq'],
]
