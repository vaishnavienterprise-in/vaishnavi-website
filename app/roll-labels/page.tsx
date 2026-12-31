import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: {
    absolute: "Roll Form Labels Manufacturer in Ahmedabad | Vaishnavi",
  },
  description:
    "Roll form label manufacturer in Ahmedabad. Custom sizes, bulk orders, fast delivery for pharma, FMCG, food and cosmetics. Get a quote on WhatsApp.",
  alternates: {
    canonical: "https://vaishnavienterprise.in/roll-labels",
  },
};

const faqs = [
  {
    q: "What is the minimum order for roll form labels?",
    a: "It depends on the label size. Send us your size on WhatsApp and we will tell you the exact minimum.",
  },
  {
    q: "Can I get labels in my own size and design?",
    a: "Yes. We print custom sizes and designs.",
  },
  {
    q: "Which material should I choose?",
    a: "For a strong, water-resistant label, choose PP white. For a clear look, choose transparent. For a low-cost option, choose chromo paper. If you are not sure, tell us about your product and we will suggest one.",
  },
  {
    q: "How can I get a price?",
    a: "Use the cost estimator on our website for a rough idea, or WhatsApp us for an exact quote.",
  },
];

const photos = [
  {
    src: "/roll-labels-1.jpg",
    alt: "Roll form labels printed by Vaishnavi Enterprise in Ahmedabad",
  },
  {
    src: "/roll-labels-2.jpg",
    alt: "Rolls of self-adhesive labels made by Vaishnavi Enterprise",
  },
  {
    src: "/roll-labels-3.jpg",
    alt: "Custom printed roll form labels from Vaishnavi Enterprise",
  },
  {
    src: "/roll-labels-4.jpg",
    alt: "Roll form label printing at Vaishnavi Enterprise, Ahmedabad",
  },
  {
    src: "/roll-labels-5.jpg",
    alt: "Roll form labels for packaging by Vaishnavi Enterprise",
  },
  {
    src: "/roll-labels-6.jpg",
    alt: "Vaishnavi Enterprise roll form labels, Ahmedabad",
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
        Roll Form Labels Manufacturer in Ahmedabad
      </h1>

      <p className="mb-6 text-lg">
        Vaishnavi Enterprise prints roll form labels for businesses in Ahmedabad
        and across India. Tell us your size, material and quantity, and we will
        print labels that fit your product and your labelling machine. Small and
        bulk orders are both welcome.
      </p>

      <div className="flex gap-4 mb-10">
        <a
          href="tel:+918238290762"
          className="bg-yellow-500 text-black px-6 py-3 rounded font-semibold"
        >
          Call Now
        </a>
        <a
          href="https://wa.me/918238290762?text=Hi%20I%20need%20roll%20form%20labels"
          target="_blank"
          rel="noopener noreferrer"
          className="bg-green-500 text-white px-6 py-3 rounded font-semibold"
        >
          WhatsApp Now
        </a>
      </div>

      <h2 className="text-2xl font-semibold mt-10 mb-4">
        What are roll form labels?
      </h2>
      <p className="mb-6">
        Roll form labels are self-adhesive labels wound onto a roll. You can peel
        them off one by one, or run the roll through a labelling machine. They
        save time, look neat, and are perfect if you label many products every day.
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

      <h2 className="text-2xl font-semibold mt-10 mb-4">Materials we offer</h2>
      <ul className="list-disc ml-6 space-y-2">
        <li>
          <strong>Chromo paper:</strong> a good, low-cost choice for dry products
          and boxes
        </li>
        <li>
          <strong>PP white (non-tearable):</strong> strong and water-resistant
        </li>
        <li>
          <strong>Clear to clear (transparent):</strong> gives a clean, no-label
          look on bottles and jars
        </li>
        <li>
          <strong>Silver PP:</strong> a shiny, premium look
        </li>
        <li>
          <strong>Hologram:</strong> for security and a standout appearance
        </li>
      </ul>

      <h2 className="text-2xl font-semibold mt-10 mb-4">
        Who uses our roll form labels?
      </h2>
      <ul className="list-disc ml-6 space-y-2">
        <li>
          <strong>Pharmaceuticals:</strong> medicine boxes and bottles
        </li>
        <li>
          <strong>FMCG:</strong> packaged and daily-use products
        </li>
        <li>
          <strong>Food and beverage:</strong> jars, pouches and bottles
        </li>
        <li>
          <strong>Cosmetics:</strong> creams, bottles and gift packs
        </li>
      </ul>

      <h2 className="text-2xl font-semibold mt-10 mb-4">
        Sizes and order quantity
      </h2>
      <p className="mb-6">
        We print custom sizes and shapes. The minimum order depends on the label
        size, so send us your size and we will tell you the exact quantity and
        price.
      </p>

      <h2 className="text-2xl font-semibold mt-10 mb-4">
        Why choose Vaishnavi Enterprise?
      </h2>
      <ul className="list-disc ml-6 space-y-2">
        <li>Making labels since 2020</li>
        <li>Custom designs and sizes</li>
        <li>Bulk order capability</li>
        <li>Fair prices</li>
        <li>On-time delivery</li>
      </ul>

      <h2 className="text-2xl font-semibold mt-10 mb-4">
        How to order (3 easy steps)
      </h2>
      <ol className="list-decimal ml-6 space-y-2">
        <li>Send us your label size, material and quantity on WhatsApp.</li>
        <li>We share the design proof and price.</li>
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
          href="https://wa.me/918238290762?text=Hi%20I%20need%20roll%20form%20labels"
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
        <Link href="/hologram-labels" className="underline">
          hologram labels
        </Link>
        .
      </p>
    </main>
  );
}
