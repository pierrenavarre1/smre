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
    ];
  }
};

export default withBotId(nextConfig);
