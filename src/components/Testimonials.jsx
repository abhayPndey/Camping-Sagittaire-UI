export default function Testimonials() {
  return (
    <section className="py-20 bg-gray-100">
      <h2 className="text-3xl font-bold text-center mb-12">
        Guest Reviews
      </h2>
      <div className="grid md:grid-cols-3 gap-6 max-w-7xl mx-auto px-6">
        {["Amazing stay!", "Excellent service!", "Highly recommended!"].map(
          (text, i) => (
            <div key={i} className="bg-white p-6 shadow rounded">
              <p>"{text}"</p>
            </div>
          )
        )}
      </div>
    </section>
  )
}
