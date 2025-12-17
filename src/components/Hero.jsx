export default function Hero() {
  return (
    <section
      className="h-screen bg-cover bg-center"
      style={{ backgroundImage: "url(https://source.unsplash.com/1600x900/?hotel,resort)" }}
    >
      <div className="h-full bg-black/60 flex items-center justify-center text-center text-white px-4">
        <div>
          <h1 className="text-5xl font-bold mb-4">
            Luxury Hotel Experience
          </h1>
          <p className="text-xl mb-6">
            Book your perfect stay with us
          </p>
          <button className="bg-indigo-600 px-8 py-3 rounded-full text-lg hover:bg-indigo-700">
            Book Now
          </button>
        </div>
      </div>
    </section>
  )
}
