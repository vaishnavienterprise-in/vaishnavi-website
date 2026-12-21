import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: {
    absolute: "Barcode Labels Manufacturer in Ahmedabad | Vaishnavi",
  },
  description:
    "Barcode label manufacturer in Ahmedabad. Custom sizes, bulk orders, fast delivery for logistics, retail, pharma and FMCG. Get a quote on WhatsApp.",
  alternates: {
    canonical: "https://vaishnavienterprise.in/barcode-labels",
  },
};

const faqs = [
  {
    q: "What is the minimum order for barcode labels?",
    a: "It depends on the label size. Send us your size on WhatsApp and we will tell you the exact minimum.",
  },
  {
    q: "Can I get barcode labels in my own size?",
    a: "Yes. We print custom sizes and shapes. Send us your size and quantity.",
  },
  {
    q: "What do I need to send you?",
    a: "Send your label size, the material you want, how many labels you need, and your barcode numbers or design file.",
  },
  {
    q: "How can I get a price?",
    a: "Use the cost estimator on our website for a rough idea, or WhatsApp us for an exact quote.",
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
        Barcode Labels Manufacturer in Ahmedabad
      </h1>

      <p className="mb-6 text-lg">
        Vaishnavi Enterprise prints barcode labels for businesses in Ahmedabad
        and across Gujarat. Tell us your size, material and quantity, and we will
        print clear, scannable labels for your products, boxes and shipments.
        Small and bulk orders are both welcome.
      </p>

      <div className="flex gap-4 mb-10">
        <a
          href="tel:+918238290762"
          className="bg-yellow-500 text-black px-6 py-3 rounded font-semibold"
        >
          Call Now
        </a>
        <a
          href="https://wa.me/918238290762?text=Hi%20I%20need%20barcode%20labels"
          target="_blank"
          rel="noopener noreferrer"
          className="bg-green-500 text-white px-6 py-3 rounded font-semibold"
        >
          WhatsApp Now
        </a>
      </div>

      <h2 className="text-2xl font-semibold mt-10 mb-4">
        What are barcode labels?
      </h2>
      <p className="mb-6">
        Barcode labels are self-adhesive labels printed with a barcode or QR
        code. A scanner reads the code to track products, stock and shipments
        quickly and without mistakes.
      </p>

      <h2 className="text-2xl font-semibold mt-10 mb-4">Materials we offer</h2>
      <ul className="list-disc ml-6 space-y-2">
        <li>
          <strong>Chromo paper:</strong> a low-cost choice for boxes and dry
          products
        </li>
        <li>
          <strong>PP white (non-tearable):</strong> strong and water-resistant
        </li>
        <li>
          <strong>Transparent:</strong> a clean look on bottles and jars
        </li>
        <li>
          <strong>Thermal labels:</strong> for thermal printers and shipping
          labels
        </li>
      </ul>

      <h2 className="text-2xl font-semibold mt-10 mb-4">
        Who uses our barcode labels?
      </h2>
      <ul className="list-disc ml-6 space-y-2">
        <li>
          <strong>Logistics and packaging:</strong> boxes, cartons and shipments
        </li>
        <li>
          <strong>FMCG and retail:</strong> product packs and shelf items
        </li>
        <li>
          <strong>Pharmaceuticals:</strong> medicine boxes and bottles
        </li>
        <li>
          <strong>Manufacturing:</strong> parts, stock and warehouse labelling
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
        <li>Send us your label size, material, quantity and barcode details.</li>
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
          href="https://wa.me/918238290762?text=Hi%20I%20need%20barcode%20labels"
          target="_blank"
          rel="noopener noreferrer"
          className="bg-green-500 text-white px-6 py-3 rounded font-semibold"
        >
          WhatsApp Now
        </a>
      </div>

      <p>
        Also see our{" "}
        <Link href="/roll-labels" className="underline">
          roll form labels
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
