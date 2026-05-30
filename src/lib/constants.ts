export const BUSINESS = {
  name: "A Little Bit Of Everything Lawncare LLC",
  displayName: "A Little Bit Of Everything",
  tagline: "No job is too big or small",
  owner: "Bradley V. Church",
  phone: "(863) 513-4939",
  phoneHref: "tel:+18635134939",
  address: "132 W Stuart Ave #4, Lake Wales, FL 33853",
  city: "Lake Wales",
  state: "FL",
  zip: "33853",
  serviceArea: "Lake Wales & greater Polk County, FL",
  hours: "Open 24 hours · 7 days a week",
  founded: "June 17, 2021",
  googleRating: 5.0,
  googleReviewCount: 3,
  bbbRating: "A+",
  facebook: "https://www.facebook.com/profile.php?id=100075642507825",
  googleMaps: "https://maps.google.com/?cid=6775728132485953189",
  bbb: "https://www.bbb.org/us/fl/lake-wales/profile/landscape-contractors/a-little-bit-of-everything-lawncare-llc-0733-235979663",
} as const;

export const SERVICES = [
  {
    slug: "landscaping",
    name: "Landscaping",
    tagline: "Custom designs rooted in Florida living",
    icon: "Sprout",
    description:
      "Professional landscaping tailored to Florida's climate — from design concepts to full installations. We shape your outdoor space into something you'll love coming home to.",
    useCases: ["New home landscape design", "Property refresh", "Curb appeal upgrades", "Commercial grounds"],
    group: "outdoor",
    featured: false,
    image: "/images/483488959_663522879512456_6466250876940862082_n.jpg",
  },
  {
    slug: "lawn-care",
    name: "Lawn Care & Maintenance",
    tagline: "Consistent, reliable, picture-perfect",
    icon: "Scissors",
    description:
      "Scheduled mowing, edging, trimming, and blowing — done right, every time. Leyah Childress says it best: 'They came when they said they would and did what they said they would.'",
    useCases: ["Weekly & biweekly mowing", "Edging & trimming", "Seasonal clean-ups", "Fertilization"],
    group: "outdoor",
    featured: false,
    image: "/images/482226646_664388369425907_6666500841442618230_n.jpg",
  },
  {
    slug: "pressure-washing",
    name: "Pressure Washing",
    tagline: "Restore your surfaces to showroom condition",
    icon: "Droplets",
    description:
      "We blast away years of grime, mold, and mildew from driveways, sidewalks, patios, fences, and home exteriors. The results speak for themselves.",
    useCases: ["Driveways & walkways", "House exteriors", "Patios & decks", "Pool areas"],
    group: "surfaces",
    featured: false,
    image: "/images/477601199_669582268826018_8175121806368406357_n.jpg",
  },
  {
    slug: "sod-installation",
    name: "Sod Installation",
    tagline: "Instant lawn, guaranteed to take root",
    icon: "Layers",
    description:
      "Get a lush, green lawn overnight with professional sod installation. We prep the ground, lay and roll the sod, and leave you with a yard ready to enjoy.",
    useCases: ["New construction", "Lawn replacement", "Bare patch repair", "Full yard renovation"],
    group: "outdoor",
    featured: false,
    image: "/images/482321018_664096449455099_4289142875263356697_n.jpg",
  },
  {
    slug: "grade-work",
    name: "Grade Work",
    tagline: "The foundation every great yard needs",
    icon: "Mountain",
    description:
      "Proper grading prevents flooding, erosion, and dead zones. We level, slope, and contour your land to drain correctly and support healthy growth.",
    useCases: ["Drainage solutions", "Yard leveling", "Pre-sod prep", "Slope correction"],
    group: "outdoor",
    featured: false,
    image: "/images/482978972_664375776093833_3093934947921787433_n.jpg",
  },
  {
    slug: "specialty-concrete",
    name: "Specialty Concrete",
    tagline: "Durable craftsmanship that lasts decades",
    icon: "Square",
    description:
      "From decorative stamped concrete to functional pads and walkways, our specialty concrete work elevates your property's value and visual appeal.",
    useCases: ["Driveways", "Patios & walkways", "Stamped decorative", "Retaining structures"],
    group: "surfaces",
    featured: false,
    image: "/images/657355183_954868687044539_5151272525222711128_n.jpg",
  },
  {
    slug: "tree-removal",
    name: "Tree Removal",
    tagline: "Safe, clean removal — no drama",
    icon: "TreePine",
    description:
      "Hazardous trees, stumps, and unwanted growth handled safely. We clear, cut, and haul away so your yard is clean and your home is protected.",
    useCases: ["Storm-damaged trees", "Dead tree removal", "Stump grinding", "Lot clearing"],
    group: "outdoor",
    featured: false,
    image: "/images/656545458_954782433719831_3583801926704234423_n.jpg",
  },
  {
    slug: "whole-yard-cleanup",
    name: "Whole-Yard Cleanup",
    tagline: "One visit, complete transformation",
    icon: "Trash2",
    description:
      "Overgrown and overwhelmed? We come in and handle everything — trimming, clearing, hauling, and leaving the whole property looking sharp.",
    useCases: ["Seasonal overhauls", "Pre-sale cleanups", "Neglected property rescue", "Post-storm clearing"],
    group: "outdoor",
    featured: false,
    image: "/images/342974015_1660613804379109_8140443823524511965_n.jpg",
  },
  {
    slug: "hauling-junk-removal",
    name: "Hauling & Junk Removal",
    tagline: "We take it — so you don't have to",
    icon: "Truck",
    description:
      "Yard debris, old furniture, construction waste, or bulk junk — we load and haul it all away. Fast, affordable, no-hassle disposal.",
    useCases: ["Yard waste removal", "Furniture & appliances", "Construction debris", "Estate cleanouts"],
    group: "hauling",
    featured: false,
    image: "/images/481025134_656020160262728_6519871982654498420_n.jpg",
  },
  {
    slug: "car-detailing",
    name: "Car Detailing",
    tagline: "Now offering — showroom clean every time",
    icon: "Car",
    description:
      "Our newest service brings the same attention to detail we give your lawn to your vehicle. Interior and exterior detailing that restores your ride to its best.",
    useCases: ["Full interior detail", "Exterior wash & wax", "Paint restoration", "Odor elimination"],
    group: "hauling",
    featured: true,
    isNew: true,
    image: "https://images.unsplash.com/photo-1520340356584-f9917d1eea6f?w=800&q=80&auto=format&fit=crop",
  },
] as const;

export type Service = (typeof SERVICES)[number];

export const TESTIMONIALS = [
  {
    id: 1,
    name: "Leyah Childress",
    meta: "7 reviews · 17 photos",
    rating: 5,
    text: "Signed them up for my lawn care and they came when they said they would and did what they said they would at a great price. Highly recommended.",
    ownerReply:
      "Thank you very much! We appreciate you giving us a shot. Look forward to a long line of business with you guys.",
    highlight: "great price",
  },
  {
    id: 2,
    name: "Imelda Cata",
    meta: "Local Guide · 21 reviews",
    rating: 5,
    text: "Very professional and always responded on time.",
    ownerReply:
      "We thank you very much for letting us take care of your property for the time you did. We hope the very best to you and yours!",
    highlight: "responded on time",
    badge: "Positive: Responsiveness",
  },
] as const;

export const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "Gallery", href: "/gallery" },
  { label: "Reviews", href: "/reviews" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
] as const;

export const WHY_US = [
  {
    icon: "Clock",
    title: "On time, every time",
    body: "We show up when we say we will. Your time is valuable — we treat it that way.",
    source: "Imelda Cata",
  },
  {
    icon: "BadgeDollarSign",
    title: "Fair, honest pricing",
    body: "No surprises on your invoice. We quote fair prices and stick to them.",
    source: "Leyah Childress",
  },
  {
    icon: "UserCheck",
    title: "Owner-operated since 2021",
    body: "Bradley runs every job. You're not getting a subcontractor — you're getting the owner.",
    source: null,
  },
  {
    icon: "PhoneCall",
    title: "Reachable 24/7",
    body: "Open every day, around the clock. Call anytime — we answer.",
    source: null,
  },
] as const;

export const GALLERY_IMAGES = [
  {
    id: 1,
    before: "/images/484066083_664388419425902_1652809041275648696_n.jpg",
    after: "/images/483488959_663522879512456_6466250876940862082_n.jpg",
    label: "Lawn Restoration",
    category: "lawn-care",
  },
  {
    id: 2,
    before: "/images/482978972_664375776093833_3093934947921787433_n.jpg",
    after: "/images/484226532_664375799427164_7952209778537210420_n.jpg",
    label: "Backyard Transformation",
    category: "landscaping",
  },
  {
    id: 3,
    before: "/images/482346804_664097176121693_7961869759933712373_n.jpg",
    after: "/images/482321018_664096449455099_4289142875263356697_n.jpg",
    label: "Sod Installation",
    category: "sod-installation",
  },
] as const;
