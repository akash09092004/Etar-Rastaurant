export const socialLinks = [
  { label: 'Facebook', href: '#', short: 'f' },
  { label: 'X', href: '#', short: 'X' },
  { label: 'LinkedIn', href: '#', short: 'in' },
  { label: 'WhatsApp', href: '#', short: '◔' },
]

export const stats = [
  { value: '25+', label: 'Years of fine dining excellence' },
  { value: '120+', label: 'Signature dishes and drinks' },
  { value: '5K+', label: 'Happy guests every month' },
  { value: '4.9', label: 'Average rating from customers' },
]

export const homeFeatures = [
  {
    title: 'Fresh Seafood Every Day',
    text: 'Our chefs select premium ingredients daily to bring authentic flavor, elegant plating, and unforgettable dining moments.',
  },
  {
    title: 'Premium Dining Ambience',
    text: 'Warm lighting, artistic interiors, and comfortable seating create a premium restaurant experience for family, friends, and events.',
  },
  {
    title: 'Easy Online Reservations',
    text: 'Book your table, discover our seasonal menus, and enjoy curated dining packages with seamless service.',
  },
]

export const aboutHighlights = [
  'Luxury interior with premium dark and gold styling',
  'Fresh seafood, coffee, desserts, and chef specials',
  'Private dining, events, and curated tasting menus',
  'Experienced chefs with modern and traditional fusion',
]

export const contactCards = [
  { title: 'Visit Our Restaurant', value: '221 Premium Avenue, Gourmet Street, Delhi' },
  { title: 'Call Us', value: '+91 98765 43210' },
  { title: 'Email Us', value: 'hello@etarrestaurant.com' },
  { title: 'Opening Hours', value: 'Daily: 9:00 AM - 12:00 PM' },
]

export const menuStructure = [
  { label: 'Home', path: '/' },
  { label: 'About', path: '/about' },
  {
    label: 'Menu',
    path: '#',
    children: [
      { label: 'Restaurant Menu', path: '/menu/restaurant-menu' },
      { label: 'Coffee Menu', path: '/menu/coffee-menu' },
    ],
  },
  {
    label: 'Pages',
    path: '#',
    children: [
      { label: 'Services', path: '/pages/services' },
      { label: 'Portfolio', path: '/pages/portfolio' },
      { label: 'Book A Table', path: '/pages/book-a-table' },
      { label: 'Our Chef', path: '/pages/our-chef' },
      { label: 'Testimonials', path: '/pages/testimonials' },
      { label: 'Our History', path: '/pages/our-history' },
      { label: 'Pricing Plan', path: '/pages/pricing-plan' },
      { label: 'Gallery', path: '/pages/gallery' },
      { label: 'FAQ', path: '/pages/faq' },
      { label: 'Terms & Conditions', path: '/pages/terms-conditions' },
      { label: 'Privacy Policy', path: '/pages/privacy-policy' },
      { label: '404 Error', path: '/pages/error-404' },
    ],
  },
  {
    label: 'Shop',
    path: '#',
    children: [
      { label: 'Shop Left Sidebar', path: '/shop/left-sidebar' },
      { label: 'Shop Right Sidebar', path: '/shop/right-sidebar' },
      { label: 'Shop Grid', path: '/shop/grid' },
      { label: 'Shop Details', path: '/shop/details' },
      { label: 'Cart', path: '/shop/cart' },
      { label: 'Wishlist', path: '/shop/wishlist' },
      { label: 'Checkout', path: '/shop/checkout' },
      { label: 'My Account', path: '/shop/my-account' },
    ],
  },
  {
    label: 'Blog',
    path: '#',
    children: [
      { label: 'Blog Left Sidebar', path: '/blog/left-sidebar' },
      { label: 'Blog Right Sidebar', path: '/blog/right-sidebar' },
      { label: 'Blog Grid', path: '/blog/grid' },
      { label: 'Blog Layout', path: '/blog/layout' },
      {
        label: 'Blog Details Layout',
        path: '/blog/details-layout',
        children: [
          { label: 'Blog Details Left Sidebar', path: '/blog/details-left-sidebar' },
          { label: 'Blog Details Right Sidebar', path: '/blog/details-right-sidebar' },
          { label: 'Blog Details Without Sidebar', path: '/blog/details-without-sidebar' },
        ],
      },
    ],
  },
  { label: 'Contact', path: '/contact' },
]

const generic = {
  menuRestaurant: {
    title: 'Restaurant Menu',
    subtitle: 'Chef-curated flavors for lunch, dinner, and celebration nights.',
    image: '/assets/img/about/promo-1.webp',
  },
  coffeeMenu: {
    title: 'Coffee Menu',
    subtitle: 'Speciality coffee, handcrafted beverages, and premium desserts.',
    image: '/assets/img/about/promo-2.webp',
  },
  services: {
    title: 'Our Services',
    subtitle: 'Experience table reservations, event planning, private dining, and curated catering.',
    image: '/assets/img/about/about-img-1.webp',
  },
  portfolio: {
    title: 'Portfolio',
    subtitle: 'Explore our featured presentations, venue styling, and chef signature plating.',
    image: '/assets/img/gallery/gallery-1.webp',
  },
  book: {
    title: 'Book A Table',
    subtitle: 'Reserve luxury dining spaces for family evenings, corporate dinners, and celebrations.',
    image: '/assets/img/about/reservation-1.webp',
  },
  chef: {
    title: 'Our Chef',
    subtitle: 'Meet our master chefs blending global techniques with timeless taste.',
    image: '/assets/img/chef.webp',
  },
  testimonials: {
    title: 'Testimonials',
    subtitle: 'Real stories from guests who enjoyed our premium hospitality.',
    image: '/assets/img/blog/author-1.webp',
  },
  history: {
    title: 'Our History',
    subtitle: 'A journey of culinary heritage, premium service, and memorable experiences.',
    image: '/assets/img/history/history-1.webp',
  },
  pricing: {
    title: 'Pricing Plan',
    subtitle: 'Discover curated dining packages for couples, families, and events.',
    image: '/assets/img/about/promo-3.webp',
  },
  gallery: {
    title: 'Gallery',
    subtitle: 'A visual taste of our dishes, ambience, events, and artistry.',
    image: '/assets/img/gallery/gallery-4.webp',
  },
  faq: {
    title: 'Frequently Asked Questions',
    subtitle: 'Quick answers about reservations, menu choices, timings, and events.',
    image: '/assets/img/about/faq-bg.webp',
  },
  terms: {
    title: 'Terms & Conditions',
    subtitle: 'Read our booking, cancellation, and dining policy information.',
    image: '/assets/img/breadcrumb/br-shape-3.webp',
  },
  privacy: {
    title: 'Privacy Policy',
    subtitle: 'Your data and reservation details are handled with care and security.',
    image: '/assets/img/breadcrumb/br-shape-1.webp',
  },
  error404: {
    title: '404 Error',
    subtitle: 'This page was not found, but our menu is always full of surprises.',
    image: '/assets/img/404.webp',
  },
  shopLeft: {
    title: 'Shop Left Sidebar',
    subtitle: 'Browse premium dining products, sauces, gift packs, and table accessories.',
    image: '/assets/img/blog/blog-1.webp',
  },
  shopRight: {
    title: 'Shop Right Sidebar',
    subtitle: 'Explore elegant collections with intuitive layouts and premium presentation.',
    image: '/assets/img/blog/blog-2.webp',
  },
  shopGrid: {
    title: 'Shop Grid',
    subtitle: 'Clean grid showcase of trending products and restaurant picks.',
    image: '/assets/img/blog/blog-3.webp',
  },
  shopDetails: {
    title: 'Shop Details',
    subtitle: 'Detailed view for featured products, ingredients, and pairing suggestions.',
    image: '/assets/img/blog/blog-4.webp',
  },
  cart: {
    title: 'Cart',
    subtitle: 'Review selected premium items before secure checkout.',
    image: '/assets/img/blog/post-thumb-1.webp',
  },
  wishlist: {
    title: 'Wishlist',
    subtitle: 'Save favorites and premium finds for your next order.',
    image: '/assets/img/blog/post-thumb-2.webp',
  },
  checkout: {
    title: 'Checkout',
    subtitle: 'Fast and secure checkout designed for a smooth premium experience.',
    image: '/assets/img/blog/post-thumb-3.webp',
  },
  account: {
    title: 'My Account',
    subtitle: 'Track orders, update details, and manage preferences in one place.',
    image: '/assets/img/about/contact-shape.webp',
  },
  blogLeft: {
    title: 'Blog Left Sidebar',
    subtitle: 'Stories, recipes, culinary tips, and restaurant inspiration.',
    image: '/assets/img/blog/blog-5.webp',
  },
  blogRight: {
    title: 'Blog Right Sidebar',
    subtitle: 'Featured editorial content with curated reading experience.',
    image: '/assets/img/blog/blog-6.webp',
  },
  blogGrid: {
    title: 'Blog Grid',
    subtitle: 'A premium grid of articles, stories, chef notes, and dining trends.',
    image: '/assets/img/blog/blog-7.webp',
  },
  blogLayout: {
    title: 'Blog Layout',
    subtitle: 'Modern blog layout with engaging visuals and readable structure.',
    image: '/assets/img/blog/blog-8.webp',
  },
  blogDetailsLayout: {
    title: 'Blog Details Layout',
    subtitle: 'Detailed story layout built for beautiful reading and elegant presentation.',
    image: '/assets/img/blog/single-blog-1.webp',
  },
  blogDetailsLeft: {
    title: 'Blog Details Left Sidebar',
    subtitle: 'Detailed blog story with supporting information on the left.',
    image: '/assets/img/blog/single-blog-1.webp',
  },
  blogDetailsRight: {
    title: 'Blog Details Right Sidebar',
    subtitle: 'Detailed blog story with recommended content on the right.',
    image: '/assets/img/blog/single-blog-1.webp',
  },
  blogDetailsWithout: {
    title: 'Blog Details Without Sidebar',
    subtitle: 'Clean distraction-free reading page for premium blog experiences.',
    image: '/assets/img/blog/single-blog-1.webp',
  },
}

export const pageConfigs = [
  { path: '/menu/restaurant-menu', key: 'menuRestaurant' },
  { path: '/menu/coffee-menu', key: 'coffeeMenu' },
  { path: '/pages/services', key: 'services' },
  { path: '/pages/portfolio', key: 'portfolio' },
  { path: '/pages/book-a-table', key: 'book' },
  { path: '/pages/our-chef', key: 'chef' },
  { path: '/pages/testimonials', key: 'testimonials' },
  { path: '/pages/our-history', key: 'history' },
  { path: '/pages/pricing-plan', key: 'pricing' },
  { path: '/pages/gallery', key: 'gallery' },
  { path: '/pages/faq', key: 'faq' },
  { path: '/pages/terms-conditions', key: 'terms' },
  { path: '/pages/privacy-policy', key: 'privacy' },
  { path: '/pages/error-404', key: 'error404' },
  { path: '/shop/left-sidebar', key: 'shopLeft' },
  { path: '/shop/right-sidebar', key: 'shopRight' },
  { path: '/shop/grid', key: 'shopGrid' },
  { path: '/shop/details', key: 'shopDetails' },
  { path: '/shop/cart', key: 'cart' },
  { path: '/shop/wishlist', key: 'wishlist' },
  { path: '/shop/checkout', key: 'checkout' },
  { path: '/shop/my-account', key: 'account' },
  { path: '/blog/left-sidebar', key: 'blogLeft' },
  { path: '/blog/right-sidebar', key: 'blogRight' },
  { path: '/blog/grid', key: 'blogGrid' },
  { path: '/blog/layout', key: 'blogLayout' },
  { path: '/blog/details-layout', key: 'blogDetailsLayout' },
  { path: '/blog/details-left-sidebar', key: 'blogDetailsLeft' },
  { path: '/blog/details-right-sidebar', key: 'blogDetailsRight' },
  { path: '/blog/details-without-sidebar', key: 'blogDetailsWithout' },
].map((item) => ({ ...item, ...generic[item.key] }))
