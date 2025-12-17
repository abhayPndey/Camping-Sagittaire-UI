const features = [
  { title: "Luxury Rooms", desc: "Comfortable & elegant rooms" },
  { title: "Restaurant", desc: "Fine dining experience" },
  { title: "Spa Center", desc: "Relax and rejuvenate" },
  { title: "24/7 Support", desc: "Always here for you" },
]

export default function Features() {
  return (
    <section className="py-20 bg-white">
      <h2 className="text-3xl font-bold text-center mb-12">
        Hotel Services
      </h2>
      <div className="grid md:grid-cols-4 gap-8 max-w-7xl mx-auto px-6">
        {features.map((f, i) => (
          <div key={i} className="shadow p-6 rounded-lg text-center">
            <h3 className="text-xl font-semibold mb-2">{f.title}</h3>
            <p className="text-gray-600">{f.desc}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
