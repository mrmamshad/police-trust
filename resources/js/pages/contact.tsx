import React from 'react';
import SiteLayout from '../layouts/SiteLayout';
import { Phone, Smartphone, Mail, MapPin } from 'lucide-react';

export default function ContactPage() {
  return (
    <SiteLayout>
      <section className="bg-white py-16 md:py-20">
        <div className="container mx-auto px-4">
          <h1 className="mb-2 text-4xl font-extrabold text-gray-900 md:text-5xl">
            Location <span className="text-blue-700">& Contact</span>
          </h1>
          <p className="mb-10 max-w-3xl text-lg text-gray-700">
            We’re here to help. Reach us via phone or email, visit our corporate office, or scan the QR to open Google Maps.
          </p>

          <div className="grid grid-cols-1 gap-10 md:grid-cols-2">
            {/* Map Card */}
            <div className="overflow-hidden rounded-2xl border-2 border-blue-700 bg-white shadow-sm">
              <div className="aspect-[4/3] w-full">
                <iframe
                  title="Police Trust Location"
                  className="h-full w-full"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  src="https://www.google.com/maps?q=Police%20Trust%20Construction%20%26%20Development%20Ltd,%20Topkhana%20Road,%20Dhaka&output=embed"
                />
              </div>
            </div>

            {/* Contact Details */}
            <div>
              <div className="mb-8">
                <h2 className="mb-3 text-2xl font-extrabold text-gray-900">Contact</h2>
                <ul className="space-y-3 text-gray-800">
                  <li className="flex items-center gap-3">
                    <Phone className="h-5 w-5 text-blue-700" />
                    <span>+88 02-226637600</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <Smartphone className="h-5 w-5 text-blue-700" />
                    <span>+8801321142100–20</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <Mail className="h-5 w-5 text-blue-700" />
                    <a href="mailto:policetrust2021@gmail.com" className="hover:underline">policetrust2021@gmail.com</a>
                  </li>
                </ul>
              </div>

              <div className="mb-8">
                <h2 className="mb-3 text-2xl font-extrabold text-gray-900">Corporate Office</h2>
                <p className="flex items-start gap-3 text-gray-800">
                  <MapPin className="mt-1 h-5 w-5 text-blue-700" />
                  13/1, Topkhana Road (2nd & 3rd Floor), Segunbagicha, Dhaka-1000
                </p>
              </div>

              {/* QR Row */}
              <div className="flex items-center gap-6">
                <div>
                  <h3 className="mb-2 text-lg font-extrabold text-gray-900">Google Map</h3>
                  <p className="text-gray-700">Scan the QR to open the location on your phone.</p>
                </div>
                <img
                  src="https://api.qrserver.com/v1/create-qr-code/?size=140x140&data=https%3A%2F%2Fmaps.app.goo.gl%2F"
                  alt="Google Map QR"
                  className="h-28 w-28 rounded-md border"
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}
