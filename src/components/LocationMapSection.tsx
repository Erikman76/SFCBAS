import React, { useState } from 'react';
import { TRANSIT_INFO, CENTER_INFO } from '../data/cbasData';
import { MapPin, Navigation, Bus, Car, Accessibility, Phone, ExternalLink, Search, Clock, Compass } from 'lucide-react';
import { APIProvider, Map, AdvancedMarker, Pin } from '@vis.gl/react-google-maps';

export const LocationMapSection: React.FC = () => {
  const [userStartAddress, setUserStartAddress] = useState<string>('');
  const [directionsUrl, setDirectionsUrl] = useState<string>(
    `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(TRANSIT_INFO.address)}`
  );

  const googleMapsKey =
    process.env.GOOGLE_MAPS_PLATFORM_KEY ||
    (import.meta as any).env?.VITE_GOOGLE_MAPS_PLATFORM_KEY ||
    '';

  const centerCoordinates = { lat: 37.7844, lng: -122.4335 }; // 1550 Steiner St, San Francisco, CA 94115

  const handleCalculateRoute = (e: React.FormEvent) => {
    e.preventDefault();
    if (userStartAddress.trim()) {
      const url = `https://www.google.com/maps/dir/?api=1&origin=${encodeURIComponent(
        userStartAddress + ', San Francisco, CA'
      )}&destination=${encodeURIComponent(TRANSIT_INFO.address)}`;
      setDirectionsUrl(url);
      window.open(url, '_blank');
    }
  };

  return (
    <section id="location" className="py-16 bg-white dark:bg-slate-950 border-b border-slate-200 dark:border-slate-800">
      <div className="max-w-7xl mx-auto px-4">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-10 space-y-3">
          <div className="inline-flex items-center gap-2 bg-amber-100 text-amber-900 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
            <MapPin className="w-3.5 h-3.5 text-amber-700" />
            Location & Transportation Guide
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-slate-900 dark:text-white tracking-tight">
            Visit San Francisco CBAS
          </h2>
          <p className="text-base text-slate-600 dark:text-slate-300">
            Conveniently located in San Francisco's Western Addition / Lower Pacific Heights neighborhood at <strong className="text-slate-900 dark:text-white">1550 Steiner Street</strong> with accessible MUNI transit and dedicated van pickup zones.
          </p>
        </div>

        {/* 2-Column Map & Directions Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Interactive Map Display */}
          <div className="lg:col-span-7 bg-slate-900 text-white rounded-3xl overflow-hidden shadow-2xl border border-slate-800 flex flex-col">
            {/* Map Header Bar */}
            <div className="p-4 bg-slate-900 border-b border-slate-800 flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <MapPin className="w-5 h-5 text-amber-400 shrink-0" />
                <div>
                  <h3 className="font-bold text-sm text-white">{CENTER_INFO.name}</h3>
                  <p className="text-xs text-slate-400">{TRANSIT_INFO.address}</p>
                </div>
              </div>
              <a
                href={directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-amber-500 hover:bg-amber-600 text-slate-950 font-black text-xs px-3.5 py-2 rounded-xl transition-colors flex items-center gap-1.5 shadow"
              >
                <Navigation className="w-3.5 h-3.5" />
                <span>Open in Google Maps</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>

            {/* Google Map Box */}
            <div className="w-full h-[380px] sm:h-[420px] bg-slate-800 relative">
              {googleMapsKey ? (
                <APIProvider apiKey={googleMapsKey} version="weekly">
                  <Map
                    defaultCenter={centerCoordinates}
                    defaultZoom={15}
                    mapId="DEMO_MAP_ID"
                    internalUsageAttributionIds={['gmp_mcp_codeassist_v1_aistudio']}
                    style={{ width: '100%', height: '100%' }}
                  >
                    <AdvancedMarker position={centerCoordinates}>
                      <Pin background="#ea580c" glyphColor="#ffffff" borderColor="#ffffff" />
                    </AdvancedMarker>
                  </Map>
                </APIProvider>
              ) : (
                /* High-Quality Embed Iframe Fallback for 1550 Steiner St, SF CA */
                <iframe
                  title="San Francisco CBAS Google Map"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  loading="lazy"
                  allowFullScreen
                  src="https://maps.google.com/maps?q=1550%20Steiner%20St,%20San%20Francisco,%20CA%2094115&t=&z=16&ie=UTF8&iwloc=&output=embed"
                ></iframe>
              )}
            </div>

            {/* Quick Route Search Form */}
            <div className="p-4 bg-slate-900/90 border-t border-slate-800">
              <form onSubmit={handleCalculateRoute} className="flex flex-col sm:flex-row items-center gap-2">
                <div className="relative w-full">
                  <Search className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                  <input
                    type="text"
                    value={userStartAddress}
                    onChange={(e) => setUserStartAddress(e.target.value)}
                    placeholder="Enter your San Francisco address or neighborhood..."
                    className="w-full bg-slate-800 border border-slate-700 text-white pl-9 pr-3 py-2 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-amber-400 placeholder:text-slate-500"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full sm:w-auto bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs px-4 py-2.5 rounded-xl transition-colors shrink-0 flex items-center justify-center gap-1.5"
                >
                  <Compass className="w-4 h-4" />
                  <span>Get Directions</span>
                </button>
              </form>
            </div>
          </div>

          {/* Right Column: Address Details, MUNI Lines, and Accessibility */}
          <div className="lg:col-span-5 space-y-5">
            {/* Address & Hours Card */}
            <div className="bg-slate-50 dark:bg-slate-900 rounded-2xl p-6 border border-slate-200 dark:border-slate-800 text-center space-y-4">
              <h3 className="font-bold text-slate-900 dark:text-white text-base flex items-center justify-center gap-2">
                <MapPin className="w-5 h-5 text-amber-600" />
                <span>Center Location & Hours</span>
              </h3>
              <div className="text-sm text-slate-800 dark:text-slate-200 text-center space-y-2">
                <p className="font-bold text-base text-slate-900 dark:text-white">
                  1550 Steiner St
                </p>
                <p className="font-medium">
                  San Francisco, CA 94115
                </p>
                <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                  Western Addition / Pacific Heights
                </p>
                <div className="pt-3 border-t border-slate-200 dark:border-slate-800 space-y-1">
                  <p className="font-bold text-base text-amber-600 dark:text-amber-400">
                    <a href="tel:4159634802" className="hover:underline">415-963-4802</a>
                  </p>
                  <p className="text-xs text-slate-600 dark:text-slate-400 font-medium">
                    Fax: 415-839-9564
                  </p>
                </div>
                <div className="pt-3 border-t border-slate-200 dark:border-slate-800">
                  <p className="text-xs font-bold text-slate-900 dark:text-white">
                    Monday – Friday: 8:00 AM – 4:30 PM
                  </p>
                </div>
              </div>
            </div>

            {/* Public Transit MUNI Bus Lines */}
            <div className="bg-slate-50 dark:bg-slate-900 rounded-2xl p-5 border border-slate-200 dark:border-slate-800 space-y-3">
              <h3 className="font-bold text-slate-900 dark:text-white text-base flex items-center gap-2">
                <Bus className="w-5 h-5 text-blue-900 dark:text-blue-400" />
                <span>San Francisco MUNI Transit Lines</span>
              </h3>
              <div className="space-y-2 text-xs">
                {TRANSIT_INFO.muniLines.map((muni, idx) => (
                  <div key={idx} className="bg-white dark:bg-slate-800 p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 flex items-start gap-2.5">
                    <span className="bg-blue-900 text-white font-black px-2 py-0.5 rounded text-[10px] shrink-0">
                      MUNI
                    </span>
                    <div>
                      <span className="font-bold text-slate-900 dark:text-white block">{muni.line}</span>
                      <span className="text-slate-500 dark:text-slate-400">{muni.stop}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Wheelchair Accessibility & Parking */}
            <div className="bg-emerald-50 dark:bg-emerald-950/30 rounded-2xl p-5 border border-emerald-200 dark:border-emerald-900/60 space-y-3">
              <h3 className="font-bold text-emerald-900 dark:text-emerald-300 text-base flex items-center gap-2">
                <Accessibility className="w-5 h-5 text-emerald-700 dark:text-emerald-400" />
                <span>Senior & Wheelchair Accessibility</span>
              </h3>
              <ul className="space-y-1.5 text-xs text-emerald-900 dark:text-emerald-200">
                {TRANSIT_INFO.accessibility.map((acc, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="text-emerald-600 dark:text-emerald-400 font-bold">•</span>
                    <span>{acc}</span>
                  </li>
                ))}
              </ul>
              <div className="pt-2 border-t border-emerald-200 dark:border-emerald-900 text-[11px] text-emerald-800 dark:text-emerald-300">
                <Car className="w-3.5 h-3.5 inline mr-1 text-emerald-700" />
                <span><strong>Parking:</strong> {TRANSIT_INFO.parking}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
