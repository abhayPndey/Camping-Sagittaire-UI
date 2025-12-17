export default function Navbar() {
  return (
    <nav className="bg-white shadow fixed w-full z-50">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        <h1 className="text-2xl font-bold">Hotel Demo</h1>
        <div className="space-x-6 hidden md:block">
          <a className="hover:text-indigo-600" href="#">Home</a>
          <a className="hover:text-indigo-600" href="#">Rooms</a>
          <a className="hover:text-indigo-600" href="#">Services</a>
          <a className="hover:text-indigo-600" href="#">Contact</a>
        </div>
      </div>
    </nav>
  )
}
