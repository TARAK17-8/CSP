import { motion } from 'framer-motion';
import { MapPin, Phone, Navigation, Clock, Star } from 'lucide-react';

const hospitals = [
  { name: 'Apollo Hospital', type: 'Multi-Specialty', distance: '2.3 km', rating: 4.5, phone: '080-12345678', emergency: true },
  { name: 'City General Hospital', type: 'Government', distance: '4.1 km', rating: 3.8, phone: '080-87654321', emergency: true },
  { name: 'Fortis Healthcare', type: 'Private', distance: '5.7 km', rating: 4.7, phone: '080-23456789', emergency: false },
  { name: 'Manipal Hospital', type: 'Multi-Specialty', distance: '8.2 km', rating: 4.6, phone: '080-34567890', emergency: true },
];

export default function Nearby() {
  return (
    <div className="min-h-screen pt-20 pb-12 bg-gradient-to-b from-[#F7FAFC] to-[#EDF6F9]">
      <div className="max-w-2xl mx-auto px-4">
        <div className="mb-6">
          <h1 className="font-display font-bold text-3xl text-[#1F2937] mb-2">Nearby Hospitals</h1>
          <p className="text-[#6B7280]">Find hospitals and clinics near you</p>
        </div>

        {/* Filter Pills */}
        <div className="flex gap-2 mb-6 overflow-x-auto pb-2">
          {['All', 'Emergency', 'Hospitals', 'Clinics', 'Pharmacies'].map((filter) => (
            <button
              key={filter}
              className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all ${
                filter === 'All' ? 'bg-teal text-white' : 'bg-white text-[#6B7280] hover:bg-teal/10'
              }`}
            >
              {filter}
            </button>
          ))}
        </div>

        {/* Map Placeholder */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass-card p-4 mb-6 h-48 flex items-center justify-center bg-gradient-to-br from-teal/5 to-blue-accent/5"
        >
          <div className="text-center">
            <MapPin className="w-8 h-8 text-teal mx-auto mb-2" />
            <p className="text-sm text-[#6B7280]">Interactive map available in app</p>
          </div>
        </motion.div>

        {/* Hospital Cards */}
        <div className="space-y-3">
          {hospitals.map((hospital, index) => (
            <motion.div
              key={hospital.name}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="glass-card p-4 hover:shadow-elevated transition-shadow"
            >
              <div className="flex items-start justify-between mb-2">
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="font-medium text-[#1F2937]">{hospital.name}</h3>
                    {hospital.emergency && (
                      <span className="px-2 py-0.5 bg-emergency/10 text-emergency text-[10px] font-medium rounded-full">
                        24/7
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-[#6B7280]">{hospital.type}</p>
                </div>
                <div className="flex items-center gap-1">
                  <Star className="w-3 h-3 text-warning fill-warning" />
                  <span className="text-xs font-medium">{hospital.rating}</span>
                </div>
              </div>
              <div className="flex items-center justify-between text-xs text-[#6B7280]">
                <div className="flex items-center gap-3">
                  <span className="flex items-center gap-1">
                    <MapPin className="w-3 h-3" /> {hospital.distance}
                  </span>
                  <span className="flex items-center gap-1">
                    <Clock className="w-3 h-3" /> Open now
                  </span>
                </div>
                <div className="flex gap-2">
                  <a href={`tel:${hospital.phone}`} className="p-2 bg-teal/10 rounded-lg hover:bg-teal/20 transition-colors">
                    <Phone className="w-4 h-4 text-teal" />
                  </a>
                  <button className="p-2 bg-teal/10 rounded-lg hover:bg-teal/20 transition-colors">
                    <Navigation className="w-4 h-4 text-teal" />
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
