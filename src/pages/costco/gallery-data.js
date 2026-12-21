const img = (name) => `/images/costco/${name}.png`
const recording = (name) => ({
  src: `/images/costco/${name}-poster.png`,
  video: `/images/costco/${name}.mp4`,
})
export const galleryAreas = [
  {
    id: 'landing',
    tab: 'landing page',
    eyebrow: 'MY WORK !',
    title: 'A clearer starting point for every trip',
    body: 'Repeated links, competing promotions, and inconsistent styling made the old landing page harder to scan. I moved What’s New up and grouped the rest into clear sections.',
    screens: [
      {
        label: 'Original Explore tab',
        stage: 'before',
        src: img('original-explore'),
      },
      { label: 'What’s New up front', stage: 'after', src: img('whats-new') },
      {
        label: 'Department browsing',
        stage: 'after',
        src: img('department-browsing'),
      },
      // The Figma frame for this screen is empty; this uses the remaining landing-page screenshot.
      {
        label: 'Selected For You',
        stage: 'after',
        src: img('selected-for-you'),
      },
    ],
    hmw: [
      {
        title: 'HMW 01 · Reduce overload',
        body: 'Use consistent product cards and a clearer page hierarchy.',
      },
      {
        title: 'HMW 02 · Surface useful features',
        body: 'Bring What’s New and priority actions higher on the page.',
      },
      {
        title: 'HMW 03 · Save time',
        body: 'Use purchase-based recommendations to make browsing more relevant.',
      },
    ],
  },
  {
    id: 'shop',
    tab: 'shop',
    eyebrow: 'TEAM WORK   /   SHOPPING',
    title: 'Get to the right aisle faster',
    body: 'The team brought popular categories forward, added search suggestions, and made sorting and filtering easier to scan.',
    screens: [
      { label: 'Original Shop', stage: 'before', src: img('original-shop') },
      {
        label: 'Popular categories',
        stage: 'after',
        src: img('popular-categories'),
      },
      {
        label: 'Suggested searches',
        stage: 'after',
        src: img('suggested-searches'),
      },
      { label: 'Sort and filter', stage: 'after', src: img('sort-and-filter') },
    ],
    hmw: [
      {
        title: 'HMW 01 · Reduce overload',
        body: 'Make categories and filters easier to understand.',
      },
      {
        title: 'HMW 02 · Surface useful features',
        body: 'Give popular categories a prominent entry point.',
      },
      {
        title: 'HMW 03 · Save time',
        body: 'Narrow results with suggestions and filters.',
      },
    ],
  },
  {
    id: 'warehouse',
    tab: 'warehouse',
    eyebrow: 'TEAM WORK   /   WAREHOUSE',
    title: 'Know what to expect before arriving',
    body: 'The team reorganized warehouse information around trip planning, with crowd levels, store details, and a path to a store map.',
    screens: [
      {
        label: 'Original Warehouse',
        stage: 'before',
        src: '/images/costco/original-warehouse.jpg',
      },
      {
        label: 'Crowd and warehouse info',
        stage: 'after',
        src: img('crowd-and-warehouse-info'),
      },
      {
        label: 'Store details and map',
        stage: 'after',
        ...recording('store-details-and-map'),
      },
    ],
    hmw: [
      {
        title: 'HMW 01 · Reduce overload',
        body: 'Show crowd levels before shoppers arrive.',
      },
      {
        title: 'HMW 02 · Surface useful features',
        body: 'Make store details and hours easier to find.',
      },
      {
        title: 'HMW 03 · Save time',
        body: 'Give shoppers a path to the store map.',
      },
    ],
  },
  {
    id: 'services',
    tab: 'services',
    eyebrow: 'TEAM WORK   /   SERVICES',
    title: 'Give Costco services their own home',
    body: 'Tools that used to sit in Warehouse have a dedicated Services area. ReMember Services are grouped separately so they’re easier to find.',
    screens: [
      {
        label: 'Services in Warehouse',
        stage: 'before',
        src: '/images/costco/original-warehouse.jpg',
      },
      {
        label: 'Main and ReMember services',
        stage: 'after',
        src: img('main-and-remember-services'),
      },
    ],
    hmw: [
      {
        title: 'HMW 01 · Reduce overload',
        body: 'Separate main services from ReMember Services.',
      },
      {
        title: 'HMW 02 · Surface useful features',
        body: 'Give Services a dedicated place in the navigation.',
      },
    ],
  },
  {
    id: 'account',
    tab: 'account & lists',
    eyebrow: 'TEAM WORK   /   ACCOUNT',
    title: 'Make membership and lists easier to reach',
    body: 'The redesign puts the digital membership card up front and keeps creating and managing lists inside the app.',
    screens: [
      {
        label: 'Original account area',
        stage: 'before',
        src: img('original-account'),
      },
      {
        label: 'Membership and lists',
        stage: 'after',
        src: img('membership-and-lists'),
      },
      {
        label: 'Create a new list',
        stage: 'after',
        src: img('create-a-new-list'),
      },
      {
        label: 'Manage saved lists',
        stage: 'after',
        src: img('manage-saved-lists'),
      },
    ],
    hmw: [
      {
        title: 'HMW 02 · Surface useful features',
        body: 'Show the membership card and lists on the main account screen.',
      },
      {
        title: 'HMW 03 · Save time',
        body: 'Create and find saved lists without leaving the app.',
      },
    ],
  },
  {
    id: 'cart',
    tab: 'cart & items',
    eyebrow: 'TEAM WORK   /   PRODUCT & CART',
    title: 'Make the next step clear from item to cart',
    body: 'In testing, adding groceries could send shoppers into Same-Day. The team explored a clearer Add to Cart action and more visible fulfillment options.',
    screens: [
      {
        label: 'Product and Add to Cart',
        stage: 'after',
        ...recording('product-and-add-to-cart'),
      },
      {
        label: 'Fulfillment options',
        stage: 'after',
        ...recording('fulfillment-options'),
      },
      {
        label: 'Cart and checkout',
        stage: 'after',
        ...recording('cart-and-checkout'),
      },
    ],
    hmw: [
      {
        title: 'HMW 01 · Reduce overload',
        body: 'Present fulfillment choices together.',
      },
      {
        title: 'HMW 02 · Surface useful features',
        body: 'Keep Add to Cart visible on the item screen.',
      },
      {
        title: 'HMW 03 · Save time',
        body: 'Add to a list or save for later from the cart.',
      },
    ],
  },
]
