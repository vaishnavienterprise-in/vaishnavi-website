import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: {
    absolute: "Shipping Labels Manufacturer in Ahmedabad | Vaishnavi",
  },
  description:
    "Shipping label manufacturer in Ahmedabad. Direct thermal and thermal transfer rolls, custom sizes, bulk orders, India-wide delivery. Quote on WhatsApp.",
  alternates: {
    canonical: "https://vaishnavienterprise.in/shipping-labels",
  },
};

const faqs = [
  {
    q: "What is the difference between direct thermal and thermal transfer labels?",
    a: "Direct thermal labels are heat-sensitive and need no ribbon, so they are simple and low-cost for shipping. Thermal transfer labels are printed with a ribbon, so the print lasts longer and resists fading from heat and light.",
  },
  {
    q: "Which size is most popular for shipping labels?",
    a: "A 4 x 6 inch label (100 x 150 mm) is widely used for courier and e-commerce parcels. We also make custom sizes to match your printer and your parcels.",
  },
  {
    q: "What is the minimum order for shipping labels?",
    a: "It depends on the label type and size. Send us your requirement on WhatsApp and we will tell you the exact minimum.",
  },
  {
    q: "Can you print our logo and design on the labels?",
    a: "Yes. We print shipping labels with your own design, and we also supply plain blank rolls for printing at your end.",
  },
  {
    q: "Do you supply shipping labels across India?",
    a: "Yes. We are based in Ahmedabad and supply businesses across India.",
  },
];

const photos = [
  {
    src: "/shipping-labels-1.jpg",
    alt: "Shipping labels made by Vaishnavi Enterprise in Ahmedabad",
  },
  {
    src: "/shipping-labels-2.jpg",
    alt: "Shipping label rolls from Vaishnavi Enterprise",
  },
  {
    src: "/shipping-labels-3.jpg",
    alt: "Courier and e-commerce shipping labels by Vaishnavi Enterprise",
  },
  {
    src: "/shipping-labels-4.jpg",
    alt: "Printed shipping labels by Vaishnavi Enterprise, Ahmedabad",
  },
  {
    src: "/shipping-labels-5.jpg",
    alt: "Thermal shipping labels from Vaishnavi Enterprise",
  },
  {
    src: "/shipping-labels-6.jpg",
    alt: "Custom shipping labels by Vaishnavi Enterprise",
  },
];

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
};

export default function Page() {
  return (
    <main className="max-w-5xl mx-auto px-4 py-20">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      <h1 className="text-4xl font-bold mb-6">
        Shipping Labels Manufacturer in Ahmedabad
      </h1>

      <p className="mb-6 text-lg">
        Vaishnavi Enterprise makes shipping labels for courier, e-commerce and
        logistics businesses in Ahmedabad and across India. Tell us your size,
        label type and quantity, and we will supply rolls that fit your thermal
        printer. Small and bulk orders are both welcome.
      </p>

      <div className="flex gap-4 mb-10">
        <a
          href="tel:+918238290762"
          className="bg-yellow-500 text-black px-6 py-3 rounded font-semibold"
        >
          Call Now
        </a>
        <a
          href="https://wa.me/918238290762?text=Hi%20I%20need%20shipping%20labels"
          target="_blank"
          rel="noopener noreferrer"
          className="bg-green-500 text-white px-6 py-3 rounded font-semibold"
        >
          WhatsApp Now
        </a>
      </div>

      <h2 className="text-2xl font-semibold mt-10 mb-4">
        What are shipping labels?
      </h2>
      <p className="mb-6">
        Shipping labels are self-adhesive labels stuck on parcels and cartons.
        They carry the address, barcode and tracking details, so couriers and
        warehouses can scan and deliver each parcel correctly.
      </p>

      <div className="grid grid-cols-2 md:grid-cols-3 gap-4 my-10">
        {photos.map((p) => (
          <div
            key={p.src}
            className="relative aspect-[4/3] overflow-hidden rounded bg-gray-100"
          >
            <Image
              src={p.src}
              alt={p.alt}
              fill
              sizes="(min-width: 768px) 33vw, 50vw"
              className="object-cover"
            />
          </div>
        ))}
      </div>

      <h2 className="text-2xl font-semibold mt-10 mb-4">
        Types of shipping labels we make
      </h2>
      <ul className="list-disc ml-6 space-y-2">
        <li>
          <strong>Direct thermal rolls (no ribbon):</strong> simple and
          cost-effective for everyday shipping
        </li>
        <li>
          <strong>Thermal transfer labels (with ribbon):</strong> longer-lasting
          print that resists fading
        </li>
        <li>
          <strong>Printed shipping labels with your own design:</strong> your
          logo, layout and instructions printed on the label
        </li>
        <li>
          <strong>Plain blank rolls:</strong> for courier and e-commerce sellers
          who print their own labels
        </li>
      </ul>

      <h2 className="text-2xl font-semibold mt-10 mb-4">
        Direct thermal or thermal transfer?
      </h2>
      <p className="mb-4">
        <strong>Choose direct thermal</strong> when labels are used for a short
        time, like parcels that ship within days. No ribbon is needed, so
        running costs stay low.
      </p>
      <p className="mb-6">
        <strong>Choose thermal transfer</strong> when you need print that stays
        clear for longer, or when labels face heat, light or rubbing. It uses a
        ribbon in your printer. Not sure which one fits? Tell us your printer
        and your use, and we will suggest one.
      </p>

      <h2 className="text-2xl font-semibold mt-10 mb-4">
        Who uses our shipping labels?
      </h2>
      <ul className="list-disc ml-6 space-y-2">
        <li>
          <strong>E-commerce sellers:</strong> parcels sent from home, shop or
          warehouse
        </li>
        <li>
          <strong>Courier and logistics companies:</strong> consignment and
          tracking labels
        </li>
        <li>
          <strong>Warehouses:</strong> carton and pallet labelling
        </li>
        <li>
          <strong>Manufacturers and exporters:</strong> dispatch labels on
          outgoing goods
        </li>
      </ul>

      <h2 className="text-2xl font-semibold mt-10 mb-4">
        Sizes and order quantity
      </h2>
      <p className="mb-6">
        A 4 x 6 inch (100 x 150 mm) label is a popular size, and we also make
        custom sizes. Tell us your printer model, roll width and core size, and
        we will match them. The minimum order depends on the type and size, so
        send us your requirement and we will share the exact quantity and price.
      </p>

      <h2 className="text-2xl font-semibold mt-10 mb-4">
        Why choose Vaishnavi Enterprise?
      </h2>
      <ul className="list-disc ml-6 space-y-2">
        <li>Making labels since 2020, backed by 25+ years of family printing experience</li>
        <li>Custom sizes and designs</li>
        <li>Bulk order capability</li>
        <li>Fair prices</li>
        <li>On-time delivery across India</li>
      </ul>

      <h2 className="text-2xl font-semibold mt-10 mb-4">
        How to order (3 easy steps)
      </h2>
      <ol className="list-decimal ml-6 space-y-2">
        <li>
          Send us your label size, type, quantity and printer details on
          WhatsApp.
        </li>
        <li>We share the sample or proof and the price.</li>
        <li>You approve, we print and deliver.</li>
      </ol>

      <h2 className="text-2xl font-semibold mt-10 mb-4">
        Frequently asked questions
      </h2>
      <div className="space-y-6">
        {faqs.map((f) => (
          <div key={f.q}>
            <h3 className="text-lg font-semibold mb-1">{f.q}</h3>
            <p>{f.a}</p>
          </div>
        ))}
      </div>

      <h2 className="text-2xl font-semibold mt-10 mb-4">Get a Quote</h2>
      <p className="mb-6">
        Ready to order? Call +91 8238290762 or WhatsApp us now for the best
        pricing and fast delivery.
      </p>

      <div className="flex gap-4 mb-10">
        <a
          href="tel:+918238290762"
          className="bg-yellow-500 text-black px-6 py-3 rounded font-semibold"
        >
          Call Now
        </a>
        <a
          href="https://wa.me/918238290762?text=Hi%20I%20need%20shipping%20labels"
          target="_blank"
          rel="noopener noreferrer"
          className="bg-green-500 text-white px-6 py-3 rounded font-semibold"
        >
          WhatsApp Now
        </a>
      </div>

      <p>
        Also see our{" "}
        <Link href="/barcode-labels" className="underline">
          barcode labels
        </Link>{" "}
        and{" "}
        <Link href="/roll-labels" className="underline">
          roll form labels
        </Link>
        .
      </p>
    </main>
  );
}
