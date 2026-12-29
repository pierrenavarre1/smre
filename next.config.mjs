import { withBotId } from 'botid/next/config';

/** @type {import('next').NextConfig} */
const nextConfig = {
  poweredByHeader: false,
  images: {
    remotePatterns: [
      { protocol: 'https', hostname: 'images.unsplash.com' },
      { protocol: 'https', hostname: 's3.amazonaws.com' },
      { protocol: 'https', hostname: 'images.homes.com' },
      { protocol: 'https', hostname: 'imagescdn.homes.com' },
      { protocol: 'https', hostname: 'imagecdn.realty.com' }
    ]
  },
  async redirects() {
    return [
      {
        source: '/real-estate-blog/home-inspection-tips-every-buyer-and-seller-should-know',
        destination: '/real-estate-blog/what-is-due-diligence-when-buying-a-home-and-why-its-so-important',
        permanent: true
      },
      {
        source: '/real-estate-blog/how-property-lines-and-easements-affect-home-purchases',
        destination: '/guides/buying-land-pottawatomie-county',
        permanent: true
      },
      {
        source: '/real-estate-blog/what-the-nar-settlement-means-for-buyers-and-sellers-an-informative-guide',
        destination: '/real-estate-blog/the-real-estate-commission-a-detailed-explanation',
        permanent: true
      },
      {
        source: '/real-estate-blog/how-to-stage-your-home-for-each-season',
        destination: '/guides/home-selling-process-step-by-step',
        permanent: true
      },
      {
        source: '/real-estate-blog/open-house-how-to-prepare-your-home-for-the-big-day',
        destination: '/guides/home-selling-process-step-by-step',
        permanent: true
      },
      {
        source: '/real-estate-blog/how-to-stage-your-home-to-sell-this-spring-checklist-inside',
        destination: '/guides/home-selling-process-step-by-step',
        permanent: true
      },
      {
        source: '/real-estate-blog/netting-the-most-when-selling-your-home-matters-more-than-getting-the-highest-price',
        destination: '/guides/selling-home-st-marys',
        permanent: true
      }
    ,
      {
        source: '/real-estate-blog/how-much-payment-assistance-can-i-get-with-a-usda-direct-home-loan',
        destination: '/real-estate-blog/usda-direct-loan-payment-assistance-pottawatomie-county',
        permanent: true
      },
      {
        source: '/real-estate-blog/how-to-prepare-for-an-open-house',
        destination: '/guides/home-selling-process-step-by-step',
        permanent: true
      },
      {
        source: '/real-estate-blog/your-spring-home-staging-checklist',
        destination: '/guides/home-selling-process-step-by-step',
        permanent: true
      },
      {
        source: '/real-estate-blog/9-home-inspection-tips-for-buyers-and-sellers',
        destination: '/real-estate-blog/what-is-due-diligence-when-buying-a-home-and-why-its-so-important',
        permanent: true
      },
      {
        source: '/real-estate-blog/understanding-property-lines-and-easements',
        destination: '/guides/buying-land-pottawatomie-county',
        permanent: true
      },
      {
        source: '/real-estate-blog/getting-the-most-out-of-selling-your-home',
        destination: '/guides/selling-home-st-marys',
        permanent: true
      },
      {
        source: '/real-estate-blog/nar-settlement-explained-what-homebuyers-and-sellers-need-to-know',
        destination: '/real-estate-blog/the-real-estate-commission-a-detailed-explanation',
        permanent: true
      },
      {
        source: '/real-estate-blog/how-to-buy-a-home-on-a-limited-budget',
        destination: '/guides/first-time-home-buyer-northeast-kansas',
        permanent: true
      },
      {
        source: '/real-estate-blog/preparing-for-the-2025-real-estate-market-trends-to-watch',
        destination: '/guides/st-marys-housing-market',
        permanent: true
      },
      {
        source: '/real-estate-blog/whats-driving-real-estate-prices-in-2025',
        destination: '/guides/st-marys-housing-market',
        permanent: true
      },
      {
        source: '/real-estate-blog/price-drops-and-bidding-wars-navigating-todays-market',
        destination: '/guides/st-marys-housing-market',
        permanent: true
      },
      {
        source: '/real-estate-blog/2026-housing-market-trends-to-watch',
        destination: '/guides/st-marys-housing-market',
        permanent: true
      },
      {
        source: '/real-estate-blog/buyers-market-vs-sellers-market-explained',
        destination: '/guides/st-marys-housing-market',
        permanent: true
      },
      {
        source: '/real-estate-blog/cash-is-king-in-todays-housing-market',
        destination: '/guides/st-marys-housing-market',
        permanent: true
      },
      {
        source: '/real-estate-blog/monthly-payment-vs-total-payment-explained',
        destination: '/guides/first-time-home-buyer-northeast-kansas',
        permanent: true
      },
      {
        source: '/listing/60321964/1207-poyntz-avenue-102-manhattan-ks-66502',
        destination: '/listings/1207-poyntz-avenue-manhattan-ks',
        permanent: true
      },
      {
        source: '/listing/67499825/4225-se-truman-ave-topeka-ks-66609',
        destination: '/listings?city=Topeka',
        permanent: true
      },
      {
        source: '/listing/71302609/16037-us-24-hwy-rossville-ks-66533',
        destination: '/listings?city=Rossville',
        permanent: true
      },
      {
        source: '/listing/87045640/604-maple-st-wamego-ks-66547',
        destination: '/listings?city=Wamego',
        permanent: true
      },
      {
        source: '/real-estate-blog/the-3-most-important-real-estate-documents-youll-sign',
        destination: '/real-estate-blog/three-most-important-real-estate-documents-kansas',
        permanent: true
      },
      {
        source: '/real-estate-blog/downsizing-homes-for-buyers-and-sellers',
        destination: '/real-estate-blog/downsizing-in-st-marys-and-wamego',
        permanent: true
      },
      {
        source: '/real-estate-blog/baby-boomer-housing-trends-aging-in-place',
        destination: '/real-estate-blog/downsizing-in-st-marys-and-wamego',
        permanent: true
      },
      {
        source: '/real-estate-blog/downsizing-tips-for-empty-nesters',
        destination: '/real-estate-blog/downsizing-in-st-marys-and-wamego',
        permanent: true
      },
      {
        source: '/real-estate-blog/capital-gains-taxes-when-selling-your-home',
        destination: '/real-estate-blog/downsizing-in-st-marys-and-wamego',
        permanent: true
      },
      {
        source: '/real-estate-blog/investing-in-real-estate',
        destination: '/real-estate-blog/investing-in-real-estate-st-marys-wamego-manhattan',
        permanent: true
      },
      {
        source: '/real-estate-blog/real-estate-investor-tax-tips',
        destination: '/real-estate-blog/investing-in-real-estate-st-marys-wamego-manhattan',
        permanent: true
      },
      {
        source: '/real-estate-blog/how-to-spot-a-good-investment-property',
        destination: '/real-estate-blog/investing-in-real-estate-st-marys-wamego-manhattan',
        permanent: true
      },
      {
        source: '/real-estate-blog/1031-exchange-basics',
        destination: '/real-estate-blog/investing-in-real-estate-st-marys-wamego-manhattan',
        permanent: true
      },
      {
        source: '/real-estate-blog/heres-what-you-need-to-know-about-private-mortgage-insurance-pmi',
        destination: '/real-estate-blog/pmi-explained-when-it-applies-how-to-remove-it',
        permanent: true
      },
      {
        source: '/real-estate-blog/how-to-choose-the-right-neighborhood',
        destination: '/real-estate-blog/choosing-between-st-marys-wamego-rossville-silver-lake',
        permanent: true
      },
      {
        source: '/real-estate-blog/buying-a-new-build-new-construction-home-trends',
        destination: '/real-estate-blog/new-construction-building-a-home-pottawatomie-county',
        permanent: true
      },
      {
        source: '/real-estate-blog/veterans-guide-to-va-construction-loans',
        destination: '/real-estate-blog/new-construction-building-a-home-pottawatomie-county',
        permanent: true
      },
      { source: '/st-marys-homes-for-sale', destination: '/listings?city=St.%20Marys', permanent: true },
      { source: '/wamego-homes-for-sale', destination: '/listings?city=Wamego', permanent: true },
      { source: '/rossville-homes-for-sale', destination: '/listings?city=Rossville', permanent: true },
      { source: '/silver-lake-homes-for-sale', destination: '/listings?city=Silver%20Lake', permanent: true },
      { source: '/topeka-homes-for-sale', destination: '/listings?city=Topeka', permanent: true },
      { source: '/manhattan-homes-for-sale', destination: '/listings?city=Manhattan', permanent: true },
      { source: '/maple-hill-homes-for-sale', destination: '/listings', permanent: true },
      { source: '/emmett-homes-for-sale', destination: '/listings', permanent: true },
      { source: '/alma-homes-for-sale', destination: '/listings', permanent: true },
      { source: '/my-team', destination: '/agents', permanent: true },
      { source: '/my-team/:agent', destination: '/agents', permanent: true },
      { source: '/home-value-analysis', destination: '/valuation', permanent: true },
      { source: '/thinking-about-selling', destination: '/valuation', permanent: true },
      { source: '/home-selling-system', destination: '/valuation', permanent: true },
      { source: '/guide-to-buying-a-home', destination: '/guides', permanent: true },
      { source: '/advanced-search', destination: '/listings', permanent: true },
      { source: '/map-search', destination: '/listings', permanent: true },
      { source: '/rentals', destination: '/listings', permanent: true },
      { source: '/1/post/:path*', destination: '/listings', permanent: true },
      {
        source: "/real-estate-blog/investing-in-real-estate-what-you-should-to-know",
        destination: "/real-estate-blog/investing-in-real-estate-st-marys-wamego-manhattan",
        permanent: true
      },
      {
        source: "/real-estate-blog/shopping-for-a-home-pay-attention-to-the-neighborhood",
        destination: "/real-estate-blog/choosing-between-st-marys-wamego-rossville-silver-lake",
        permanent: true
      },
      {
        source: "/real-estate-blog/downsizing-homes-for-buyers-and-sellers-smart-tips-for-a-smooth-transition",
        destination: "/real-estate-blog/downsizing-in-st-marys-and-wamego",
        permanent: true
      },
      {
        source: "/real-estate-blog/2024-exterior-house-trends-you-should-know",
        destination: "/guides/home-selling-process-step-by-step",
        permanent: true
      },
      {
        source: "/real-estate-blog/buying-a-new-build-new-construction-home-trends-shaping-todays-market",
        destination: "/real-estate-blog/new-construction-building-a-home-pottawatomie-county",
        permanent: true
      },
      {
        source: "/real-estate-blog/concerned-about-home-security-what-to-look-for-when-buying-a-home",
        destination: "/real-estate-blog/what-is-due-diligence-when-buying-a-home-and-why-its-so-important",
        permanent: true
      },
      {
        source: "/real-estate-blog/eco-friendly-homes-a-guide-to-sustainable-living",
        destination: "/real-estate-blog/the-importance-of-indoor-air-quality-how-to-keep-your-home-healthy-and-eco-friendly",
        permanent: true
      },
      {
        source: "/real-estate-blog/make-smart-home-decisions-before-you-renovate-rent-refinance-or-sell-read-this",
        destination: "/valuation",
        permanent: true
      },
      {
        source: "/real-estate-blog/5-things-to-look-for-when-buying-a-new-built-in-dishwasher",
        destination: "/real-estate-blog",
        permanent: true
      },
      {
        source: "/real-estate-blog/diy-clean-out-that-dryer-vent",
        destination: "/real-estate-blog/the-importance-of-indoor-air-quality-how-to-keep-your-home-healthy-and-eco-friendly",
        permanent: true
      },
      {
        source: "/real-estate-blog/how-to-make-a-small-space-feel-bigger-during-the-holidays",
        destination: "/guides/home-selling-process-step-by-step",
        permanent: true
      },
      {
        source: "/real-estate-blog/preparing-for-2025-how-to-navigate-the-shifting-real-estate-market",
        destination: "/guides/st-marys-housing-market",
        permanent: true
      },
      {
        source: "/real-estate-blog/the-right-order-to-make-home-decisions",
        destination: "/guides/first-time-home-buyer-northeast-kansas",
        permanent: true
      },
      {
        source: "/real-estate-blog/top-tax-tips-for-real-estate-investors-before-year-end",
        destination: "/real-estate-blog/investing-in-real-estate-st-marys-wamego-manhattan",
        permanent: true
      },
      {
        source: "/real-estate-blog/using-light-and-space-to-your-advantage-in-summer-listings",
        destination: "/guides/home-selling-process-step-by-step",
        permanent: true
      },
      {
        source: "/real-estate-blog/whats-really-driving-todays-real-estate-prices",
        destination: "/guides/st-marys-housing-market",
        permanent: true
      },
      {
        source: "/real-estate-blog/dear-baby-boomer-aging-in-your-current-place-may-not-be-such-a-great-idea",
        destination: "/real-estate-blog/downsizing-in-st-marys-and-wamego",
        permanent: true
      },
      {
        source: "/real-estate-blog/the-monthly-payment-is-not-the-whole-payment",
        destination: "/guides/first-time-home-buyer-northeast-kansas",
        permanent: true
      },
      {
        source: "/real-estate-blog/eco-friendly-yard-ideas-for-a-greener-summer",
        destination: "/guides/buying-acreage-near-st-marys",
        permanent: true
      },
      {
        source: "/real-estate-blog/how-to-buy-a-home-with-a-limited-budget-in-an-expensive-market",
        destination: "/guides/first-time-home-buyer-northeast-kansas",
        permanent: true
      },
      {
        source: "/real-estate-blog/interior-design-trends-for-2025-make-your-home-stand-out",
        destination: "/guides/home-selling-process-step-by-step",
        permanent: true
      },
      {
        source: "/real-estate-blog/its-storm-season-protect-yourself-and-your-home-from-lightning-strikes",
        destination: "/real-estate-blog/what-is-due-diligence-when-buying-a-home-and-why-its-so-important",
        permanent: true
      },
      {
        source: "/real-estate-blog/price-drops-bidding-wars-and-mortgage-rate-madness-whats-really-happening-this-fall",
        destination: "/guides/st-marys-housing-market",
        permanent: true
      },
      {
        source: "/real-estate-blog/the-pros-and-cons-of-gas-vs-electric-ranges-and-the-best-time-to-buy-them",
        destination: "/real-estate-blog/the-importance-of-indoor-air-quality-how-to-keep-your-home-healthy-and-eco-friendly",
        permanent: true
      },
      {
        source: "/real-estate-blog/how-to-spot-a-bad-real-estate-deal-before-its-too-late",
        destination: "/real-estate-blog/what-is-due-diligence-when-buying-a-home-and-why-its-so-important",
        permanent: true
      },
      {
        source: "/real-estate-blog/the-pros-and-cons-of-adjustable-rate-mortgages",
        destination: "/real-estate-blog/smart-strategies-to-save-for-a-down-payment-on-your-dream-home",
        permanent: true
      },
      {
        source: "/real-estate-blog/2026-housing-market-trends-for-buyers-and-sellers-what-you-need-to-know",
        destination: "/guides/st-marys-housing-market",
        permanent: true
      },
      {
        source: "/real-estate-blog/hey-veterans-learn-all-about-the-va-construction-loan",
        destination: "/real-estate-blog/new-construction-building-a-home-pottawatomie-county",
        permanent: true
      },
      {
        source: "/real-estate-blog/how-to-spot-an-investment-property",
        destination: "/real-estate-blog/investing-in-real-estate-st-marys-wamego-manhattan",
        permanent: true
      },
      {
        source: "/real-estate-blog/mixed-use-developments-the-future-of-live-work-and-play-spaces",
        destination: "/real-estate-blog/investing-in-real-estate-st-marys-wamego-manhattan",
        permanent: true
      },
      {
        source: "/real-estate-blog/selling-your-home-how-higher-capital-gains-can-save-you-thousands",
        destination: "/real-estate-blog/downsizing-in-st-marys-and-wamego",
        permanent: true
      },
      {
        source: "/real-estate-blog/what-is-a-1031-exchange",
        destination: "/real-estate-blog/investing-in-real-estate-st-marys-wamego-manhattan",
        permanent: true
      },
      {
        source: "/real-estate-blog/what-to-expect-when-downsizing-tips-for-a-smooth-transition",
        destination: "/real-estate-blog/downsizing-in-st-marys-and-wamego",
        permanent: true
      },
      {
        source: "/real-estate-blog/whats-the-difference-between-a-buyers-and-sellers-market",
        destination: "/guides/st-marys-housing-market",
        permanent: true
      },
      {
        source: "/listing/86964009/17200-c-rd-delia-ks-66418",
        destination: "/listings",
        permanent: true
      },
      {
        source: "/real-estate-blog/cash-is-king-navigating-a-housing-market-dominated-by-cash-buyers",
        destination: "/guides/st-marys-housing-market",
        permanent: true
      },
      {
        source: "/real-estate-blog/sweat-equity-in-real-estate-what-it-is-and-how-it-works",
        destination: "/guides/first-time-home-buyer-northeast-kansas",
        permanent: true
      },
    ];
  }
};

export default withBotId(nextConfig);
