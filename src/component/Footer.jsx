import React from 'react'

export const Footer = () => {
  return (
    <div className="bg-black text-white py-10">
        <div className="grid grid-cols-1 md:grid-cols-5 gap-8 px-6 items-center justify-center">
   
          <div>
            <h3 className="text-xl font-semibold mb-3">CS — Ticket System</h3>
            <p className="text-sm leading-relaxed text-gray-400">
              Lorem Ipsum is simply dummy text of the printing and typesetting industry.
              Lorem Ipsum has been the industry's standard dummy text ever since the 1500s.
            </p>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-3">Company</h4>
            <ul className="space-y-2 text-gray-400">
              <li><a href="#" className="hover:text-white">About Us</a></li>
              <li><a href="#" className="hover:text-white">Our Mission</a></li>
              <li><a href="#" className="hover:text-white">Contact Sales</a></li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-lg font-semibold mb-3">Services</h4>
            <ul className="space-y-2 text-gray-400">
              <li><a href="#" className="hover:text-white">Support</a></li>
              <li><a href="#" className="hover:text-white">Ticketing</a></li>
              <li><a href="#" className="hover:text-white">Consulting</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-3">Information</h4>
            <ul className="space-y-2 text-gray-400">
              <li><a href="#" className="hover:text-white">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-white">Terms & Conditions</a></li>
              <li><a href="#" className="hover:text-white">FAQs</a></li>
            </ul>
          </div>
          <div>
            <h4 className="text-lg font-semibold mb-3">Social Links</h4>
            <div className="flex flex-col">
              <a href="#" className="hover:text-blue-400">Facebook</a>
              <a href="#" className="hover:text-blue-400">Twitter</a>
              <a href="#" className="hover:text-blue-400">Instagram</a>
            </div>
          </div>
        </div>

        <div className="border-t border-white-700 mt-10 pt-6 text-center text-sm text-whte-500">
          © 2025 CS — Ticket System. All rights reserved.
        </div>
      </div>
  )
}
