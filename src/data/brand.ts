export const BRAND = {
  name: 'Thiru Foods',
  legalEntity: 'Meythamil Naturals Private Limited',
  tagline: 'Goodness in Every Grain.',
  subTagline: 'Traditional millet foods, thoughtfully crafted for modern kitchens.',
  logo: `${import.meta.env.BASE_URL}images/brand/thiru-foods-logo.webp`,
  website: 'https://thirufoods.in/',
  email: 'thirufoodsofficial@gmail.com',
  phone: '+91 9842045026',
  phoneRaw: '9842045026',
  address: 'No. 194, Labour Colony 1st Street, Guindy, Chennai, Tamil Nadu – 600032, India',
  hours: [
    { days: 'Monday – Saturday', time: '10:00 AM – 7:00 PM' },
    { days: 'Sunday', time: '10:00 AM – 2:00 PM' },
  ],
  story: {
    intro:
      'At Thiru Foods, we believe healthy eating should be simple, delicious, and part of every home. Based in Chennai, we specialize in Easy-to-Cook Millet Products that bring the timeless goodness of traditional millets into today’s busy kitchens.',
    craft:
      'Our range — from hearty Little Millet Ghee Cashew Pongal Mix to nourishing Beetroot & Carrot Millet Malt and crisp Multi-Millet Dosa Mixes — is made with 100% natural ingredients, completely gluten-free and chemical-free. Every pack is crafted to combine health, taste, and convenience, so families can enjoy wholesome meals without compromise.',
    closing:
      'With Thiru Foods, eating right isn’t a challenge — it’s a way of life. We’re here to make every meal both nutritious and satisfying, while helping you rediscover the power of millets.',
  },
  pillars: [
    {
      title: '100% Natural Ingredients',
      description: 'Crafted from traditional millets, dals, spices, and natural vegetables without artificial preservatives or chemicals.',
    },
    {
      title: 'Naturally Gluten-Free',
      description: 'Millet-forward formulations designed for everyday family meals across all age groups.',
    },
    {
      title: 'Easy-to-Cook Convenience',
      description: 'Thoughtfully prepared mixes that turn traditional South Indian recipes into quick modern-kitchen staples.',
    },
    {
      title: 'Crafted in Chennai',
      description: 'Produced and packed by Meythamil Naturals Private Limited with a focus on quality and authentic taste.',
    },
  ],
  policies: {
    shipping:
      'Orders placed with Thiru Foods are dispatched through reliable courier partners across serviceable locations in India. Dispatch timelines, applicable shipping charges, and tracking updates are shared once an order is confirmed and shipped.',
    returns:
      'Because Thiru Foods deals in consumable food mixes, cancellations are accepted prior to dispatch. For damaged, defective, or incorrect packages received upon delivery, please contact our support team promptly with your order details and photographs so we can assist.',
    privacy:
      'Meythamil Naturals Private Limited collects only the customer details needed for order fulfillment, delivery coordination, and support inquiries, and protects your personal information in accordance with our Privacy Policy.',
  },
} as const;
