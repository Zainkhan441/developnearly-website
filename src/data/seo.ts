import type { Metadata } from "next";

export const SITE_URL = "https://developnearly.online";
export const SITE_NAME = "DevelopNearly";
export const CONTACT_EMAIL = "developnearly@gmail.com";
export const WHATSAPP_PHONE = "+92 313 1134962";

export function pageMetadata({
  title,
  description,
  path,
}: {
  title: string;
  description: string;
  path: string;
}): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title,
      description,
      url: path,
      type: "website",
      siteName: SITE_NAME,
      locale: "en_PK",
      images: [{ url: "/og.png", width: 1200, height: 630, alt: "DevelopNearly digital agency in Karachi, Pakistan" }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: ["/og.png"],
    },
    robots: { index: true, follow: true },
  };
}

export interface SeoFaq {
  q: string;
  a: string;
}

export interface NichePage {
  slug: string;
  title: string;
  description: string;
  eyebrow: string;
  h1: string;
  intro: string[];
  includedTitle: string;
  included: string[];
  audienceTitle: string;
  audience: string[];
  process: string[];
  portfolio: string[];
  faqs: SeoFaq[];
  related: string[];
  serviceName: string;
  servicePath: string;
  whatsappText: string;
}

export const NICHE_PAGES: NichePage[] = [
  {
    slug: "small-business-website-development-pakistan",
    title: "Small Business Website Development in Pakistan | DevelopNearly",
    description:
      "DevelopNearly builds fast mobile friendly websites for small businesses in Pakistan, with WhatsApp ordering, a free demo first and payment only after delivery",
    eyebrow: "SMALL BUSINESS WEBSITES IN PAKISTAN",
    h1: "Small business website development in Pakistan",
    intro: [
      "DevelopNearly is a Karachi based digital agency building websites for small businesses across Pakistan and for clients abroad, from a single shop page to a full online store",
      "Your customers check your website before they call, visit or order, so the site has to load fast on a phone, show what you sell with clear prices and make the next step obvious, whether that is a WhatsApp message, a call or an order",
      "You see a free demo of your own website first, with your name, your products and your photos, and you pay only after delivery when you are happy with the finished site",
    ],
    includedTitle: "What your small business website can include",
    included: [
      "A mobile friendly design built around your products, services and prices",
      "WhatsApp order and enquiry buttons on every important page",
      "A menu, catalogue or price list that is easy to update",
      "Google friendly page titles, headings and descriptions for every page",
      "Contact details, opening hours and a map or directions where they help",
      "An AI assistant that answers common questions and takes orders day and night",
    ],
    audienceTitle: "Built for businesses like yours",
    audience: [
      "Restaurants, cafes and bakeries that take orders on WhatsApp",
      "Salons, clinics and service businesses that take bookings",
      "Shops and small brands that want to sell online without a marketplace fee on every order",
      "Trades and local services that want calls from Google searches in their city",
    ],
    process: [
      "Tell us what you sell and send your photos, menu or price list on WhatsApp",
      "We build a free demo of your website so you can see it on your own phone",
      "You ask for changes and we polish the design, wording and pages with you",
      "After you approve the finished site and pay, we move it to your own domain",
    ],
    portfolio: ["Alaska Restaurant", "New Fine Steel", "Dynamic Gym", "Aysh Collection"],
    faqs: [
      {
        q: "Do I need a website if I already sell on WhatsApp and Instagram?",
        a: "A website gives customers one place to see your full menu or catalogue with prices, find you on Google and order without waiting for a reply, and it keeps working even when a social account has a problem",
      },
      {
        q: "Can I see my website before I pay?",
        a: "Yes, we build a free demo first and you pay only after delivery when you approve the finished website",
      },
      {
        q: "Will my website work properly on phones?",
        a: "Yes, every website is designed for phones first and tested on small screens before it goes live",
      },
      {
        q: "Can customers order through WhatsApp from the website?",
        a: "Yes, order buttons can open WhatsApp with the product already written in the message, so ordering takes one tap",
      },
    ],
    related: ["restaurant-website-whatsapp-ordering-pakistan", "website-redesign-pakistan", "website-development-company-karachi"],
    serviceName: "Small business website development",
    servicePath: "/websites",
    whatsappText: "Hi DevelopNearly! I want a website for my small business. Can I see a free demo?",
  },
  {
    slug: "whatsapp-chatbot-for-orders-pakistan",
    title: "AI Chatbot for Taking Orders in Pakistan | DevelopNearly",
    description:
      "An AI assistant for Pakistani businesses that answers customers on your website or a share link, shows products with prices, takes orders day and night and sends them to your WhatsApp",
    eyebrow: "AI ASSISTANT FOR ORDERS",
    h1: "AI chatbot for taking orders in Pakistan",
    intro: [
      "Most small businesses in Pakistan take orders on WhatsApp, and most of those chats ask the same questions about price, sizes, delivery and timing",
      "DevelopNearly builds an AI assistant trained on your own products and prices, so customers get answers in seconds on your website or through a link you share on Instagram and WhatsApp, see product photos with real prices and place an order without waiting for you to wake up",
      "You try a free demo assistant built for your business first, ask it anything your customers would ask, and pay only after delivery",
    ],
    includedTitle: "What the assistant can do for your business",
    included: [
      "Answer price, size, stock and delivery questions in your customer language",
      "Show product cards with photos, prices and links to the product page",
      "Take the order with name, phone, address and total, then confirm it in the chat",
      "Send every confirmed order to you on WhatsApp so nothing is missed",
      "Book appointments for salons, clinics and service businesses",
      "Hand over to you whenever a customer wants a human",
    ],
    audienceTitle: "Who it helps most",
    audience: [
      "Clothing, perfume and beauty brands selling through WhatsApp",
      "Restaurants and bakeries taking food orders all day",
      "Salons and clinics that lose bookings when nobody replies",
      "Any business where late replies mean lost customers",
    ],
    process: [
      "Share your website, catalogue or price list with us",
      "We build a free demo assistant trained on your products and policies",
      "You test it like a customer and we fix anything that sounds wrong",
      "After approval and payment, we add it to your website or give you your share link",
    ],
    portfolio: ["Aysh Collection", "Alaska Restaurant", "Dynamic Gym"],
    faqs: [
      {
        q: "Will the assistant invent prices or products?",
        a: "No, it answers from your own catalogue and price list, and it says so clearly when something is not available",
      },
      {
        q: "Can it take a complete order by itself?",
        a: "Yes, it collects the product, quantity, name, phone and address, shows the total and asks the customer to confirm before sending the order to you",
      },
      {
        q: "Can I use it without a website?",
        a: "Yes, you get a share link you can put in your Instagram bio, WhatsApp status and posts, and every order still reaches your WhatsApp",
      },
      {
        q: "Can I try it before paying?",
        a: "Yes, the demo assistant for your business is free and you pay only after delivery",
      },
    ],
    related: ["small-business-website-development-pakistan", "restaurant-website-whatsapp-ordering-pakistan", "salon-website-online-booking-pakistan"],
    serviceName: "AI assistant for orders",
    servicePath: "/chatbots",
    whatsappText: "Hi DevelopNearly! I want an AI assistant that takes orders for my business. Can I see a free demo?",
  },
  {
    slug: "restaurant-website-whatsapp-ordering-pakistan",
    title: "Restaurant Website With WhatsApp Ordering in Pakistan | DevelopNearly",
    description:
      "Restaurant and cafe websites in Pakistan with a clear menu, prices, photos and one tap WhatsApp ordering, with a free demo before you pay",
    eyebrow: "RESTAURANT WEBSITES IN PAKISTAN",
    h1: "Restaurant website with WhatsApp ordering in Pakistan",
    intro: [
      "Hungry customers decide fast, they open your menu on their phone, check prices and order from whoever makes it easiest",
      "DevelopNearly builds restaurant, cafe and bakery websites with a clear menu, real food photos, prices on every item and WhatsApp ordering that sends the full order straight to your number",
      "Our Alaska Restaurant website shows the style we build, with menus, atmosphere and reservations in focus, and your free demo is built with your own menu and photos before you pay anything",
    ],
    includedTitle: "What your restaurant website can include",
    included: [
      "A full menu with categories, prices and photos that loads fast on phones",
      "One tap WhatsApp ordering with the dish and quantity already written",
      "Table reservation and catering enquiry forms",
      "Opening hours, location and directions for dine in customers",
      "An AI assistant that answers menu questions and takes orders day and night",
      "Google friendly pages so nearby customers can find you when they search",
    ],
    audienceTitle: "Made for food businesses",
    audience: [
      "Restaurants and cafes that take phone and WhatsApp orders",
      "Bakeries and sweet shops with daily items and custom cakes",
      "Cloud kitchens that need direct orders without heavy marketplace fees",
      "Juice, burger and fast food outlets that live on repeat orders",
    ],
    process: [
      "Send your menu, prices and food photos on WhatsApp",
      "We build a free demo website with your branding and menu",
      "You check it on your phone and ask for changes",
      "After approval and payment, the site goes live on your own domain",
    ],
    portfolio: ["Alaska Restaurant", "Dynamic Gym", "Aysh Collection"],
    faqs: [
      {
        q: "Can customers order without creating an account?",
        a: "Yes, ordering opens WhatsApp with the order already written, so there is no sign up and no password",
      },
      {
        q: "Can I update menu prices myself?",
        a: "Yes, we show you how prices and items are updated, and we can also handle updates for you",
      },
      {
        q: "Do I still need food delivery apps?",
        a: "Delivery apps bring new customers but take a cut of every order, while your own website keeps repeat customers ordering directly from you",
      },
      {
        q: "Can I see a demo with my own menu first?",
        a: "Yes, the demo is free and built with your menu, and you pay only after delivery",
      },
    ],
    related: ["whatsapp-chatbot-for-orders-pakistan", "small-business-website-development-pakistan", "website-redesign-pakistan"],
    serviceName: "Restaurant website development",
    servicePath: "/websites",
    whatsappText: "Hi DevelopNearly! I want a restaurant website with WhatsApp ordering. Can I see a free demo?",
  },
  {
    slug: "website-redesign-pakistan",
    title: "Website Redesign Service in Pakistan | DevelopNearly",
    description:
      "Website redesign in Pakistan for slow, old or hard to use websites, rebuilt fast and mobile friendly with a free demo of the new design first",
    eyebrow: "WEBSITE REDESIGN IN PAKISTAN",
    h1: "Website redesign service in Pakistan",
    intro: [
      "If your website is slow, hard to read on a phone or missing online ordering and booking, customers leave before they ever contact you",
      "DevelopNearly redesigns business websites in Pakistan with a modern look, clear prices and services, fast loading pages and WhatsApp contact on every page, while keeping the content and pages that already work for you",
      "You see a free demo of the new design first, compare it with your current site on your own phone, and pay only after delivery",
    ],
    includedTitle: "What a redesign usually fixes",
    included: [
      "Slow loading pages that make visitors leave",
      "Layouts that break or shrink badly on phones",
      "Missing prices, menus, booking or WhatsApp ordering",
      "Old design that makes a good business look closed or careless",
      "Weak page titles and headings that hide you from Google",
      "Broken links, buttons and contact forms",
    ],
    audienceTitle: "Signs your website needs a redesign",
    audience: [
      "Customers call to ask prices that should already be on the site",
      "Most visitors come from phones but the site was made for a computer",
      "Your competitors look newer and easier to order from",
      "You are embarrassed to share your own website link",
    ],
    process: [
      "Send us your current website link on WhatsApp",
      "We point out the real problems and build a free demo of the new design",
      "You review the demo and ask for changes before anything goes live",
      "After approval and payment, the new site replaces the old one on your domain",
    ],
    portfolio: ["Alaska Restaurant", "New Fine Steel", "Dynamic Gym", "Zelnivo"],
    faqs: [
      {
        q: "Will I lose my current website content?",
        a: "No, we keep your useful text, photos and pages and rebuild them in the new design",
      },
      {
        q: "Can you redesign a website someone else built?",
        a: "Yes, send us the link and we will tell you honestly what needs fixing and what can stay",
      },
      {
        q: "How do I know the new design is better?",
        a: "You compare the free demo with your current site side by side on your phone before paying anything",
      },
      {
        q: "Will the redesign help on Google?",
        a: "Faster pages, clear headings and proper page titles help Google understand and rank your site, and we set those up on every page",
      },
    ],
    related: ["small-business-website-development-pakistan", "website-development-company-karachi", "small-business-website-cost-pakistan"],
    serviceName: "Website redesign",
    servicePath: "/websites",
    whatsappText: "Hi DevelopNearly! My website needs a redesign. Can I see a free demo of a new design?",
  },
  {
    slug: "salon-website-online-booking-pakistan",
    title: "Salon Website With Online Booking in Pakistan | DevelopNearly",
    description:
      "Salon and beauty websites in Pakistan with services, prices, photos and online booking on WhatsApp, with a free demo before you pay",
    eyebrow: "SALON WEBSITES IN PAKISTAN",
    h1: "Salon website with online booking in Pakistan",
    intro: [
      "Clients choose a salon from photos, prices and how easy it is to book, and most of that checking happens on a phone late at night",
      "DevelopNearly builds salon and beauty websites in Pakistan with your services and prices, bridal and party packages, real work photos and booking that lands straight on your WhatsApp",
      "An AI assistant can answer price and timing questions and take the booking while you are busy with a client, and your free demo comes before any payment",
    ],
    includedTitle: "What your salon website can include",
    included: [
      "Services and packages with clear prices for hair, skin, makeup and bridal work",
      "Online booking with service, date and time sent to your WhatsApp",
      "Photo galleries of your real work, organised by service",
      "Opening hours, location and directions",
      "An AI assistant that answers questions and books appointments day and night",
      "Google friendly pages for searches like salon near me in your area",
    ],
    audienceTitle: "Made for beauty businesses",
    audience: [
      "Ladies and gents salons that take bookings on calls and WhatsApp",
      "Bridal makeup artists who need packages and dates in one place",
      "Skin, hair and nail studios selling courses and memberships",
      "Home based beauticians who want a professional booking page",
    ],
    process: [
      "Send your services, prices and best work photos on WhatsApp",
      "We build a free demo website in your salon style",
      "You review it, ask for changes and test the booking yourself",
      "After approval and payment, the site goes live on your own domain",
    ],
    portfolio: ["Aysh Collection", "Alaska Restaurant", "Dynamic Gym"],
    faqs: [
      {
        q: "How does online booking reach me?",
        a: "The client picks a service, date and time, and the booking arrives on your WhatsApp with their name and number",
      },
      {
        q: "Can clients see prices before booking?",
        a: "Yes, every service and package can show its price, which saves you from answering the same question all day",
      },
      {
        q: "Can the assistant book appointments by itself?",
        a: "Yes, the AI assistant can answer questions, suggest services and collect the booking details for you",
      },
      {
        q: "Can I see my salon website before paying?",
        a: "Yes, the demo is free and you pay only after delivery",
      },
    ],
    related: ["whatsapp-chatbot-for-orders-pakistan", "small-business-website-development-pakistan", "clinic-website-appointment-booking-pakistan"],
    serviceName: "Salon website development",
    servicePath: "/websites",
    whatsappText: "Hi DevelopNearly! I want a salon website with online booking. Can I see a free demo?",
  },
  {
    slug: "clinic-website-appointment-booking-pakistan",
    title: "Clinic Website With Appointment Booking in Pakistan | DevelopNearly",
    description:
      "Clinic and doctor websites in Pakistan with services, timings, fees and appointment booking on WhatsApp, with a free demo before you pay",
    eyebrow: "CLINIC WEBSITES IN PAKISTAN",
    h1: "Clinic website with appointment booking in Pakistan",
    intro: [
      "Patients search for a clinic, check the doctor, timings and fees, and book with whoever answers first",
      "DevelopNearly builds clinic, dental and physiotherapy websites in Pakistan with doctor profiles, services and fees, clinic timings and appointment booking that arrives on your WhatsApp",
      "An AI assistant can answer timing and fee questions and collect appointment requests after hours, and you see a free demo before paying anything",
    ],
    includedTitle: "What your clinic website can include",
    included: [
      "Doctor and specialist profiles with qualifications and timings",
      "Services and treatments with clear fees where you want them shown",
      "Appointment booking with name, phone, service and preferred time",
      "Clinic location, directions and parking information",
      "An AI assistant that answers common questions and takes appointment requests",
      "Google friendly pages for clinic searches in your city and area",
    ],
    audienceTitle: "Made for healthcare practices",
    audience: [
      "General clinics and family physicians",
      "Dental clinics offering implants, braces and cosmetic work",
      "Physiotherapy, skin and laser clinics with packages",
      "Diagnostic labs that want test lists and home sample booking",
    ],
    process: [
      "Send your services, doctor details, timings and fees on WhatsApp",
      "We build a free demo website for your clinic",
      "You review every page and test the appointment booking",
      "After approval and payment, the site goes live on your own domain",
    ],
    portfolio: ["Dynamic Gym", "New Fine Steel", "Alaska Restaurant"],
    faqs: [
      {
        q: "How do appointment requests reach the clinic?",
        a: "Each request arrives on your WhatsApp with the patient name, phone, service and preferred time, ready to confirm",
      },
      {
        q: "Can we show consultation fees on the website?",
        a: "Yes, fees can be shown for every service, or kept on request if you prefer",
      },
      {
        q: "Can the assistant answer patient questions at night?",
        a: "Yes, it answers timings, fees and service questions and collects appointment requests while the clinic is closed",
      },
      {
        q: "Can I see the clinic website before paying?",
        a: "Yes, the demo is free and payment happens only after delivery",
      },
    ],
    related: ["salon-website-online-booking-pakistan", "whatsapp-chatbot-for-orders-pakistan", "small-business-website-development-pakistan"],
    serviceName: "Clinic website development",
    servicePath: "/websites",
    whatsappText: "Hi DevelopNearly! I want a clinic website with appointment booking. Can I see a free demo?",
  },
  {
    slug: "faceless-youtube-documentary-editor",
    title: "Faceless YouTube Documentary Editor | DevelopNearly",
    description:
      "Documentary and faceless YouTube video editing from your script and voiceover, with visuals matched to every sentence and a free sample edit first",
    eyebrow: "FACELESS YOUTUBE DOCUMENTARY EDITING",
    h1: "Faceless YouTube documentary editor",
    intro: [
      "Faceless documentary channels live or die on pacing, the visuals have to match the narration sentence by sentence and change before the viewer gets bored",
      "DevelopNearly edits long form documentary and explainer videos from your script and voiceover, with researched visuals, maps, charts, captions and sound design that keeps viewers watching",
      "You get a free sample edit first, from your own script, so you can judge the style before paying for a full video",
    ],
    includedTitle: "What is included in every documentary edit",
    included: [
      "Visuals matched to the narration, changing every few seconds",
      "Maps, timelines, charts and labels where the story needs them",
      "Clean captions and on screen text that is easy to read on phones",
      "Music kept low under the voice, with sound effects where they help",
      "A strong opening hook in the first seconds of the video",
      "Free revisions until the edit matches your channel style",
    ],
    audienceTitle: "Channels we edit for",
    audience: [
      "History, geography and documentary channels",
      "Business, money and true crime explainer channels",
      "Animated story and stick figure history channels",
      "Creators who record voiceover and need a reliable editor",
    ],
    process: [
      "Send your script and voiceover, or just the script if you need guidance",
      "We edit a free sample from your own material",
      "You review the sample and we match your channel style",
      "Full videos are delivered ready to upload, and you pay after delivery",
    ],
    portfolio: ["Knives: 8 EDC Pocket Knives", "A380", "Tesla Airless Tire"],
    faqs: [
      {
        q: "Do you edit from script and voiceover only?",
        a: "Yes, send the script and voiceover and we handle visuals, pacing, captions, music and sound design",
      },
      {
        q: "Can I see a sample before paying?",
        a: "Yes, the first sample edit from your own script is free",
      },
      {
        q: "How long can the videos be?",
        a: "We edit long form videos of ten minutes and more, as well as Shorts cut from the same material",
      },
      {
        q: "Will the style match my channel?",
        a: "Send two or three videos you like and we match the pacing, captions and visual style to your channel",
      },
    ],
    related: ["small-business-website-development-pakistan", "website-development-company-karachi"],
    serviceName: "Faceless YouTube documentary editing",
    servicePath: "/video",
    whatsappText: "Hi DevelopNearly! I need a faceless YouTube documentary editor. Can I get a free sample edit?",
  },
  {
    slug: "website-development-company-karachi",
    title: "Website Development Company in Karachi | DevelopNearly",
    description:
      "DevelopNearly is a Karachi based digital agency building business websites, online stores and AI assistants for clients in Pakistan and abroad",
    eyebrow: "WEBSITE DEVELOPMENT IN KARACHI",
    h1: "Website development company in Karachi",
    intro: [
      "DevelopNearly is a digital agency based in Karachi, Pakistan, building websites, editing videos and setting up AI assistants for businesses and creators",
      "We work with restaurants, salons, clinics, shops, gyms and service businesses that need a fast website with WhatsApp ordering or booking, and with international clients who want the same quality fully online",
      "Every project starts with a free demo of your own website, so you see exactly what you are getting before you pay after delivery",
    ],
    includedTitle: "What we build in Karachi and beyond",
    included: [
      "Business websites and landing pages that load fast on phones",
      "Online stores with product pages and WhatsApp ordering",
      "Restaurant, salon and clinic websites with booking built in",
      "Website redesigns for slow or outdated websites",
      "AI assistants that answer customers and take orders day and night",
      "Documentary and faceless YouTube video editing for creators",
    ],
    audienceTitle: "Who we work with",
    audience: [
      "Karachi businesses that want customers from Google and WhatsApp",
      "Small brands across Pakistan selling through social media",
      "Creators and faceless channels that need a dependable editor",
      "International clients who want clear communication and fair pricing",
    ],
    process: [
      "Message us on WhatsApp and tell us what your business needs",
      "We build a free demo website with your name, products and photos",
      "You review it on your phone and ask for changes",
      "After approval and payment, your site goes live on your own domain",
    ],
    portfolio: ["Alaska Restaurant", "New Fine Steel", "Dynamic Gym", "Zelnivo", "Aysh Collection"],
    faqs: [
      {
        q: "Are you based in Karachi?",
        a: "Yes, DevelopNearly works from Karachi, Pakistan, and serves clients across Pakistan and abroad fully online",
      },
      {
        q: "Do you only build websites?",
        a: "No, we also edit documentary and faceless YouTube videos and build AI assistants that answer customers and take orders",
      },
      {
        q: "Can I see my website before paying?",
        a: "Yes, every website project starts with a free demo and you pay only after delivery",
      },
      {
        q: "How do we start?",
        a: "Send a WhatsApp message with your business name and what you sell, and we will reply with the next step",
      },
    ],
    related: ["small-business-website-development-pakistan", "website-redesign-pakistan", "small-business-website-cost-pakistan"],
    serviceName: "Website development in Karachi",
    servicePath: "/websites",
    whatsappText: "Hi DevelopNearly! I am in Karachi and I want a website for my business. Can I see a free demo?",
  },
  {
    slug: "small-business-website-cost-pakistan",
    title: "How Much Does a Small Business Website Cost in Pakistan | DevelopNearly",
    description:
      "What decides the cost of a small business website in Pakistan, from pages and online ordering to design and content, explained honestly with no invented prices",
    eyebrow: "WEBSITE COST GUIDE FOR PAKISTAN",
    h1: "How much does a small business website cost in Pakistan?",
    intro: [
      "There is no single honest price for a small business website in Pakistan, because a five page shop website and a full online store with payments are very different amounts of work",
      "This guide explains what actually decides the cost, so you can compare quotes properly and avoid paying for things your business does not need",
      "DevelopNearly gives one clear fixed quote for your project after seeing what you need, and the free demo comes before any payment",
    ],
    includedTitle: "What decides the price of your website",
    included: [
      "Number of pages, a one page site costs less than a full catalogue",
      "Online ordering or booking, WhatsApp ordering is simpler than card payments",
      "Design level, a clean template style costs less than a fully custom design",
      "Content, ready photos and prices speed everything up and lower the cost",
      "Extra features like an AI assistant, multiple languages or a blog",
      "Domain and hosting, which you should always own in your own name",
    ],
    audienceTitle: "How to compare quotes fairly",
    audience: [
      "Ask what pages and features are included in writing",
      "Ask who owns the domain and hosting accounts",
      "Ask how many revisions are included before extra charges",
      "Ask to see real finished websites, not only screenshots",
      "Be careful with quotes that promise top Google rankings quickly",
    ],
    process: [
      "Tell us what you sell and what the website must do",
      "We build a free demo so you can judge the quality yourself",
      "You get one clear fixed quote for the full website",
      "You pay only after delivery, when the finished site is approved",
    ],
    portfolio: ["Alaska Restaurant", "Aysh Collection", "Dynamic Gym", "New Fine Steel"],
    faqs: [
      {
        q: "Why do website quotes vary so much in Pakistan?",
        a: "Because the work varies, pages, ordering, design and content change the hours involved, and some quotes hide domain, hosting or revision charges that appear later",
      },
      {
        q: "Is a free demo really free?",
        a: "Yes, we build a demo of your website first and you pay only after delivery if you approve the finished site",
      },
      {
        q: "Do I own my domain and website?",
        a: "Yes, the domain and hosting should be in your name, and after payment the website and its logins are handed over to you",
      },
      {
        q: "What is the cheapest way to start?",
        a: "Start with the pages customers actually need, usually home, services or menu, prices and contact with WhatsApp ordering, then add features as the business grows",
      },
    ],
    related: ["small-business-website-development-pakistan", "website-redesign-pakistan", "website-development-company-karachi"],
    serviceName: "Small business website development",
    servicePath: "/websites",
    whatsappText: "Hi DevelopNearly! I want a quote for a small business website. Can I see a free demo first?",
  },
];

export function nicheBySlug(slug: string): NichePage | undefined {
  return NICHE_PAGES.find((p) => p.slug === slug);
}

export const HOME_FAQS: SeoFaq[] = [
  {
    q: "What does DevelopNearly do?",
    a: "DevelopNearly builds websites, edits documentary and faceless YouTube videos and sets up AI assistants that answer customers and take orders for businesses in Pakistan and abroad",
  },
  {
    q: "Where is DevelopNearly based?",
    a: "DevelopNearly works from Karachi, Pakistan, and serves clients across Pakistan and internationally, fully online",
  },
  {
    q: "Can I see a demo before I pay?",
    a: "Yes, website and AI assistant projects start with a free demo built for your business, video projects start with a free sample edit, and you pay only after delivery",
  },
  {
    q: "How do I contact DevelopNearly?",
    a: `Message us on WhatsApp at ${WHATSAPP_PHONE} or email ${CONTACT_EMAIL} and tell us what your business needs`,
  },
];

export function faqSchema(faqs: SeoFaq[]) {
  return {
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
}

export function serviceSchema(name: string, description: string, path: string) {
  return {
    "@type": "Service",
    name,
    description,
    url: `${SITE_URL}${path}`,
    provider: { "@id": `${SITE_URL}/#organization` },
    areaServed: [
      { "@type": "City", name: "Karachi" },
      { "@type": "Country", name: "Pakistan" },
    ],
  };
}

export function breadcrumbSchema(name: string, path: string) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
      { "@type": "ListItem", position: 2, name, item: `${SITE_URL}${path}` },
    ],
  };
}

export function jsonLdScript(data: unknown) {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}
