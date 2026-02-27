import Image from "next/image";

const testimonials = [
  {
    name: "Maya Chen",
    role: "VP Product, NovaChain",
    quote:
      "Serendale reduced our AI release cycle from 6 weeks to 10 days while giving compliance teams complete visibility.",
    rating: 5,
    image: "/images/avatar-1.webp",
  },
  {
    name: "Ethan Brooks",
    role: "Head of Engineering, Quantive Labs",
    quote:
      "The observability tooling is exceptional. We can finally debug model behavior with the same rigor as backend services.",
    rating: 5,
    image: "/images/avatar-2.webp",

  },
  {
    name: "Sofia Alvarez",
    role: "COO, LedgerPilot",
    quote:
      "We launched two new autonomous workflows in one quarter without compromising enterprise security requirements.",
    rating: 5,
    image: "/images/avatar-3.webp",

  },
];

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Product",
  name: "Serendale AI Orchestration Platform",
  description:
    "An enterprise platform for orchestrating, governing, and observing AI-powered workflows.",
  review: testimonials.map((testimonial) => ({
    "@type": "Review",
    author: {
      "@type": "Person",
      name: testimonial.name,
    },
    reviewBody: testimonial.quote,
    reviewRating: {
      "@type": "Rating",
      ratingValue: testimonial.rating,
      bestRating: "5",
    },
  })),
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: "5",
    reviewCount: testimonials.length.toString(),
  },
};

export function Testimonials() {
  return (
    <section className="mx-auto w-full max-w-7xl px-6 py-20 lg:px-10" aria-labelledby="testimonials-heading">
      <div className="mb-10 flex items-end justify-between gap-4">
        <h2 id="testimonials-heading" className="text-3xl font-semibold sm:text-4xl">
          Trusted by product leaders
        </h2>
      </div>
      <div className="grid gap-5 lg:grid-cols-3">
        {testimonials.map((testimonial) => (
          <article key={testimonial.name} className="rounded-2xl border border-white/10 bg-white/5 p-6">
            <div className="mb-4 flex items-center gap-3">
              <Image
                src={testimonial.image}
                alt={testimonial.name}
                width={48}
                height={48}
                className="h-12 w-12 rounded-full border border-white/15 object-cover"
              />
              <div>
                <p className="font-medium">{testimonial.name}</p>
                <p className="text-sm text-white/60">{testimonial.role}</p>
              </div>
            </div>
            <p className="text-sm leading-7 text-white/80">“{testimonial.quote}”</p>
          </article>
        ))}
      </div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
    </section>
  );
}
