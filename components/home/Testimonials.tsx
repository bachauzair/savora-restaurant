import { Star } from "lucide-react";

const reviews = [
  { name: "Alex Morgan", text: "A wonderful evening. The truffle pasta was exceptional and the team made us feel right at home.", rating: 5 },
  { name: "Jamie Lee", text: "Fresh, beautifully prepared food and a warm atmosphere. Savora has quickly become our favorite.", rating: 5 },
  { name: "Taylor Reed", text: "Ordering was easy, delivery arrived on time, and the burger was fantastic.", rating: 5 },
];

export default function Testimonials() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <p className="text-center uppercase tracking-[0.2em] text-terracotta text-sm font-semibold">Kind words</p>
        <h2 className="text-3xl md:text-4xl font-serif font-bold text-primaryDark text-center mt-3 mb-12">Good food, shared moments.</h2>
        <div className="grid md:grid-cols-3 gap-6">
          {reviews.map((review) => (
            <figure key={review.name} className="bg-warmCream rounded-2xl p-7">
              <div className="flex gap-1 text-terracotta mb-5" aria-label={`${review.rating} out of 5 stars`}>
                {Array.from({ length: review.rating }, (_, index) => <Star key={index} size={16} fill="currentColor" />)}
              </div>
              <blockquote className="text-secondaryDark leading-7">“{review.text}”</blockquote>
              <figcaption className="mt-6 font-semibold text-primaryDark">{review.name} <span className="text-mutedText font-normal">· demo review</span></figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
