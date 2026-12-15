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
        destination: '/guides/first-time-home-buyer-northeast-kansas',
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
      }
    ];
  }
};

export default withBotId(nextConfig);
