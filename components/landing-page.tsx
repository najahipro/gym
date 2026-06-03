"use client"

import { Lock, Star } from "lucide-react"

interface LandingPageProps {
  onAdminClick?: () => void;
}

export function LandingPage({ onAdminClick }: LandingPageProps = {}) {
  return (
    <div className="min-h-screen bg-black text-white font-sans selection:bg-white selection:text-black">
      {/* 1. Navigation Bar */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-black/80 backdrop-blur-md border-b border-white/10">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex-1 flex gap-8 text-[11px] font-bold tracking-widest uppercase">
            <a href="#" className="hover:text-gray-300 transition-colors">Home</a>
            <a href="#" className="hover:text-gray-300 transition-colors">Memberships</a>
            <a href="#" className="hover:text-gray-300 transition-colors">Personal Training</a>
            <a href="#" className="hover:text-gray-300 transition-colors">Classes</a>
            <a href="#" className="hover:text-gray-300 transition-colors">Contact</a>
          </div>
          <div className="flex-shrink-0">
            <span className="text-2xl font-black tracking-tighter uppercase">Forge.</span>
          </div>
          <div className="flex-1 flex justify-end">
            <button onClick={onAdminClick} className="flex items-center gap-2 border border-white/30 px-5 py-2.5 text-[10px] font-bold tracking-widest uppercase rounded-full hover:bg-white hover:text-black transition-all">
              <Lock className="w-3.5 h-3.5" />
              Admin Dashboard
            </button>
          </div>
        </div>
      </nav>

      {/* 2. Hero Section */}
      <section className="relative pt-20 h-screen min-h-[800px] flex items-center">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-black/60 z-10" />
          <img
            src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=1920&q=80"
            alt="Gym interior"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="relative z-20 max-w-7xl mx-auto px-6 w-full">
          <div className="max-w-3xl">
            <h1 className="text-6xl md:text-8xl font-black uppercase tracking-tighter leading-[0.9] mb-8">
              Train with purpose.<br />
              Perform at the<br />
              highest level.
            </h1>
            <p className="text-lg md:text-xl text-gray-300 mb-10 max-w-xl font-light">
              A premium boutique fitness experience designed for those who demand excellence in every workout.
            </p>
            <div className="flex flex-wrap gap-4">
              <button className="bg-white text-black px-8 py-4 text-sm font-bold uppercase tracking-widest hover:bg-gray-200 transition-colors">
                Start Membership
              </button>
              <button className="bg-transparent text-white border border-white px-8 py-4 text-sm font-bold uppercase tracking-widest hover:bg-white hover:text-black transition-colors">
                Book a Class
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Quick Passes / Membership Grid */}
      <section className="bg-white text-black py-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-3 gap-12 text-center">
            <div className="space-y-6 flex flex-col items-center">
              <div>
                <h3 className="text-2xl font-black uppercase tracking-tight mb-2">Unlimited Membership</h3>
                <p className="text-gray-500 font-light text-sm">Full access to all facilities and classes.</p>
              </div>
              <button className="bg-black text-white px-8 py-4 text-sm font-bold uppercase tracking-widest hover:bg-gray-800 transition-colors w-full max-w-[280px]">
                Start Membership
              </button>
            </div>
            <div className="space-y-6 flex flex-col items-center">
              <div>
                <h3 className="text-2xl font-black uppercase tracking-tight mb-2">4-Week Pass</h3>
                <p className="text-gray-500 font-light text-sm">Flexible commitment for short-term goals.</p>
              </div>
              <button className="bg-black text-white px-8 py-4 text-sm font-bold uppercase tracking-widest hover:bg-gray-800 transition-colors w-full max-w-[280px]">
                Start Membership
              </button>
            </div>
            <div className="space-y-6 flex flex-col items-center">
              <div>
                <h3 className="text-2xl font-black uppercase tracking-tight mb-2">Day Pass</h3>
                <p className="text-gray-500 font-light text-sm">Drop in and experience our premium facility.</p>
              </div>
              <button className="bg-black text-white px-8 py-4 text-sm font-bold uppercase tracking-widest hover:bg-gray-800 transition-colors w-full max-w-[280px]">
                Start Membership
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Feature Split Section */}
      <section className="bg-black py-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div className="space-y-8">
              <h2 className="text-5xl md:text-6xl font-black uppercase tracking-tighter leading-none">
                Forty Five <br />x Hyrox
              </h2>
              <p className="text-gray-400 font-light text-lg max-w-md">
                Experience our signature high-intensity functional training program designed to push your limits and maximize your performance.
              </p>
              <button className="bg-white/10 text-white rounded-full px-8 py-4 text-sm font-bold uppercase tracking-widest hover:bg-white/20 transition-colors inline-block">
                Start Training
              </button>
            </div>
            <div className="aspect-video bg-neutral-900 overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1541534741688-6078c6bfb5c5?w=1200&q=80"
                alt="Functional training"
                className="w-full h-full object-cover opacity-80"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 5. Mission Statement */}
      <section className="bg-white text-black py-32">
        <div className="max-w-4xl mx-auto px-6 text-center space-y-10">
          <h2 className="text-4xl md:text-6xl font-black uppercase tracking-tighter leading-[1.1]">
            Train in purpose.<br />
            Perform with confidence.
          </h2>
          <p className="text-gray-500 text-lg md:text-xl font-light max-w-2xl mx-auto leading-relaxed">
            We believe that true fitness is born from intention. Our facility is meticulously designed to provide an environment where every movement matters, enabling you to build both physical strength and mental resilience.
          </p>
        </div>
      </section>

      {/* 6. Full-Width Service Banner */}
      <section className="relative py-48 flex items-center justify-center text-center">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-black/70 z-10" />
          <img
            src="https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=1920&q=80"
            alt="Personal training"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="relative z-20 px-6 space-y-6">
          <h2 className="text-5xl md:text-7xl font-black uppercase tracking-tighter">Personal Training</h2>
          <p className="text-gray-300 font-light tracking-wide uppercase text-sm">One-on-one coaching tailored to your exact goals.</p>
          <div className="pt-4">
            <button className="bg-white/10 text-white rounded-full px-8 py-4 text-sm font-bold uppercase tracking-widest hover:bg-white/20 transition-colors">
              Start Personal Training
            </button>
          </div>
        </div>
      </section>

      {/* 7. Social Proof / Google Reviews */}
      <section className="bg-white text-black py-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col lg:flex-row gap-12">
            <div className="lg:w-1/4 flex flex-col justify-center space-y-2">
              <div className="text-6xl font-black tracking-tighter">4.9</div>
              <div className="flex text-yellow-400">
                {[...Array(5)].map((_, i) => <Star key={i} className="w-6 h-6 fill-current" />)}
              </div>
              <div className="text-sm font-bold uppercase tracking-widest text-gray-400 mt-2">Google Reviews</div>
            </div>
            <div className="lg:w-3/4 grid md:grid-cols-2 gap-6">
              {[
                { name: "Alex R.", date: "2 weeks ago", text: "The most premium gym experience I've ever had. Equipment is top tier." },
                { name: "Sarah M.", date: "1 month ago", text: "Incredible atmosphere. The personal trainers really know how to push you." },
                { name: "James L.", date: "2 months ago", text: "Immaculately clean, not overcrowded, and the Hyrox classes are brutal but amazing." },
                { name: "Emma D.", date: "3 months ago", text: "Worth every penny. The minimalist aesthetic makes you want to work out." },
              ].map((review, i) => (
                <div key={i} className="p-8 border border-gray-200 bg-white space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center font-bold text-gray-400">
                        {review.name[0]}
                      </div>
                      <div>
                        <div className="font-bold text-sm">{review.name}</div>
                        <div className="text-xs text-gray-500">{review.date}</div>
                      </div>
                    </div>
                    <div className="w-6 h-6 bg-blue-500 text-white rounded-full flex items-center justify-center text-xs font-bold">G</div>
                  </div>
                  <div className="flex text-yellow-400 gap-1">
                    {[...Array(5)].map((_, j) => <Star key={j} className="w-3 h-3 fill-current" />)}
                  </div>
                  <p className="text-sm text-gray-600 font-light leading-relaxed">"{review.text}"</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Contact & Location Section */}
      <section className="bg-black text-white py-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16">
            {/* Left Column: Enquiry Form */}
            <div className="space-y-12">
              <h2 className="text-4xl md:text-5xl font-serif text-white tracking-tight">Enquire today</h2>
              
              <form className="space-y-8">
                <div className="space-y-6">
                  <input 
                    type="text" 
                    placeholder="Name*" 
                    className="w-full bg-transparent border-b border-gray-800 pb-3 text-sm placeholder:text-gray-600 focus:outline-none focus:border-white transition-colors"
                  />
                  <input 
                    type="email" 
                    placeholder="Email*" 
                    className="w-full bg-transparent border-b border-gray-800 pb-3 text-sm placeholder:text-gray-600 focus:outline-none focus:border-white transition-colors"
                  />
                  <input 
                    type="tel" 
                    placeholder="Phone Number*" 
                    className="w-full bg-transparent border-b border-gray-800 pb-3 text-sm placeholder:text-gray-600 focus:outline-none focus:border-white transition-colors"
                  />
                  <select defaultValue="" className="w-full bg-transparent border-b border-gray-800 pb-3 text-sm text-gray-400 focus:outline-none focus:border-white transition-colors appearance-none">
                    <option value="" disabled>Which other club are you interested in training at?</option>
                    <option value="downtown" className="bg-black text-white">Downtown District</option>
                    <option value="westside" className="bg-black text-white">Westside Plaza</option>
                  </select>
                </div>

                <div className="space-y-4">
                  <label className="flex items-center gap-3 cursor-pointer">
                    <input type="checkbox" className="w-4 h-4 rounded-sm border-gray-800 bg-black checked:bg-white checked:border-white appearance-none border transition-colors relative before:content-[''] checked:before:absolute checked:before:left-[4px] checked:before:top-[1px] checked:before:w-[6px] checked:before:h-[10px] checked:before:border-r-2 checked:before:border-b-2 checked:before:border-black checked:before:rotate-45" />
                    <span className="text-sm text-gray-400 font-light">Are you interested in Personal Training?</span>
                  </label>
                  <label className="flex items-center gap-3 cursor-pointer">
                    <input type="checkbox" className="w-4 h-4 rounded-sm border-gray-800 bg-black checked:bg-white checked:border-white appearance-none border transition-colors relative before:content-[''] checked:before:absolute checked:before:left-[4px] checked:before:top-[1px] checked:before:w-[6px] checked:before:h-[10px] checked:before:border-r-2 checked:before:border-b-2 checked:before:border-black checked:before:rotate-45" />
                    <span className="text-sm text-gray-400 font-light">I agree to receive communications</span>
                  </label>
                </div>

                <button type="button" className="rounded-full bg-white text-black font-bold px-10 py-4 text-sm uppercase tracking-widest hover:bg-gray-200 transition-colors">
                  Send
                </button>
              </form>
            </div>

            {/* Right Column: Google Maps */}
            <div className="h-full min-h-[500px] rounded-2xl overflow-hidden bg-gray-900 border border-gray-800">
              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3323.846458117765!2d-7.632296184797587!3d33.58334418073577!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xda7d2b27ba9e023%3A0x6a0f7abed4367ef4!2sCasablanca%2C%20Morocco!5e0!3m2!1sen!2sma!4v1680000000000!5m2!1sen!2sma" 
                width="100%" 
                height="100%" 
                style={{ border: 0, minHeight: '500px' }} 
                allowFullScreen={true} 
                loading="lazy" 
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>
            </div>
          </div>
        </div>
      </section>

      {/* 8. Minimalist Footer */}
      <footer className="bg-[#f5f5f5] text-black py-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-3 gap-12 mb-16">
            <div className="space-y-4">
              <h4 className="font-bold uppercase tracking-widest text-sm mb-6">Contact & Hours</h4>
              <p className="text-sm text-gray-600 font-light leading-relaxed">
                123 Elite Avenue<br />
                Metropolis, NY 10001
              </p>
              <div className="text-sm text-gray-600 font-light space-y-1">
                <p>Mon - Fri: 5AM - 10PM</p>
                <p>Sat - Sun: 7AM - 8PM</p>
              </div>
            </div>
            <div className="space-y-4">
              <h4 className="font-bold uppercase tracking-widest text-sm mb-6">Quick Links</h4>
              <div className="flex flex-col space-y-3 text-sm font-bold uppercase tracking-widest text-gray-600">
                <a href="#" className="hover:text-black transition-colors">Home</a>
                <a href="#" className="hover:text-black transition-colors">Memberships</a>
                <a href="#" className="hover:text-black transition-colors">Classes</a>
                <a href="#" className="hover:text-black transition-colors">Contact</a>
              </div>
            </div>
            <div className="space-y-4">
              <h4 className="font-bold uppercase tracking-widest text-sm mb-6">Stay In Touch</h4>
              <p className="text-sm text-gray-600 font-light mb-4">Subscribe to our newsletter for updates and exclusive offers.</p>
              <div className="flex">
                <input 
                  type="email" 
                  placeholder="Email Address" 
                  className="bg-white border border-gray-300 px-4 py-3 text-sm flex-1 outline-none focus:border-black transition-colors"
                />
                <button className="bg-black text-white px-6 py-3 text-sm font-bold uppercase tracking-widest hover:bg-gray-800 transition-colors">
                  Subscribe
                </button>
              </div>
            </div>
          </div>
          <div className="border-t border-gray-200 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs font-light text-gray-500 uppercase tracking-widest">
            <div className="font-bold text-lg text-black">FORGE.</div>
            <div>© 2024 Forge Fitness. All rights reserved.</div>
          </div>
        </div>
      </footer>
    </div>
  )
}

