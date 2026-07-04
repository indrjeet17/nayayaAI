import React, { useState } from 'react';
import { useNotification } from '../context/NotificationContext';
import { 
  FiSearch, FiMapPin, FiPhone, FiCompass, 
  FiCheckCircle, FiChevronRight, FiNavigation 
} from 'react-icons/fi';
import Card, { CardHeader, CardTitle, CardContent } from '../components/ui/Card';
import Button from '../components/ui/Button';
import * as mockDb from '../utils/mockData';

export const NearbyServices = () => {
  const { showToast } = useNotification();
  const [services, setServices] = useState(mockDb.mockNearbyServices);
  const [search, setSearch] = useState('');
  const [typeFilter, setTypeFilter] = useState('all');

  const types = [
    { id: 'all', label: 'All Services' },
    { id: 'police', label: 'Police Stations' },
    { id: 'court', label: 'Courts' },
    { id: 'center', label: 'Legal Aid Clinics' },
  ];

  const handleRoute = (service) => {
    showToast(`Calculating route directions to ${service.name}...`, 'success');
  };

  const filteredServices = services.filter((s) => {
    const matchesSearch = s.name.toLowerCase().includes(search.toLowerCase()) || 
                          s.address.toLowerCase().includes(search.toLowerCase());
    const matchesType = typeFilter === 'all' || s.type === typeFilter;
    return matchesSearch && matchesType;
  });

  return (
    <div className="space-y-6 select-none">
      
      {/* Search and Filters */}
      <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
        {/* Search */}
        <div className="relative w-full md:max-w-md">
          <FiSearch className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4.5 w-4.5 text-slate-400" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search nearby services by address or name..."
            className="w-full pl-11 pr-4 py-2.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-xs sm:text-sm text-slate-900 dark:text-white outline-none focus:border-primary transition-colors"
          />
        </div>

        {/* Filter Pills */}
        <div className="flex items-center gap-1.5 overflow-x-auto w-full md:w-auto pb-1.5 md:pb-0 scrollbar-none">
          {types.map((t) => (
            <button
              key={t.id}
              onClick={() => setTypeFilter(t.id)}
              className={`px-3 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-colors border ${
                typeFilter === t.id
                  ? 'bg-primary border-primary text-white'
                  : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-500 hover:border-slate-350 dark:hover:border-slate-700'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>

      {/* Grid: Map + List Split panel */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        
        {/* Left Col: List of Services - 5 Cols */}
        <div className="lg:col-span-5 space-y-3 max-h-[500px] overflow-y-auto pr-1">
          {filteredServices.length > 0 ? (
            filteredServices.map((service) => (
              <Card 
                key={service.id} 
                onClick={() => handleRoute(service)}
                className="p-4 flex gap-3.5 hover:border-primary/20 dark:hover:border-primary/20 hover:scale-[1.01]"
              >
                <div className={`h-10 w-10 rounded-xl flex items-center justify-center shrink-0 ${
                  service.type === 'police' ? 'bg-red-50 dark:bg-red-950/20 text-red-500' :
                  service.type === 'court' ? 'bg-blue-50 dark:bg-blue-950/20 text-blue-500' :
                  'bg-green-50 dark:bg-green-950/20 text-green-500'
                }`}>
                  <FiMapPin className="h-5 w-5" />
                </div>
                <div className="flex-1 min-w-0 space-y-1">
                  <div className="flex justify-between items-start gap-1">
                    <h4 className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white truncate">
                      {service.name}
                    </h4>
                    <span className="text-[10px] text-primary font-bold shrink-0">{service.distance}</span>
                  </div>
                  <p className="text-[10px] text-slate-500 dark:text-slate-400 leading-normal line-clamp-2 font-sans">{service.address}</p>
                  <div className="flex items-center gap-2 pt-1.5 text-[9px] text-slate-450 font-bold font-sans select-text">
                    <FiPhone className="h-3 w-3 text-slate-400" />
                    <span>{service.phone}</span>
                  </div>
                </div>
              </Card>
            ))
          ) : (
            <div className="text-center py-12 text-slate-400 text-xs">
              No services found matching search filters.
            </div>
          )}
        </div>

        {/* Right Col: Map Placeholder - 7 Cols */}
        <div className="lg:col-span-7">
          <Card className="h-full min-h-[420px] bg-slate-900 text-slate-100 p-0 border border-slate-850 shadow-2xl relative overflow-hidden flex flex-col justify-between">
            {/* Header controls */}
            <div className="px-6 py-4 border-b border-slate-800 bg-slate-950 flex items-center justify-between z-10">
              <div className="flex items-center gap-2">
                <FiCompass className="h-4.5 w-4.5 text-primary animate-spin" />
                <span className="text-xs font-semibold text-slate-350">Interactive Location Map Tracker</span>
              </div>
              <Button size="sm" onClick={() => showToast('Locating your position...', 'info')} icon={FiNavigation}>
                Locate Me
              </Button>
            </div>

            {/* Premium Vector Grid Art for Map representation */}
            <div className="flex-1 bg-slate-950 flex items-center justify-center relative overflow-hidden p-8">
              {/* Radial grids */}
              <div className="absolute inset-0 bg-[radial-gradient(rgba(255,255,255,0.015)_1.5px,transparent_1.5px)] bg-[size:16px_16px] pointer-events-none" />
              <div className="absolute h-96 w-96 rounded-full border border-slate-850 opacity-20 animate-pulse" />
              <div className="absolute h-64 w-64 rounded-full border border-slate-850/60 opacity-30" />

              {/* Floating marker pins */}
              <div className="absolute top-[30%] left-[40%] text-primary flex flex-col items-center">
                <div className="h-8 w-8 rounded-full bg-primary/25 flex items-center justify-center animate-ping absolute" />
                <FiMapPin className="h-6 w-6 text-primary filter drop-shadow relative z-10" />
                <span className="text-[8px] bg-slate-900 border border-slate-800 px-1.5 py-0.5 rounded text-white font-mono mt-1 whitespace-nowrap shadow-xl">Ghatkopar Police</span>
              </div>

              <div className="absolute bottom-[25%] right-[30%] text-secondary flex flex-col items-center">
                <FiMapPin className="h-6 w-6 text-secondary filter drop-shadow" />
                <span className="text-[8px] bg-slate-900 border border-slate-800 px-1.5 py-0.5 rounded text-white font-mono mt-1 whitespace-nowrap shadow-xl">Kurla Court</span>
              </div>

              {/* Central user location marker */}
              <div className="absolute top-[50%] left-[55%] flex flex-col items-center">
                <span className="h-3.5 w-3.5 rounded-full bg-green-500 border-2 border-slate-950 animate-pulse shadow-md shadow-green-500/20" />
                <span className="text-[8px] font-bold text-green-400 mt-1 uppercase tracking-wider select-none font-sans">You Are Here</span>
              </div>

              <span className="text-xxs text-slate-500 absolute bottom-4 left-4 select-none font-mono">MAP CENTER: LAT 19.076 / LNG 72.877</span>
            </div>
          </Card>
        </div>

      </div>

    </div>
  );
};

export default NearbyServices;
