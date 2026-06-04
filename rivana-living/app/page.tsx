export default function RivanaLivingWebsite() {
  return (
    <div className="min-h-screen bg-white text-gray-900">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-black to-gray-800 text-white py-24 px-6">
        <div className="max-w-6xl mx-auto text-center">
          <h1 className="text-5xl font-bold mb-6 leading-tight">
            Rivana Living — AI-Powered Real Estate Growth & Automation
          </h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto mb-8">
            Rivana Living helps real estate builders, brokers, and developers generate qualified buyer leads, automate follow-ups, and increase site visits using AI-powered WhatsApp systems and performance marketing.
          </p>

          <div className="flex justify-center gap-4 flex-wrap">
            <button className="bg-white text-black px-6 py-3 rounded-2xl font-semibold shadow-lg hover:scale-105 transition">
              Book Free Demo
            </button>
            <button className="border border-white px-6 py-3 rounded-2xl hover:bg-white hover:text-black transition">
              View Services
            </button>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20 px-6 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-14">Our Services</h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                title: 'Meta Ads',
                desc: 'High-converting Facebook & Instagram ad campaigns for real estate leads.'
              },
              {
                title: 'WhatsApp AI Automation',
                desc: 'Automated lead qualification, follow-ups, and booking systems.'
              },
              {
                title: 'CRM Integration',
                desc: 'Lead pipelines, sales tracking, and automation workflows.'
              },
              {
                title: 'Landing Pages',
                desc: 'Luxury real estate landing pages optimized for conversions.'
              }
            ].map((service, index) => (
              <div
                key={index}
                className="bg-white p-6 rounded-3xl shadow-lg hover:shadow-2xl transition"
              >
                <h3 className="text-2xl font-semibold mb-4">{service.title}</h3>
                <p className="text-gray-600 leading-relaxed">{service.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Demo Booking Section */}
      <section className="py-20 px-6">
        <div className="max-w-4xl mx-auto bg-black text-white rounded-3xl p-10 shadow-2xl">
          <h2 className="text-4xl font-bold mb-6 text-center">Book a Free AI Demo</h2>
          <p className="text-center text-gray-300 mb-10">
            See how AI automation and WhatsApp lead systems can improve your real estate sales pipeline.
          </p>

          <form className="grid md:grid-cols-2 gap-6">
            <input
              type="text"
              placeholder="Your Name"
              className="p-4 rounded-xl text-black"
            />
            <input
              type="email"
              placeholder="Your Email"
              className="p-4 rounded-xl text-black"
            />
            <input
              type="text"
              placeholder="Company Name"
              className="p-4 rounded-xl text-black"
            />
            <input
              type="tel"
              placeholder="Phone Number"
              className="p-4 rounded-xl text-black"
            />

            <textarea
              placeholder="Tell us about your business"
              rows={5}
              className="md:col-span-2 p-4 rounded-xl text-black"
            ></textarea>

            <button
              type="submit"
              className="md:col-span-2 bg-white text-black py-4 rounded-2xl font-bold hover:scale-105 transition"
            >
              Schedule Demo
            </button>
          </form>
        </div>
      </section>

      {/* Contact Section */}
      <section className="bg-gray-100 py-20 px-6">
        <div className="max-w-5xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-6">Contact Us</h2>
          <p className="text-gray-600 text-lg mb-10">
            Ready to scale your real estate business with AI-powered automation?
          </p>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white p-6 rounded-2xl shadow-md">
              <h3 className="font-bold text-xl mb-2">Email</h3>
              <p>hello@rivanaliving.com</p>
            </div>

            <div className="bg-white p-6 rounded-2xl shadow-md">
              <h3 className="font-bold text-xl mb-2">Phone</h3>
              <p>+91 1234567890</p>
            </div>

            <div className="bg-white p-6 rounded-2xl shadow-md">
              <h3 className="font-bold text-xl mb-2">Location</h3>
              <p>Bangalore, India</p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-black text-white py-8 text-center">
        <p>© 2026 Rivana Living. All rights reserved.</p>
      </footer>
    </div>
  )
}
