export type StoreCategorySlug =
  | 'dosa-mixes'
  | 'breakfast-nutrition'
  | 'noodles-pasta'
  | 'traditional-mixes'
  | 'combo-packs';

export interface Product {
  id: number;
  slug: string;
  name: string;
  fullName: string;
  weight: string;
  price: number;
  regularPrice: number;
  discountPercent: number;
  inStock: boolean;
  category: StoreCategorySlug;
  tags: string[];
  isCombo: boolean;
  shortDescription: string;
  description: string[];
  highlights: string[];
  ingredients: string[];
  preparation: string[];
  comboItems: string[];
  image: string;
  gallery: string[];
  transparentImage?: string | null;
  backTransparentImage?: string | null;
  comboCompositionImage?: string | null;
  officialUrl: string;
}

export interface CategoryMeta {
  slug: StoreCategorySlug;
  name: string;
  eyebrow: string;
  description: string;
  image: string;
  imageNote?: string;
}

export const CATEGORIES: CategoryMeta[] = [
  {
    slug: 'dosa-mixes',
    name: 'Dosa Mixes',
    eyebrow: 'Crisp & Traditional',
    description: 'Ready-to-cook millet and dal dosa mixes crafted for crisp, nourishing South Indian breakfasts.',
    image: `${import.meta.env.BASE_URL}images/categories/dosa-mixes.webp`,
  },
  {
    slug: 'breakfast-nutrition',
    name: 'Breakfast & Nutrition',
    eyebrow: 'Wholesome Mornings',
    description: 'Sprouted millet porridges, crunchy muesli, fluffy pancakes, health mixes, and beetroot-carrot malts.',
    image: `${import.meta.env.BASE_URL}images/categories/breakfast-nutrition.webp`,
    imageNote: 'Serving suggestion illustration',
  },
  {
    slug: 'noodles-pasta',
    name: 'Noodles & Pasta',
    eyebrow: 'Modern Millet Classics',
    description: 'Barnyard and foxtail millet instant noodles, Hakka noodles, and pasta — maida-free and quick to cook.',
    image: `${import.meta.env.BASE_URL}images/categories/noodles-pasta.webp`,
    imageNote: 'Serving suggestion illustration',
  },
  {
    slug: 'traditional-mixes',
    name: 'Traditional Mixes',
    eyebrow: 'Heritage Recipes',
    description: 'Little millet ghee cashew pongal, foxtail millet moong dal payasam, and Karuppu Kavuni chapati flour.',
    image: `${import.meta.env.BASE_URL}images/products/original/little-millet-ghee-cashew-pongal-mix.webp`,
  },
  {
    slug: 'combo-packs',
    name: 'Combo Packs',
    eyebrow: 'Curated Value Bundles',
    description: 'Thoughtfully paired multi-pack collections for families, kids, immunity, and everyday millet cooking.',
    image: `${import.meta.env.BASE_URL}images/combos/dosa-mixes-combo-composition.webp`,
  },
];

export const PRODUCTS: Product[] = [
  {
    "id": 5679,
    "slug": "immunity-boosters-combo",
    "name": "Immunity Boosters Combo",
    "fullName": "Immunity Boosters Combo",
    "weight": "Combo Pack",
    "price": 990,
    "regularPrice": 1299,
    "discountPercent": 24,
    "inStock": true,
    "category": "combo-packs",
    "tags": [
      "Combo Products",
      "Immunity Boosters Combo"
    ],
    "isCombo": true,
    "shortDescription": "Curated value bundle from Thiru Foods featuring 5 wholesome millet packs.",
    "description": [
      "Multi Millet Health Mix 300g\n Beetroot and Carrot Millet Malt 300 gram\n Traditional Pearl Millet Moringa Leaves Dosa Mix\n Mappillai Samba Beetroot Dosa Mix 300g\n Golden Bite Muesli 200 gram"
    ],
    "highlights": [
      "Multi Millet Health Mix 300g",
      "Beetroot and Carrot Millet Malt 300 gram",
      "Traditional Pearl Millet Moringa Leaves Dosa Mix",
      "Mappillai Samba Beetroot Dosa Mix 300g",
      "Golden Bite Muesli 200 gram"
    ],
    "ingredients": [],
    "preparation": [],
    "comboItems": [
      "Multi Millet Health Mix 300g",
      "Beetroot and Carrot Millet Malt 300 gram",
      "Traditional Pearl Millet Moringa Leaves Dosa Mix",
      "Mappillai Samba Beetroot Dosa Mix 300g",
      "Golden Bite Muesli 200 gram"
    ],
    "image": `${import.meta.env.BASE_URL}images/products/original/immunity-boosters-combo.webp`,
    "gallery": [
      `${import.meta.env.BASE_URL}images/products/original/immunity-boosters-combo.webp`,
      `${import.meta.env.BASE_URL}images/products/gallery/immunity-boosters-combo-1.webp`,
      `${import.meta.env.BASE_URL}images/products/gallery/immunity-boosters-combo-2.webp`,
      `${import.meta.env.BASE_URL}images/products/gallery/immunity-boosters-combo-3.webp`,
      `${import.meta.env.BASE_URL}images/products/gallery/immunity-boosters-combo-4.webp`,
      `${import.meta.env.BASE_URL}images/products/gallery/immunity-boosters-combo-5.webp`
    ],
    "transparentImage": null,
    "backTransparentImage": null,
    "comboCompositionImage": `${import.meta.env.BASE_URL}images/combos/immunity-boosters-combo-composition.webp`,
    "officialUrl": "https://thirufoods.in/product/immunity-boosters-combo/"
  },
  {
    "id": 5669,
    "slug": "diabetic-friendly-mixes-combo",
    "name": "Diabetic Friendly Mixes Combo",
    "fullName": "Diabetic Friendly Mixes Combo",
    "weight": "Combo Pack",
    "price": 1065,
    "regularPrice": 1299,
    "discountPercent": 18,
    "inStock": true,
    "category": "combo-packs",
    "tags": [
      "Diabetic Friendly Mixes Combo",
      "Combo Products"
    ],
    "isCombo": true,
    "shortDescription": "Curated value bundle from Thiru Foods featuring 6 wholesome millet packs.",
    "description": [
      "karuppu kavuni Rice Multi Millet Chapati Mix 300 gram\nBarnyard Millet Besarat Dosa Mix 300 gram\nMulti Millet Health Mix 225 gram\nMulti Millet – Dal Crispy Dosa Mix 180 gram\nFinger Millet Rava Dosa Mix 200 gram\nTraditional Pearl Millet Moringa Leaves Dosa Mix 225 gram"
    ],
    "highlights": [],
    "ingredients": [],
    "preparation": [],
    "comboItems": [
      "karuppu kavuni Rice Multi Millet Chapati Mix 300 gram",
      "Barnyard Millet Besarat Dosa Mix 300 gram",
      "Multi Millet Health Mix 225 gram",
      "Multi Millet – Dal Crispy Dosa Mix 180 gram",
      "Finger Millet Rava Dosa Mix 200 gram",
      "Traditional Pearl Millet Moringa Leaves Dosa Mix 225 gram"
    ],
    "image": `${import.meta.env.BASE_URL}images/products/original/diabetic-friendly-mixes-combo.webp`,
    "gallery": [
      `${import.meta.env.BASE_URL}images/products/original/diabetic-friendly-mixes-combo.webp`,
      `${import.meta.env.BASE_URL}images/products/gallery/diabetic-friendly-mixes-combo-1.webp`,
      `${import.meta.env.BASE_URL}images/products/gallery/diabetic-friendly-mixes-combo-2.webp`,
      `${import.meta.env.BASE_URL}images/products/gallery/diabetic-friendly-mixes-combo-3.webp`,
      `${import.meta.env.BASE_URL}images/products/gallery/diabetic-friendly-mixes-combo-4.webp`,
      `${import.meta.env.BASE_URL}images/products/gallery/diabetic-friendly-mixes-combo-5.webp`,
      `${import.meta.env.BASE_URL}images/products/gallery/diabetic-friendly-mixes-combo-6.webp`
    ],
    "transparentImage": null,
    "backTransparentImage": null,
    "comboCompositionImage": null,
    "officialUrl": "https://thirufoods.in/product/diabetic-friendly-mixes-combo/"
  },
  {
    "id": 5621,
    "slug": "kids-favourite-combo",
    "name": "Kids Favourite Combo",
    "fullName": "Kids Favourite Combo",
    "weight": "Combo Pack",
    "price": 999,
    "regularPrice": 1299,
    "discountPercent": 23,
    "inStock": true,
    "category": "combo-packs",
    "tags": [
      "Combo Products",
      "Kids’ Favourite Combo"
    ],
    "isCombo": true,
    "shortDescription": "Curated value bundle from Thiru Foods featuring 7 wholesome millet packs.",
    "description": [
      "Foxtail Millet Hakka Noodles 230 gram\nBarnyard Millet Hakka Noodles 230 gram\nFoxtail Millet Instant Noodles 230 gram\nBarnyard Millet Instant Noodles 230 gram\nBarnyard Millet Pasta 200 gram\nMillet Pancake 200 gram"
    ],
    "highlights": [],
    "ingredients": [],
    "preparation": [],
    "comboItems": [
      "Foxtail Millet Hakka Noodles 230 gram",
      "Barnyard Millet Hakka Noodles 230 gram",
      "Foxtail Millet Instant Noodles 230 gram",
      "Barnyard Millet Instant Noodles 230 gram",
      "Barnyard Millet Pasta 200 gram",
      "Millet Pancake 200 gram",
      "Golden Bite Muesli 200 gram"
    ],
    "image": `${import.meta.env.BASE_URL}images/products/original/kids-favourite-combo.webp`,
    "gallery": [
      `${import.meta.env.BASE_URL}images/products/original/kids-favourite-combo.webp`,
      `${import.meta.env.BASE_URL}images/products/gallery/kids-favourite-combo-1.webp`,
      `${import.meta.env.BASE_URL}images/products/gallery/kids-favourite-combo-2.webp`,
      `${import.meta.env.BASE_URL}images/products/gallery/kids-favourite-combo-3.webp`,
      `${import.meta.env.BASE_URL}images/products/gallery/kids-favourite-combo-4.webp`,
      `${import.meta.env.BASE_URL}images/products/gallery/kids-favourite-combo-5.webp`,
      `${import.meta.env.BASE_URL}images/products/gallery/kids-favourite-combo-6.webp`,
      `${import.meta.env.BASE_URL}images/products/gallery/kids-favourite-combo-7.webp`,
      `${import.meta.env.BASE_URL}images/products/gallery/kids-favourite-combo-8.webp`
    ],
    "transparentImage": null,
    "backTransparentImage": null,
    "comboCompositionImage": null,
    "officialUrl": "https://thirufoods.in/product/kids-favourite-combo/"
  },
  {
    "id": 5614,
    "slug": "nutri-mixes-combo",
    "name": "Nutri Mixes Combo",
    "fullName": "Nutri Mixes Combo",
    "weight": "Combo Pack",
    "price": 570,
    "regularPrice": 770,
    "discountPercent": 26,
    "inStock": true,
    "category": "combo-packs",
    "tags": [
      "Nutri Mixes Combo",
      "Combo Products"
    ],
    "isCombo": true,
    "shortDescription": "Curated value bundle from Thiru Foods featuring 3 wholesome millet packs.",
    "description": [
      "Multi Millet Health Mix 300g\n Sprouted Finger Millet Porridge Mix 300 gram\n Beetroot and Carrot Millet Malt 300 gram"
    ],
    "highlights": [
      "Multi Millet Health Mix 300g",
      "Sprouted Finger Millet Porridge Mix 300 gram",
      "Beetroot and Carrot Millet Malt 300 gram"
    ],
    "ingredients": [],
    "preparation": [],
    "comboItems": [
      "Multi Millet Health Mix 300g",
      "Sprouted Finger Millet Porridge Mix 300 gram",
      "Beetroot and Carrot Millet Malt 300 gram"
    ],
    "image": `${import.meta.env.BASE_URL}images/products/original/nutri-mixes-combo.webp`,
    "gallery": [
      `${import.meta.env.BASE_URL}images/products/original/nutri-mixes-combo.webp`,
      `${import.meta.env.BASE_URL}images/products/gallery/nutri-mixes-combo-1.webp`,
      `${import.meta.env.BASE_URL}images/products/gallery/nutri-mixes-combo-2.webp`,
      `${import.meta.env.BASE_URL}images/products/gallery/nutri-mixes-combo-3.webp`
    ],
    "transparentImage": null,
    "backTransparentImage": null,
    "comboCompositionImage": null,
    "officialUrl": "https://thirufoods.in/product/nutri-mixes-combo/"
  },
  {
    "id": 5575,
    "slug": "dosa-mixes-combo",
    "name": "Dosa Mixes Combo",
    "fullName": "Dosa Mixes Combo",
    "weight": "Combo Pack",
    "price": 907,
    "regularPrice": 1299,
    "discountPercent": 30,
    "inStock": true,
    "category": "combo-packs",
    "tags": [
      "Combo Products"
    ],
    "isCombo": true,
    "shortDescription": "Curated value bundle from Thiru Foods featuring 5 wholesome millet packs.",
    "description": [
      "Mappillai Samba Beetroot Dosa Mix 300g\nMulti Millet Dal Crispy Dosa Mix 300 gram\nFinger Millet Rava Dosa Mix 300 gram\nBarnyard Millet Besarat Dosa Mix 300g\nTraditional Pearl Millet Moringa Leaves Dosa Mix 300 gram"
    ],
    "highlights": [],
    "ingredients": [],
    "preparation": [],
    "comboItems": [
      "Mappillai Samba Beetroot Dosa Mix 300g",
      "Multi Millet Dal Crispy Dosa Mix 300 gram",
      "Finger Millet Rava Dosa Mix 300 gram",
      "Barnyard Millet Besarat Dosa Mix 300g",
      "Traditional Pearl Millet Moringa Leaves Dosa Mix 300 gram"
    ],
    "image": `${import.meta.env.BASE_URL}images/products/original/dosa-mixes-combo.webp`,
    "gallery": [
      `${import.meta.env.BASE_URL}images/products/original/dosa-mixes-combo.webp`,
      `${import.meta.env.BASE_URL}images/products/gallery/dosa-mixes-combo-1.webp`,
      `${import.meta.env.BASE_URL}images/products/gallery/dosa-mixes-combo-2.webp`,
      `${import.meta.env.BASE_URL}images/products/gallery/dosa-mixes-combo-3.webp`,
      `${import.meta.env.BASE_URL}images/products/gallery/dosa-mixes-combo-4.webp`,
      `${import.meta.env.BASE_URL}images/products/gallery/dosa-mixes-combo-5.webp`
    ],
    "transparentImage": null,
    "backTransparentImage": null,
    "comboCompositionImage": `${import.meta.env.BASE_URL}images/combos/dosa-mixes-combo-composition.webp`,
    "officialUrl": "https://thirufoods.in/product/dosa-mixes-combo/"
  },
  {
    "id": 5511,
    "slug": "healthy-family-combo",
    "name": "Healthy Family Combo",
    "fullName": "Healthy Family Combo",
    "weight": "Combo Pack",
    "price": 750,
    "regularPrice": 1035,
    "discountPercent": 28,
    "inStock": true,
    "category": "combo-packs",
    "tags": [
      "Combo Products",
      "Healthy Family Combo"
    ],
    "isCombo": true,
    "shortDescription": "Thiru Foods Healthy Family Combo brings together 5 of our most loved millet-based products—nutritious, tasty, and easy to cook. Perfect for families who want to enjoy wholesome meals every day.\n Healthy Family Combo \n Little Millet Ghee Cashew Pongal Mix 300g\n",
    "description": [
      "Thiru Foods Healthy Family Combo brings together 5 of our most loved millet-based products—nutritious, tasty, and easy to cook. Perfect for families who want to enjoy wholesome meals every day.\n Healthy Family Combo \n Little Millet Ghee Cashew Pongal Mix 300g\n Multi Millet Health Mix 300g\n Traditional Pearl Millet Moringa Leaves Dosa Mix 300 gram\n Foxtail Millet Hakka Noodles 230 gram\n Barnyard Millet Pasta 200 gram"
    ],
    "highlights": [],
    "ingredients": [],
    "preparation": [],
    "comboItems": [
      "Little Millet Ghee Cashew Pongal Mix 300g",
      "Multi Millet Health Mix 300g",
      "Traditional Pearl Millet Moringa Leaves Dosa Mix 300 gram",
      "Foxtail Millet Hakka Noodles 230 gram",
      "Barnyard Millet Pasta 200 gram"
    ],
    "image": `${import.meta.env.BASE_URL}images/products/original/healthy-family-combo.webp`,
    "gallery": [
      `${import.meta.env.BASE_URL}images/products/original/healthy-family-combo.webp`,
      `${import.meta.env.BASE_URL}images/products/gallery/healthy-family-combo-1.webp`,
      `${import.meta.env.BASE_URL}images/products/gallery/healthy-family-combo-2.webp`,
      `${import.meta.env.BASE_URL}images/products/gallery/healthy-family-combo-3.webp`,
      `${import.meta.env.BASE_URL}images/products/gallery/healthy-family-combo-4.webp`
    ],
    "transparentImage": null,
    "backTransparentImage": null,
    "comboCompositionImage": `${import.meta.env.BASE_URL}images/combos/healthy-family-combo-composition.webp`,
    "officialUrl": "https://thirufoods.in/product/healthy-family-combo/"
  },
  {
    "id": 5394,
    "slug": "golden-bite-muesli-200-gram",
    "name": "Golden Bite Muesli",
    "fullName": "Golden Bite Muesli 200 gram",
    "weight": "200g",
    "price": 225,
    "regularPrice": 250,
    "discountPercent": 10,
    "inStock": true,
    "category": "breakfast-nutrition",
    "tags": [
      "Kids’ Favourite",
      "Immunity Boosters"
    ],
    "isCombo": false,
    "shortDescription": "Thiru Foods Golden Bite Muesli is a crunchy, wholesome blend of millet flakes, nuts, and dry fruits. High in fiber, protein, and natural energy, it’s the perfect healthy breakfast or snack for the entire family.",
    "description": [
      "Fuel your mornings with Thiru Foods Golden Bite Muesli , a nutritious and tasty breakfast option made from the goodness of millets. This power-packed mix combines crunchy millet flakes with nuts, seeds, and naturally sweet dry fruits to give you a perfect balance of taste and health.",
      "Rich in dietary fiber, protein, and essential vitamins, our Golden Bite Muesli helps support digestion, improves satiety, and provides sustained energy throughout the day. It’s a wholesome alternative to sugary cereals and is ideal for weight-watchers, fitness enthusiasts, and anyone looking to adopt a healthier lifestyle.",
      "Enjoy it your way – with warm or cold milk, yogurt, smoothies, or simply as a crunchy snack straight from the pack. With no artificial colors, flavors, or preservatives , this muesli makes every bite golden for your health."
    ],
    "highlights": [],
    "ingredients": [],
    "preparation": [],
    "comboItems": [],
    "image": `${import.meta.env.BASE_URL}images/products/original/golden-bite-muesli-200-gram.webp`,
    "gallery": [
      `${import.meta.env.BASE_URL}images/products/original/golden-bite-muesli-200-gram.webp`,
      `${import.meta.env.BASE_URL}images/products/gallery/golden-bite-muesli-200-gram-1.webp`,
      `${import.meta.env.BASE_URL}images/products/gallery/golden-bite-muesli-200-gram-2.webp`,
      `${import.meta.env.BASE_URL}images/products/gallery/golden-bite-muesli-200-gram-3.webp`,
      `${import.meta.env.BASE_URL}images/products/gallery/golden-bite-muesli-200-gram-4.webp`,
      `${import.meta.env.BASE_URL}images/products/gallery/golden-bite-muesli-200-gram-5.webp`,
      `${import.meta.env.BASE_URL}images/products/gallery/golden-bite-muesli-200-gram-6.webp`
    ],
    "transparentImage": null,
    "backTransparentImage": null,
    "comboCompositionImage": null,
    "officialUrl": "https://thirufoods.in/product/golden-bite-muesli-200-gram/"
  },
  {
    "id": 5392,
    "slug": "millet-pancake-200-gram",
    "name": "Millet Pancake",
    "fullName": "Millet Pancake 200 gram",
    "weight": "200g",
    "price": 200,
    "regularPrice": 225,
    "discountPercent": 11,
    "inStock": true,
    "category": "breakfast-nutrition",
    "tags": [
      "Kids’ Favourite"
    ],
    "isCombo": false,
    "shortDescription": "Thiru Foods Millet Pancake Mix makes breakfast both healthy and tasty! Packed with the goodness of millet, it’s high in fiber, rich in nutrients, and ready in minutes. A wholesome alternative to regular pancakes for kids and adults alike.",
    "description": [
      "Start your day with a delicious and nourishing breakfast using Thiru Foods Millet Pancake Mix . Made from a blend of nutrient-rich millets, this mix is a healthy substitute for traditional refined flour pancakes. Millets are naturally gluten-free, packed with dietary fiber, protein, and essential minerals that help boost energy, support digestion, and promote overall wellness.",
      "With its soft, fluffy texture and mild natural sweetness, these pancakes are loved by kids and adults alike. Just add water or milk, cook on a pan, and enjoy a stack of hot, golden-brown pancakes in minutes. Perfect for busy mornings, school tiffins, or as an evening snack, our Millet Pancake Mix ensures you never have to compromise on health or taste.",
      "Free from preservatives, maida, and artificial flavors, this mix brings you the perfect balance of taste, health, and convenience in every bite."
    ],
    "highlights": [],
    "ingredients": [],
    "preparation": [],
    "comboItems": [],
    "image": `${import.meta.env.BASE_URL}images/products/original/millet-pancake-200-gram.webp`,
    "gallery": [
      `${import.meta.env.BASE_URL}images/products/original/millet-pancake-200-gram.webp`,
      `${import.meta.env.BASE_URL}images/products/gallery/millet-pancake-200-gram-1.webp`,
      `${import.meta.env.BASE_URL}images/products/gallery/millet-pancake-200-gram-2.webp`,
      `${import.meta.env.BASE_URL}images/products/gallery/millet-pancake-200-gram-3.webp`,
      `${import.meta.env.BASE_URL}images/products/gallery/millet-pancake-200-gram-4.webp`,
      `${import.meta.env.BASE_URL}images/products/gallery/millet-pancake-200-gram-5.webp`,
      `${import.meta.env.BASE_URL}images/products/gallery/millet-pancake-200-gram-6.webp`
    ],
    "transparentImage": null,
    "backTransparentImage": null,
    "comboCompositionImage": null,
    "officialUrl": "https://thirufoods.in/product/millet-pancake-200-gram/"
  },
  {
    "id": 5390,
    "slug": "barnyard-millet-pasta-200-gram",
    "name": "Barnyard Millet Pasta",
    "fullName": "Barnyard Millet Pasta 200 gram",
    "weight": "200g",
    "price": 150,
    "regularPrice": 180,
    "discountPercent": 17,
    "inStock": true,
    "category": "noodles-pasta",
    "tags": [
      "Kids’ Favourite"
    ],
    "isCombo": false,
    "shortDescription": "Thiru Foods Barnyard Millet Pasta is a healthy twist to your favorite pasta. Made with barnyard millet flour, this pasta is gluten-free, fiber-rich, and a wholesome alternative to maida pasta. Delicious, nutritious, and ready in minutes!",
    "description": [
      "Upgrade your pasta nights with Thiru Foods Barnyard Millet Pasta – a perfect balance of taste and health. Crafted from nutrient-dense barnyard millet (kuthiraivali), this pasta is naturally gluten-free, rich in dietary fiber, protein, and essential minerals like iron and magnesium.",
      "Barnyard millet is known for its lightness, easy digestibility, and low glycemic index, making this pasta a healthier choice for families, kids, and health-conscious food lovers. Unlike regular maida pasta, it helps in maintaining energy levels, supports better digestion, and keeps you fuller for longer.",
      "Quick to cook and versatile, our Barnyard Millet Pasta pairs beautifully with any sauce – from classic tomato and creamy Alfredo to spicy Indian masalas. With no preservatives, no maida, and no artificial colors , it’s a guilt-free indulgence you’ll love."
    ],
    "highlights": [],
    "ingredients": [],
    "preparation": [],
    "comboItems": [],
    "image": `${import.meta.env.BASE_URL}images/products/original/barnyard-millet-pasta-200-gram.webp`,
    "gallery": [
      `${import.meta.env.BASE_URL}images/products/original/barnyard-millet-pasta-200-gram.webp`,
      `${import.meta.env.BASE_URL}images/products/gallery/barnyard-millet-pasta-200-gram-1.webp`,
      `${import.meta.env.BASE_URL}images/products/gallery/barnyard-millet-pasta-200-gram-2.webp`,
      `${import.meta.env.BASE_URL}images/products/gallery/barnyard-millet-pasta-200-gram-3.webp`,
      `${import.meta.env.BASE_URL}images/products/gallery/barnyard-millet-pasta-200-gram-4.webp`,
      `${import.meta.env.BASE_URL}images/products/gallery/barnyard-millet-pasta-200-gram-5.webp`,
      `${import.meta.env.BASE_URL}images/products/gallery/barnyard-millet-pasta-200-gram-6.webp`
    ],
    "transparentImage": null,
    "backTransparentImage": null,
    "comboCompositionImage": null,
    "officialUrl": "https://thirufoods.in/product/barnyard-millet-pasta-200-gram/"
  },
  {
    "id": 5387,
    "slug": "barnyard-millet-instant-noodles-230-gram",
    "name": "Barnyard Millet Instant Noodles",
    "fullName": "Barnyard Millet Instant Noodles 230 gram",
    "weight": "230g",
    "price": 150,
    "regularPrice": 180,
    "discountPercent": 17,
    "inStock": true,
    "category": "noodles-pasta",
    "tags": [
      "Kids’ Favourite"
    ],
    "isCombo": false,
    "shortDescription": "Thiru Foods Barnyard Millet Instant Noodles is a wholesome, tasty, and quick-to-cook snack made with barnyard millet flour. A healthy alternative to maida noodles—rich in fiber, light on the stomach, and ready in minutes.",
    "description": [
      "Enjoy your favorite noodles in a healthier way with Thiru Foods Barnyard Millet Instant Noodles . Made with nutrient-packed barnyard millet (kuthiraivali), these noodles are rich in dietary fiber, protein, and essential minerals, making them a guilt-free alternative to regular instant noodles.",
      "Barnyard millet is naturally gluten-free and supports better digestion, energy, and overall wellness. Unlike maida-based noodles, this millet version keeps you full for longer and provides slow-releasing energy—ideal for kids, busy professionals, and families who want both taste and health.",
      "Quick and easy to prepare, just cook the noodles with the included spice mix and add vegetables for a complete, delicious meal. With no preservatives, no artificial flavors, and no maida, this pack makes snacking both healthy and satisfying."
    ],
    "highlights": [],
    "ingredients": [],
    "preparation": [],
    "comboItems": [],
    "image": `${import.meta.env.BASE_URL}images/products/original/barnyard-millet-instant-noodles-230-gram.webp`,
    "gallery": [
      `${import.meta.env.BASE_URL}images/products/original/barnyard-millet-instant-noodles-230-gram.webp`
    ],
    "transparentImage": null,
    "backTransparentImage": null,
    "comboCompositionImage": null,
    "officialUrl": "https://thirufoods.in/product/barnyard-millet-instant-noodles-230-gram/"
  },
  {
    "id": 5384,
    "slug": "foxtail-millet-instant-noodles-230-gram",
    "name": "Foxtail Millet Instant Noodles",
    "fullName": "Foxtail Millet Instant Noodles 230 gram",
    "weight": "230g",
    "price": 150,
    "regularPrice": 180,
    "discountPercent": 17,
    "inStock": true,
    "category": "noodles-pasta",
    "tags": [
      "Kids’ Favourite"
    ],
    "isCombo": false,
    "shortDescription": "Thiru Foods Foxtail Millet Instant Noodles is a healthy alternative to regular noodles, made with nutrient-rich foxtail millet flour. Tasty, quick to cook, and free from maida & preservatives—perfect for guilt-free snacking.",
    "description": [
      "Snack smarter with Thiru Foods Foxtail Millet Instant Noodles . Crafted from foxtail millet (thinai), these noodles are loaded with dietary fiber, protein, and essential minerals, making them a wholesome replacement for regular instant noodles.",
      "Foxtail millet is known for supporting digestion, boosting energy, and keeping you full for longer. Unlike refined flour noodles, this millet-based version provides slow-releasing energy and better nutrition—ideal for kids, working professionals, and health-conscious families.",
      "These instant noodles are quick and easy to prepare. Just cook with the included spice mix and add vegetables of your choice for a delicious, healthy meal or snack. With no maida, preservatives, or artificial flavors, it’s the perfect way to enjoy your favorite noodles without compromise."
    ],
    "highlights": [],
    "ingredients": [],
    "preparation": [],
    "comboItems": [],
    "image": `${import.meta.env.BASE_URL}images/products/original/foxtail-millet-instant-noodles-230-gram.webp`,
    "gallery": [
      `${import.meta.env.BASE_URL}images/products/original/foxtail-millet-instant-noodles-230-gram.webp`
    ],
    "transparentImage": null,
    "backTransparentImage": null,
    "comboCompositionImage": null,
    "officialUrl": "https://thirufoods.in/product/foxtail-millet-instant-noodles-230-gram/"
  },
  {
    "id": 5382,
    "slug": "barnyard-millet-hakka-noodles-230-gram",
    "name": "Barnyard Millet Hakka Noodles",
    "fullName": "Barnyard Millet Hakka Noodles 230 gram",
    "weight": "230g",
    "price": 150,
    "regularPrice": 180,
    "discountPercent": 17,
    "inStock": true,
    "category": "noodles-pasta",
    "tags": [
      "Kids’ Favourite"
    ],
    "isCombo": false,
    "shortDescription": "Thiru Foods Barnyard Millet Hakka Noodles is a healthy and tasty twist to your favorite Indo-Chinese noodles. Made with barnyard millet flour, these noodles are rich in fiber, light on the stomach, and cook to perfection in minutes.",
    "description": [
      "Enjoy guilt-free noodles with the goodness of millets! Thiru Foods Barnyard Millet Hakka Noodles is made using barnyard millet (kuthiraivali), a nutrient-rich grain high in dietary fiber, protein, and essential minerals. This millet-based noodle is a wholesome alternative to refined flour noodles, making it perfect for health-conscious families.",
      "Barnyard millet supports digestion, helps maintain energy, and is naturally gluten-free. These noodles are quick to cook and versatile, pairing perfectly with vegetables, sauces, and spices for delicious hakka noodles or stir-fried recipes.",
      "With no maida, no preservatives, and no artificial colors, this pack is a smart and nutritious choice for kids, adults, and elders who love noodles but want a healthier option."
    ],
    "highlights": [],
    "ingredients": [],
    "preparation": [
      "With no maida, no preservatives, and no artificial colors, this pack is a smart and nutritious choice for kids, adults, and elders who love noodles but want a healthier option."
    ],
    "comboItems": [],
    "image": `${import.meta.env.BASE_URL}images/products/original/barnyard-millet-hakka-noodles-230-gram.webp`,
    "gallery": [
      `${import.meta.env.BASE_URL}images/products/original/barnyard-millet-hakka-noodles-230-gram.webp`
    ],
    "transparentImage": null,
    "backTransparentImage": null,
    "comboCompositionImage": null,
    "officialUrl": "https://thirufoods.in/product/barnyard-millet-hakka-noodles-230-gram/"
  },
  {
    "id": 5367,
    "slug": "foxtail-millet-hakka-noodles-230-gram",
    "name": "Foxtail Millet Hakka Noodles",
    "fullName": "Foxtail Millet Hakka Noodles 230 gram",
    "weight": "230g",
    "price": 150,
    "regularPrice": 180,
    "discountPercent": 17,
    "inStock": true,
    "category": "noodles-pasta",
    "tags": [
      "Kids’ Favourite"
    ],
    "isCombo": false,
    "shortDescription": "Thiru Foods Foxtail Millet Hakka Noodles brings you the joy of Indo-Chinese taste with a healthy twist. Made from foxtail millet flour, these noodles are tasty, nutritious, and quick to cook—perfect for the whole family.",
    "description": [
      "Upgrade your favorite noodle dish with the wholesome goodness of millets! Thiru Foods Foxtail Millet Hakka Noodles is crafted with nutrient-rich foxtail millet flour, offering a healthier alternative to regular noodles without compromising on taste or texture.",
      "Foxtail millet is high in dietary fiber, protein, and essential minerals, making it excellent for digestion, energy, and overall wellness. Unlike refined noodles, this millet-based hakka noodle keeps you full longer and provides slow-releasing energy—perfect for kids, working professionals, and health-conscious food lovers.",
      "Easy to prepare and versatile, these noodles pair well with vegetables, sauces, and spices of your choice. Cook them into a quick stir-fry, classic hakka noodles, or even fusion recipes. With no maida, preservatives, or artificial colors, it’s the smarter way to enjoy noodles guilt-free."
    ],
    "highlights": [],
    "ingredients": [],
    "preparation": [],
    "comboItems": [],
    "image": `${import.meta.env.BASE_URL}images/products/original/foxtail-millet-hakka-noodles-230-gram.webp`,
    "gallery": [
      `${import.meta.env.BASE_URL}images/products/original/foxtail-millet-hakka-noodles-230-gram.webp`
    ],
    "transparentImage": null,
    "backTransparentImage": null,
    "comboCompositionImage": null,
    "officialUrl": "https://thirufoods.in/product/foxtail-millet-hakka-noodles-230-gram/"
  },
  {
    "id": 5362,
    "slug": "bcm-beetroot-carrot-millet-malt-250-gram",
    "name": "Beetroot and Carrot Millet Malt",
    "fullName": "Beetroot and Carrot Millet Malt 300 gram",
    "weight": "300g",
    "price": 225,
    "regularPrice": 250,
    "discountPercent": 10,
    "inStock": true,
    "category": "breakfast-nutrition",
    "tags": [
      "Nutri Mixes",
      "Immunity Boosters"
    ],
    "isCombo": false,
    "shortDescription": "Thiru Foods BCM Malt (Beetroot, Carrot, Millet) is a nutrient-rich health drink mix made from natural vegetables and wholesome millets. A delicious way to boost immunity, energy, and overall wellness for all ages.",
    "description": [
      "Beetroot is rich in iron and antioxidants, helping improve blood health and stamina. Carrot is packed with Vitamin A and beta-carotene, supporting eye health and immunity. Combined with millets, which are high in fiber, protein, and minerals, this malt becomes a powerhouse of daily nutrition.",
      "Versatile and easy to prepare, BCM Malt can be enjoyed as a hot or cold drink with milk or water. It’s a tasty, chemical-free, and preservative-free alternative to sugary drinks—perfect for kids, adults, and elders alike."
    ],
    "highlights": [],
    "ingredients": [],
    "preparation": [],
    "comboItems": [],
    "image": `${import.meta.env.BASE_URL}images/products/original/bcm-beetroot-carrot-millet-malt-250-gram.webp`,
    "gallery": [
      `${import.meta.env.BASE_URL}images/products/original/bcm-beetroot-carrot-millet-malt-250-gram.webp`,
      `${import.meta.env.BASE_URL}images/products/gallery/bcm-beetroot-carrot-millet-malt-250-gram-1.webp`,
      `${import.meta.env.BASE_URL}images/products/gallery/bcm-beetroot-carrot-millet-malt-250-gram-2.webp`,
      `${import.meta.env.BASE_URL}images/products/gallery/bcm-beetroot-carrot-millet-malt-250-gram-3.webp`,
      `${import.meta.env.BASE_URL}images/products/gallery/bcm-beetroot-carrot-millet-malt-250-gram-4.webp`,
      `${import.meta.env.BASE_URL}images/products/gallery/bcm-beetroot-carrot-millet-malt-250-gram-5.webp`
    ],
    "transparentImage": null,
    "backTransparentImage": null,
    "comboCompositionImage": null,
    "officialUrl": "https://thirufoods.in/product/bcm-beetroot-carrot-millet-malt-250-gram/"
  },
  {
    "id": 5353,
    "slug": "traditional-pearl-millet-moringa-leaves-dosa-mix-300-gram",
    "name": "Traditional Pearl Millet Moringa Leaves Dosa Mix",
    "fullName": "Traditional Pearl Millet Moringa Leaves Dosa Mix 300 gram",
    "weight": "300g",
    "price": 225,
    "regularPrice": 250,
    "discountPercent": 10,
    "inStock": true,
    "category": "dosa-mixes",
    "tags": [
      "Diabetic Friendly Mixes",
      "Immunity Boosters"
    ],
    "isCombo": false,
    "shortDescription": "Thiru Foods Traditional Pearl Millet Moringa Leaves Dosa Mix blends the strength of pearl millet (kambu) with the superfood benefits of moringa leaves, giving you soft, flavorful, and nutrient-packed dosas in minutes.",
    "description": [
      "Pearl millet is a rich source of fiber, protein, iron, and essential minerals that support digestion, boost stamina, and improve bone strength. Moringa leaves, often called the “miracle tree,” are packed with vitamins, antioxidants, and immunity-boosting nutrients. Together, they create a power-packed dosa mix that is both filling and nourishing.",
      "Quick and easy to prepare, this mix needs only water to make delicious dosas with authentic taste. No chemicals, no preservatives—just pure millet and moringa goodness for the whole family."
    ],
    "highlights": [],
    "ingredients": [],
    "preparation": [],
    "comboItems": [],
    "image": `${import.meta.env.BASE_URL}images/products/original/traditional-pearl-millet-moringa-leaves-dosa-mix-300-gram.webp`,
    "gallery": [
      `${import.meta.env.BASE_URL}images/products/original/traditional-pearl-millet-moringa-leaves-dosa-mix-300-gram.webp`,
      `${import.meta.env.BASE_URL}images/products/gallery/traditional-pearl-millet-moringa-leaves-dosa-mix-300-gram-1.webp`,
      `${import.meta.env.BASE_URL}images/products/gallery/traditional-pearl-millet-moringa-leaves-dosa-mix-300-gram-2.webp`,
      `${import.meta.env.BASE_URL}images/products/gallery/traditional-pearl-millet-moringa-leaves-dosa-mix-300-gram-3.webp`,
      `${import.meta.env.BASE_URL}images/products/gallery/traditional-pearl-millet-moringa-leaves-dosa-mix-300-gram-4.webp`,
      `${import.meta.env.BASE_URL}images/products/gallery/traditional-pearl-millet-moringa-leaves-dosa-mix-300-gram-5.webp`,
      `${import.meta.env.BASE_URL}images/products/gallery/traditional-pearl-millet-moringa-leaves-dosa-mix-300-gram-6.webp`
    ],
    "transparentImage": null,
    "backTransparentImage": null,
    "comboCompositionImage": null,
    "officialUrl": "https://thirufoods.in/product/traditional-pearl-millet-moringa-leaves-dosa-mix-300-gram/"
  },
  {
    "id": 5344,
    "slug": "barnyard-millet-besarat-dosa-mix-300g",
    "name": "Barnyard Millet Besarat Dosa Mix",
    "fullName": "Barnyard Millet Besarat Dosa Mix 300g",
    "weight": "300g",
    "price": 200,
    "regularPrice": 225,
    "discountPercent": 11,
    "inStock": true,
    "category": "dosa-mixes",
    "tags": [
      "Diabetic Friendly Mixes"
    ],
    "isCombo": false,
    "shortDescription": "Thiru Foods Barnyard Millet Besarat Dosa Mix is a wholesome blend of barnyard millet and dals, crafted to make soft, flavorful, and protein-rich besarat dosas in minutes. A healthy, gluten-free twist to traditional dosas.",
    "description": [
      "Enjoy the perfect combination of health and taste with Thiru Foods Barnyard Millet Besarat Dosa Mix . Made with barnyard millet (kuthiraivali) and a balanced mix of protein-rich dals, this ready-to-cook mix helps you prepare nutritious and delicious dosas effortlessly.",
      "Barnyard millet is a fiber-rich grain packed with iron, calcium, and minerals, making it excellent for digestion, energy, and bone strength. When combined with dals, it creates a protein-powered meal that keeps you full and energized for longer.",
      "This dosa mix is ideal for breakfast, dinner, or a healthy snack. Just add water, mix, and cook soft, golden dosas on your tawa—no soaking or grinding required. Free from preservatives, additives, and gluten, it’s the perfect choice for health-conscious families."
    ],
    "highlights": [],
    "ingredients": [],
    "preparation": [],
    "comboItems": [],
    "image": `${import.meta.env.BASE_URL}images/products/original/barnyard-millet-besarat-dosa-mix-300g.webp`,
    "gallery": [
      `${import.meta.env.BASE_URL}images/products/original/barnyard-millet-besarat-dosa-mix-300g.webp`,
      `${import.meta.env.BASE_URL}images/products/gallery/barnyard-millet-besarat-dosa-mix-300g-1.webp`,
      `${import.meta.env.BASE_URL}images/products/gallery/barnyard-millet-besarat-dosa-mix-300g-2.webp`,
      `${import.meta.env.BASE_URL}images/products/gallery/barnyard-millet-besarat-dosa-mix-300g-3.webp`,
      `${import.meta.env.BASE_URL}images/products/gallery/barnyard-millet-besarat-dosa-mix-300g-4.webp`,
      `${import.meta.env.BASE_URL}images/products/gallery/barnyard-millet-besarat-dosa-mix-300g-5.webp`,
      `${import.meta.env.BASE_URL}images/products/gallery/barnyard-millet-besarat-dosa-mix-300g-6.webp`
    ],
    "transparentImage": null,
    "backTransparentImage": null,
    "comboCompositionImage": null,
    "officialUrl": "https://thirufoods.in/product/barnyard-millet-besarat-dosa-mix-300g/"
  },
  {
    "id": 5334,
    "slug": "karuppu-kavuni-rice-multi-millet-chapati-mix-300-gram",
    "name": "Karuppu Kavuni Rice Multi Millet Chapati Mix",
    "fullName": "karuppu kavuni Rice Multi Millet Chapati Mix 300 gram",
    "weight": "300g",
    "price": 180,
    "regularPrice": 200,
    "discountPercent": 10,
    "inStock": true,
    "category": "traditional-mixes",
    "tags": [
      "Diabetic Friendly Mixes"
    ],
    "isCombo": false,
    "shortDescription": "Thiru Foods Karuppu Kavuni Rice Multi Millet Chapati Mix brings the rare goodness of black rice (karuppu kavuni) blended with nutrient-rich millets to make soft, healthy, and flavorful chapatis in minutes.",
    "description": [
      "Karuppu Kavuni rice is known as the “forbidden rice” for its richness in antioxidants, iron, and fiber that support heart health, improve digestion, and boost immunity. Combined with multi millets, this flour mix provides balanced nutrition with protein, minerals, and slow-release energy—perfect for maintaining an active and healthy lifestyle.",
      "Simply mix with water, knead into a soft dough, and cook on a tawa for soft, tasty chapatis packed with natural goodness. 100% natural, gluten-free, and free from preservatives or chemicals, it’s the perfect healthy swap for your everyday meals."
    ],
    "highlights": [],
    "ingredients": [],
    "preparation": [],
    "comboItems": [],
    "image": `${import.meta.env.BASE_URL}images/products/original/karuppu-kavuni-rice-multi-millet-chapati-mix-300-gram.webp`,
    "gallery": [
      `${import.meta.env.BASE_URL}images/products/original/karuppu-kavuni-rice-multi-millet-chapati-mix-300-gram.webp`,
      `${import.meta.env.BASE_URL}images/products/gallery/karuppu-kavuni-rice-multi-millet-chapati-mix-300-gram-1.webp`,
      `${import.meta.env.BASE_URL}images/products/gallery/karuppu-kavuni-rice-multi-millet-chapati-mix-300-gram-2.webp`,
      `${import.meta.env.BASE_URL}images/products/gallery/karuppu-kavuni-rice-multi-millet-chapati-mix-300-gram-3.webp`,
      `${import.meta.env.BASE_URL}images/products/gallery/karuppu-kavuni-rice-multi-millet-chapati-mix-300-gram-4.webp`,
      `${import.meta.env.BASE_URL}images/products/gallery/karuppu-kavuni-rice-multi-millet-chapati-mix-300-gram-5.webp`,
      `${import.meta.env.BASE_URL}images/products/gallery/karuppu-kavuni-rice-multi-millet-chapati-mix-300-gram-6.webp`
    ],
    "transparentImage": null,
    "backTransparentImage": null,
    "comboCompositionImage": null,
    "officialUrl": "https://thirufoods.in/product/karuppu-kavuni-rice-multi-millet-chapati-mix-300-gram/"
  },
  {
    "id": 5324,
    "slug": "sprouted-finger-millet-porridge-mix-300-gram",
    "name": "Sprouted Finger Millet Porridge Mix",
    "fullName": "Sprouted Finger Millet Porridge Mix 300 gram",
    "weight": "300g",
    "price": 200,
    "regularPrice": 225,
    "discountPercent": 11,
    "inStock": true,
    "category": "breakfast-nutrition",
    "tags": [
      "Nutri Mixes"
    ],
    "isCombo": false,
    "shortDescription": "Thiru Foods Sprouted Finger Millet Porridge Mix is a wholesome and nutrient-rich health drink made from sprouted ragi (finger millet). Packed with calcium, iron, and natural fiber, it’s an ideal daily nutrition for kids, adults, and elders.",
    "description": [
      "Nourish your family with the power of sprouted grains! Thiru Foods Sprouted Finger Millet Porridge Mix is carefully crafted from 100% natural sprouted ragi (finger millet), roasted and ground to preserve its nutrients and flavor. Sprouting enhances the absorption of minerals, making it even more nutritious and easier to digest.",
      "Finger millet, also known as ragi, is a superfood rich in calcium, iron, and dietary fiber. It strengthens bones, improves digestion, supports immunity, and provides steady energy throughout the day. This porridge mix is especially beneficial for growing children, nursing mothers, and elders.",
      "Versatile and easy to prepare, just cook with water or milk and enjoy a warm, healthy porridge. You can also add jaggery, cardamom, or nuts for extra taste. Free from preservatives, chemicals, and artificial flavors—just pure millet goodness in every spoon."
    ],
    "highlights": [],
    "ingredients": [],
    "preparation": [],
    "comboItems": [],
    "image": `${import.meta.env.BASE_URL}images/products/original/sprouted-finger-millet-porridge-mix-300-gram.webp`,
    "gallery": [
      `${import.meta.env.BASE_URL}images/products/original/sprouted-finger-millet-porridge-mix-300-gram.webp`,
      `${import.meta.env.BASE_URL}images/products/gallery/sprouted-finger-millet-porridge-mix-300-gram-1.webp`,
      `${import.meta.env.BASE_URL}images/products/gallery/sprouted-finger-millet-porridge-mix-300-gram-2.webp`,
      `${import.meta.env.BASE_URL}images/products/gallery/sprouted-finger-millet-porridge-mix-300-gram-3.webp`,
      `${import.meta.env.BASE_URL}images/products/gallery/sprouted-finger-millet-porridge-mix-300-gram-4.webp`,
      `${import.meta.env.BASE_URL}images/products/gallery/sprouted-finger-millet-porridge-mix-300-gram-5.webp`,
      `${import.meta.env.BASE_URL}images/products/gallery/sprouted-finger-millet-porridge-mix-300-gram-6.webp`
    ],
    "transparentImage": `${import.meta.env.BASE_URL}images/products/transparent/sprouted-finger-millet-porridge-mix.webp`,
    "backTransparentImage": `${import.meta.env.BASE_URL}images/products/transparent/sprouted-finger-millet-porridge-mix-back.webp`,
    "comboCompositionImage": null,
    "officialUrl": "https://thirufoods.in/product/sprouted-finger-millet-porridge-mix-300-gram/"
  },
  {
    "id": 5314,
    "slug": "finger-millet-rava-dosa-mix-300-gram",
    "name": "Finger Millet Rava Dosa Mix",
    "fullName": "Finger Millet Rava Dosa Mix 300 gram",
    "weight": "300g",
    "price": 225,
    "regularPrice": 250,
    "discountPercent": 10,
    "inStock": true,
    "category": "dosa-mixes",
    "tags": [
      "Diabetic Friendly Mixes"
    ],
    "isCombo": false,
    "shortDescription": "Thiru Foods Finger Millet Rava Dosa Mix combines the goodness of ragi (finger millet) with the crispiness of rava to bring you a healthy, tasty, and easy-to-cook South Indian breakfast option.",
    "description": [
      "Finger millet (ragi) is a superfood rich in calcium, iron, and dietary fiber, making it excellent for bone health, digestion, and energy. Combined with rava, it gives the dosa a crisp texture while retaining wholesome nutrition.",
      "This ready-to-cook mix is perfect for busy mornings or quick dinners—just mix with water, season if desired, and pour on your tawa for thin, golden, and crispy dosas. No preservatives, no artificial flavors, just pure millet goodness with authentic South Indian taste."
    ],
    "highlights": [],
    "ingredients": [],
    "preparation": [],
    "comboItems": [],
    "image": `${import.meta.env.BASE_URL}images/products/original/finger-millet-rava-dosa-mix-300-gram.webp`,
    "gallery": [
      `${import.meta.env.BASE_URL}images/products/original/finger-millet-rava-dosa-mix-300-gram.webp`,
      `${import.meta.env.BASE_URL}images/products/gallery/finger-millet-rava-dosa-mix-300-gram-1.webp`,
      `${import.meta.env.BASE_URL}images/products/gallery/finger-millet-rava-dosa-mix-300-gram-2.webp`,
      `${import.meta.env.BASE_URL}images/products/gallery/finger-millet-rava-dosa-mix-300-gram-3.webp`,
      `${import.meta.env.BASE_URL}images/products/gallery/finger-millet-rava-dosa-mix-300-gram-4.webp`,
      `${import.meta.env.BASE_URL}images/products/gallery/finger-millet-rava-dosa-mix-300-gram-5.webp`,
      `${import.meta.env.BASE_URL}images/products/gallery/finger-millet-rava-dosa-mix-300-gram-6.webp`
    ],
    "transparentImage": `${import.meta.env.BASE_URL}images/products/transparent/finger-millet-rava-dosa-mix.webp`,
    "backTransparentImage": null,
    "comboCompositionImage": null,
    "officialUrl": "https://thirufoods.in/product/finger-millet-rava-dosa-mix-300-gram/"
  },
  {
    "id": 5248,
    "slug": "multi-millet-dal-crispy-dosa-mix-300-gram",
    "name": "Multi Millet Dal Crispy Dosa Mix",
    "fullName": "Multi Millet Dal Crispy Dosa Mix 300 gram",
    "weight": "300g",
    "price": 180,
    "regularPrice": 200,
    "discountPercent": 10,
    "inStock": true,
    "category": "dosa-mixes",
    "tags": [
      "Diabetic Friendly Mixes"
    ],
    "isCombo": false,
    "shortDescription": "Enjoy the perfect balance of taste and health with Thiru Foods Multi Millet – Dal Crispy Dosa Mix . Made with nutrient-rich millets and protein-packed dals, this instant mix gives you light, crispy, and wholesome dosas in minutes.",
    "description": [
      "Millets are packed with fiber, minerals, and natural goodness, while dals provide plant-based protein for strength and energy. Together, they make this dosa mix a powerhouse of nutrition—perfect for busy mornings, family dinners, or even as a healthy tiffin option.",
      "Quick and easy to prepare, just mix with water, ferment for a short time if preferred, and cook on your tawa for golden, crispy dosas that everyone will love. A guilt-free, chemical-free, and preservative-free alternative to regular dosa mixes, bringing you traditional flavor with modern convenience."
    ],
    "highlights": [],
    "ingredients": [],
    "preparation": [],
    "comboItems": [],
    "image": `${import.meta.env.BASE_URL}images/products/original/multi-millet-dal-crispy-dosa-mix-300-gram.webp`,
    "gallery": [
      `${import.meta.env.BASE_URL}images/products/original/multi-millet-dal-crispy-dosa-mix-300-gram.webp`,
      `${import.meta.env.BASE_URL}images/products/gallery/multi-millet-dal-crispy-dosa-mix-300-gram-1.webp`,
      `${import.meta.env.BASE_URL}images/products/gallery/multi-millet-dal-crispy-dosa-mix-300-gram-2.webp`,
      `${import.meta.env.BASE_URL}images/products/gallery/multi-millet-dal-crispy-dosa-mix-300-gram-3.webp`,
      `${import.meta.env.BASE_URL}images/products/gallery/multi-millet-dal-crispy-dosa-mix-300-gram-4.webp`,
      `${import.meta.env.BASE_URL}images/products/gallery/multi-millet-dal-crispy-dosa-mix-300-gram-5.webp`,
      `${import.meta.env.BASE_URL}images/products/gallery/multi-millet-dal-crispy-dosa-mix-300-gram-6.webp`
    ],
    "transparentImage": `${import.meta.env.BASE_URL}images/products/transparent/multi-millet-dal-crispy-dosa-mix.webp`,
    "backTransparentImage": null,
    "comboCompositionImage": null,
    "officialUrl": "https://thirufoods.in/product/multi-millet-dal-crispy-dosa-mix-300-gram/"
  },
  {
    "id": 5116,
    "slug": "multi-millet-health-mix-300g",
    "name": "Multi Millet Health Mix",
    "fullName": "Multi Millet Health Mix 300g",
    "weight": "300g",
    "price": 225,
    "regularPrice": 250,
    "discountPercent": 10,
    "inStock": true,
    "category": "breakfast-nutrition",
    "tags": [
      "Diabetic Friendly Mixes",
      "Immunity Boosters",
      "Nutri Mixes"
    ],
    "isCombo": false,
    "shortDescription": "Thiru Foods Multi Millet Health Mix is a wholesome blend of nutrient-rich millets and grains, carefully roasted and ground to perfection. A natural, chemical-free, and delicious drink mix that boosts energy, immunity, and overall health for all ages.",
    "description": [
      "Bring back traditional health with a modern twist! Thiru Foods Multi Millet Health Mix is made with a balanced combination of seven nutritious millets, grains, pulses, and nuts. Each ingredient is carefully selected, roasted, and blended to retain maximum nutrition and flavor.",
      "This health mix is rich in protein, dietary fiber, calcium, iron, and essential minerals—making it an ideal choice for growing children, active adults, and elders. It improves digestion, strengthens bones, supports immunity, and provides long-lasting energy.",
      "Versatile and easy to prepare, it can be enjoyed as a hot porridge, cool drink, or even added to recipes like idlis, dosas, and baked dishes. 100% natural, gluten-free, and free from preservatives or artificial flavors, this mix is a powerhouse of nutrition packed into every spoon."
    ],
    "highlights": [],
    "ingredients": [],
    "preparation": [],
    "comboItems": [],
    "image": `${import.meta.env.BASE_URL}images/products/original/multi-millet-health-mix-300g.webp`,
    "gallery": [
      `${import.meta.env.BASE_URL}images/products/original/multi-millet-health-mix-300g.webp`,
      `${import.meta.env.BASE_URL}images/products/gallery/multi-millet-health-mix-300g-1.webp`,
      `${import.meta.env.BASE_URL}images/products/gallery/multi-millet-health-mix-300g-2.webp`,
      `${import.meta.env.BASE_URL}images/products/gallery/multi-millet-health-mix-300g-3.webp`,
      `${import.meta.env.BASE_URL}images/products/gallery/multi-millet-health-mix-300g-4.webp`,
      `${import.meta.env.BASE_URL}images/products/gallery/multi-millet-health-mix-300g-5.webp`
    ],
    "transparentImage": null,
    "backTransparentImage": null,
    "comboCompositionImage": null,
    "officialUrl": "https://thirufoods.in/product/multi-millet-health-mix-300g/"
  },
  {
    "id": 5113,
    "slug": "mappillai-samba-beetroot-dosa-mix-300g",
    "name": "Mappillai Samba Beetroot Dosa Mix",
    "fullName": "Mappillai Samba Beetroot Dosa Mix 300g",
    "weight": "300g",
    "price": 225,
    "regularPrice": 250,
    "discountPercent": 10,
    "inStock": true,
    "category": "dosa-mixes",
    "tags": [
      "Immunity Boosters"
    ],
    "isCombo": false,
    "shortDescription": "Power-packed with the strength of Mappillai Samba rice and the natural goodness of beetroot, Thiru Foods Mappillai Samba Beetroot Dosa Mix makes soft, nutritious, and tasty dosas in minutes. A healthy twist to your traditional breakfast!",
    "description": [
      "Mappillai Samba, also called the “Bridegroom’s Rice,” is known for boosting energy, stamina, and immunity. Combined with beetroot, which is rich in antioxidants and essential nutrients, this dosa mix becomes a power-packed meal for the whole family.",
      "Preparing dosas has never been easier—just mix with water, let it rest, and cook soft, crispy, and flavorful dosas on your tawa. Perfect for breakfast, dinner, or even a healthy lunchbox option.",
      "A guilt-free, chemical-free, and gluten-free alternative to regular dosa mixes, making traditional cooking simple and nourishing."
    ],
    "highlights": [],
    "ingredients": [],
    "preparation": [],
    "comboItems": [],
    "image": `${import.meta.env.BASE_URL}images/products/original/mappillai-samba-beetroot-dosa-mix-300g.webp`,
    "gallery": [
      `${import.meta.env.BASE_URL}images/products/original/mappillai-samba-beetroot-dosa-mix-300g.webp`,
      `${import.meta.env.BASE_URL}images/products/gallery/mappillai-samba-beetroot-dosa-mix-300g-1.webp`,
      `${import.meta.env.BASE_URL}images/products/gallery/mappillai-samba-beetroot-dosa-mix-300g-2.webp`,
      `${import.meta.env.BASE_URL}images/products/gallery/mappillai-samba-beetroot-dosa-mix-300g-3.webp`,
      `${import.meta.env.BASE_URL}images/products/gallery/mappillai-samba-beetroot-dosa-mix-300g-4.webp`,
      `${import.meta.env.BASE_URL}images/products/gallery/mappillai-samba-beetroot-dosa-mix-300g-5.webp`,
      `${import.meta.env.BASE_URL}images/products/gallery/mappillai-samba-beetroot-dosa-mix-300g-6.webp`
    ],
    "transparentImage": null,
    "backTransparentImage": null,
    "comboCompositionImage": null,
    "officialUrl": "https://thirufoods.in/product/mappillai-samba-beetroot-dosa-mix-300g/"
  },
  {
    "id": 5037,
    "slug": "little-millet-ghee-cashew-pongal-mix",
    "name": "Little Millet Ghee Cashew Pongal Mix",
    "fullName": "Little Millet Ghee Cashew Pongal Mix 300g",
    "weight": "300g",
    "price": 225,
    "regularPrice": 250,
    "discountPercent": 10,
    "inStock": true,
    "category": "traditional-mixes",
    "tags": [],
    "isCombo": false,
    "shortDescription": "Wholesome, delicious, and ready in minutes! Thiru Foods Little Millet Ghee Cashew Pongal Mix blends the goodness of little millet with pure ghee and crunchy cashews for a healthy, gluten-free, and tasty South Indian comfort meal.",
    "description": [
      "Little millet is rich in fiber, iron, and minerals, helping in digestion and energy balance. With the added richness of ghee and crunch of cashews, our Pongal Mix is both nourishing and satisfying. Just add water, cook for a few minutes, and enjoy a warm, comforting bowl of millet Pongal at home.",
      "Ideal for health-conscious families, working professionals, and anyone who wants quick, easy, and nutritious meals without compromising on taste."
    ],
    "highlights": [],
    "ingredients": [],
    "preparation": [],
    "comboItems": [],
    "image": `${import.meta.env.BASE_URL}images/products/original/little-millet-ghee-cashew-pongal-mix.webp`,
    "gallery": [
      `${import.meta.env.BASE_URL}images/products/original/little-millet-ghee-cashew-pongal-mix.webp`,
      `${import.meta.env.BASE_URL}images/products/gallery/little-millet-ghee-cashew-pongal-mix-1.webp`,
      `${import.meta.env.BASE_URL}images/products/gallery/little-millet-ghee-cashew-pongal-mix-2.webp`,
      `${import.meta.env.BASE_URL}images/products/gallery/little-millet-ghee-cashew-pongal-mix-3.webp`,
      `${import.meta.env.BASE_URL}images/products/gallery/little-millet-ghee-cashew-pongal-mix-4.webp`,
      `${import.meta.env.BASE_URL}images/products/gallery/little-millet-ghee-cashew-pongal-mix-5.webp`
    ],
    "transparentImage": `${import.meta.env.BASE_URL}images/products/transparent/little-millet-ghee-cashew-pongal-mix.webp`,
    "backTransparentImage": null,
    "comboCompositionImage": null,
    "officialUrl": "https://thirufoods.in/product/little-millet-ghee-cashew-pongal-mix/"
  }
];

export function getProductBySlug(slug: string): Product | undefined {
  return PRODUCTS.find((p) => p.slug === slug);
}

export function getProductsByCategory(category: StoreCategorySlug): Product[] {
  return PRODUCTS.filter((p) => p.category === category);
}

export function formatINR(amount: number): string {
  return `₹${amount.toLocaleString('en-IN')}`;
}
