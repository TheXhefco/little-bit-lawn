import type { Metadata } from "next";
import Image from "next/image";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { BeforeAfterSlider } from "@/components/ui/BeforeAfterSlider";
import { FinalCTABand } from "@/components/home/FinalCTABand";
import { GALLERY_IMAGES } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Project Gallery",
  description:
    "Before & after photos and finished projects from A Little Bit Of Everything Lawncare. Lawn care, pressure washing, sod installation & more in Lake Wales, FL.",
};

const PROJECTS = [
  {
    id: "p1",
    src: "/images/483488959_663522879512456_6466250876940862082_n.jpg",
    alt: "Full front landscaping completed — Lake Wales, FL",
    label: "Landscaping",
    category: "landscaping",
    span: "lg:col-span-2",
  },
  {
    id: "p2",
    src: "/images/484226532_664375799427164_7952209778537210420_n.jpg",
    alt: "Backyard transformation — turf, pavers and white rock border",
    label: "Backyard Transformation",
    category: "landscaping",
    span: "lg:col-span-1",
  },
  {
    id: "p3",
    src: "/images/482321018_664096449455099_4289142875263356697_n.jpg",
    alt: "Sod installation around pool — Lake Wales, FL",
    label: "Sod Installation",
    category: "sod-installation",
    span: "lg:col-span-1",
  },
  {
    id: "p4",
    src: "/images/505527815_731526726045404_4643524981036216798_n.jpg",
    alt: "Lush landscaping with stepping stones and tropical plants",
    label: "Landscaping",
    category: "landscaping",
    span: "lg:col-span-2",
  },
  {
    id: "p5",
    src: "/images/518332953_757174443480632_1368517197752057767_n.jpg",
    alt: "Red and black mulch landscape design with stepping stone path",
    label: "Landscape Design",
    category: "landscaping",
    span: "lg:col-span-1",
  },
  {
    id: "p6",
    src: "/images/657355183_954868687044539_5151272525222711128_n.jpg",
    alt: "Freshly poured specialty concrete pad",
    label: "Specialty Concrete",
    category: "specialty-concrete",
    span: "lg:col-span-1",
  },
  {
    id: "p7",
    src: "/images/482023973_661000076431403_7619611434072868437_n.jpg",
    alt: "Curved concrete walkway freshly completed",
    label: "Concrete Walkway",
    category: "specialty-concrete",
    span: "lg:col-span-2",
  },
  {
    id: "p8",
    src: "/images/480781158_652889863909091_3397589634195645357_n.jpg",
    alt: "Beautiful Florida home after landscaping and lawn care service",
    label: "Lawn Care",
    category: "lawn-care",
    span: "lg:col-span-1",
  },
];

export default function GalleryPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-forest pt-28 pb-16 lg:pt-36 lg:pb-20 relative overflow-hidden">
        <div className="absolute inset-0 topo-bg opacity-[0.07] pointer-events-none" aria-hidden />
        <div className="relative max-w-7xl mx-auto px-6">
          <SectionHeading
            eyebrow="Our Work"
            title="Real results, real properties."
            subtitle="Every project is a promise kept. Swipe the sliders — see for yourself."
            light
          />
        </div>
      </section>

      {/* Before / After sliders */}
      <section className="bg-cream py-16 lg:py-24" aria-labelledby="ba-section">
        <div className="max-w-7xl mx-auto px-6">
          <h2
            id="ba-section"
            className="font-display font-semibold text-mist text-sm uppercase tracking-widest mb-8 border-b border-line pb-4"
          >
            Before &amp; After
          </h2>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {GALLERY_IMAGES.map((item, i) => (
              <div key={item.id} className={i === 0 ? "lg:col-span-2" : ""}>
                <BeforeAfterSlider
                  before={item.before}
                  after={item.after}
                  label={item.label}
                  beforeAlt={`Before ${item.label}`}
                  afterAlt={`After ${item.label}`}
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Project grid */}
      <section className="bg-sand py-16 lg:py-24" aria-labelledby="projects-section">
        <div className="max-w-7xl mx-auto px-6">
          <h2
            id="projects-section"
            className="font-display font-semibold text-mist text-sm uppercase tracking-widest mb-8 border-b border-line pb-4"
          >
            Finished Projects
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {PROJECTS.map((p) => (
              <div
                key={p.id}
                className={`group relative overflow-hidden rounded-2xl aspect-[4/3] ${p.span}`}
              >
                <Image
                  src={p.src}
                  alt={p.alt}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                />
                <div className="absolute inset-0 bg-forest/30 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <span className="absolute bottom-4 left-4 bg-forest/80 backdrop-blur-sm text-cream text-xs font-body font-semibold px-3 py-1.5 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  {p.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <FinalCTABand />
    </>
  );
}
