import React from 'react'

export default function About() {
  return (
    <div>
      
      

      <div className="bg-gray-50 text-gray-800">
      {/* Hero Section */}
      <section className="relative w-full h-72 bg-cover bg-center" 
        style={{ backgroundImage: "url('https://upload.wikimedia.org/wikipedia/commons/d/d4/Udupi_Sri_Krishna_Temple.jpg')" }}>
        <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
          <h1 className="text-2xl md:text-5xl font-bold text-white drop-shadow-lg">
            About Udupi
          </h1>
        </div>
      </section>

      {/* Content Section */}
      <section className="max-w-5xl mx-auto px-6 py-12">
        <h2 className="text-3xl font-semibold text-emerald-700 mb-4">History & Heritage</h2>
        <p className="text-gray-700 leading-relaxed mb-6">
          The name <strong>Udupi</strong> is believed to originate from the Tulu word 
          <em> “Odipu”</em>, meaning “emergence,” linked to a temple at nearby Malpe dedicated 
          to Vadabhandeshwara. Another theory connects it to the Sanskrit term <em>“Udupa”</em> 
          (moon), referencing Lord Shiva’s blessing that restored the moon’s shine.
        </p>

        <h3 className="text-2xl font-semibold text-emerald-700 mb-3">Spiritual Legacy</h3>
        <p className="text-gray-700 leading-relaxed mb-6">
          Udupi is synonymous with <strong>Sri Krishna Matha</strong>, founded in the 13th century 
          by the saint <strong>Shri Madhvacharya</strong>. He also established the 
          <em> Ashta Mathas</em> (eight monasteries) that continue to manage the temple.  
          The temple’s unique practice allows devotees to view Lord Krishna through a silver-plated window 
          called the <em>Navagraha Kitiki</em>.
        </p>

        <h3 className="text-2xl font-semibold text-emerald-700 mb-3">Ancient Temples & Monuments</h3>
        <ul className="list-disc list-inside text-gray-700 space-y-2 mb-6">
          <li><strong>Anantheshwara Temple</strong> — one of the oldest shrines dedicated to Lord Vishnu.</li>
          <li><strong>Suralu Mud Palace</strong> — built in 1511, an example of traditional Tuluva architecture.</li>
          <li><strong>Hasta Shilpa Heritage Village</strong> — open-air museum preserving Karnataka’s heritage homes.</li>
          <li><strong>Barkur</strong> — the ancient port town of the Alupa dynasty.</li>
          <li><strong>Coin Museum (Corporation Bank Heritage Museum)</strong> — showcasing India’s monetary evolution.</li>
        </ul>

        <h3 className="text-2xl font-semibold text-emerald-700 mb-3">Culture & Cuisine</h3>
        <p className="text-gray-700 leading-relaxed mb-6">
          Over centuries, Udupi has evolved as a vibrant center of spirituality, art, and learning.  
          It’s also home to the world-famous <strong>Udupi cuisine</strong> — celebrated for its 
          simple, vegetarian dishes served in restaurants across India and beyond.  
          Major festivals like <strong>Paryaya</strong> and <strong>Car Festival</strong> attract thousands of devotees.
        </p>

        {/* Highlight Box */}
        <div className="bg-emerald-100 border-l-4 border-emerald-500 p-4 rounded-lg shadow-sm">
          <p className="text-emerald-900 font-medium">
            “Udupi is not just a destination — it’s a divine blend of heritage, devotion, and coastal charm.”
          </p>
        </div>
        <div>
          <p className='p-2 text-5xl text-cyan-700'>History</p>
      <p className='p-2 text-justify text-2xl decoration-2 text-amber-700'>
        It is widely believed that the name of Udupi was derived from its Tulu name Odipu.The Tulu name in turn is associated with a temple at Malpe, devoted to Vadabhandeshwara.
Another story is that the name Udupi came from the combination of the Sanskrit words Udu and Pa, which mean “stars” and “lord.” According to legend, the moon’s light was once reduced due to a curse by King Daksha, whose 27 daughters (the 27 stars,according to Hindu astrology) were married to the moon. The moon prayed to Lord Shiva to get back its original shine. Lord Shiva was pleased with the moon’s prayer and restored its shine. Legend says that the moon and his wives made their prayer at the Chandramouleeshwara temple at Udupi, creating a linga that can be seen even today. According to this story, therefore, Udupi means the land of the “lord of the stars,” the moon.
     </p>
        </div>
      </section>
    </div>

    </div>
  )
}
