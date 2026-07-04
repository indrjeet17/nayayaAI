import React, { useState } from 'react';
import { useNotification } from '../context/NotificationContext';
import { 
  FiSearch, FiUsers, FiStar, FiCalendar, FiMapPin, 
  FiDollarSign, FiClock, FiPlus, FiCheckCircle, FiUpload 
} from 'react-icons/fi';
import Card, { CardHeader, CardTitle, CardContent } from '../components/ui/Card';
import Button from '../components/ui/Button';
import Modal from '../components/ui/Modal';
import * as mockDb from '../utils/mockData';

export const LawyerConsultation = () => {
  const { showToast } = useNotification();
  const [lawyers, setLawyers] = useState(mockDb.mockLawyers);
  const [search, setSearch] = useState('');
  const [specialtyFilter, setSpecialtyFilter] = useState('All');
  
  // Modals state
  const [bookingLawyer, setBookingLawyer] = useState(null);
  const [profileLawyer, setProfileLawyer] = useState(null);

  // Form Booking parameters
  const [appointmentDate, setAppointmentDate] = useState('2026-07-02');
  const [appointmentTime, setAppointmentTime] = useState('10:00 AM');
  const [attachedFiles, setAttachedFiles] = useState([]);

  const specializations = [
    'All',
    'Civil & Property Disputes',
    'Women & Family Law',
    'Cyber Law & Tech Compliance',
    'Labour & Employment Disputes',
  ];

  const handleBook = () => {
    if (!appointmentDate || !appointmentTime) {
      showToast('Please specify a date and time slot', 'warning');
      return;
    }
    showToast(`Appointment booked with ${bookingLawyer.name} for ${appointmentDate} at ${appointmentTime}`, 'success');
    setBookingLawyer(null);
    setAttachedFiles([]);
  };

  const handleFileUpload = (e) => {
    const files = Array.from(e.target.files);
    setAttachedFiles((prev) => [...prev, ...files.map((f) => f.name)]);
    showToast(`Attached ${files.length} document files`, 'success');
  };

  const filteredLawyers = lawyers.filter((l) => {
    const matchesSearch = l.name.toLowerCase().includes(search.toLowerCase());
    const matchesSpecialty = 
      specialtyFilter === 'All' || 
      l.specialization.toLowerCase() === specialtyFilter.toLowerCase();
    return matchesSearch && matchesSpecialty;
  });

  return (
    <div className="space-y-6 select-none">
      
      {/* Header controls */}
      <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
        {/* Search */}
        <div className="relative w-full md:max-w-md">
          <FiSearch className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4.5 w-4.5 text-slate-400" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search advocates by name..."
            className="w-full pl-11 pr-4 py-2.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-xs sm:text-sm text-slate-900 dark:text-white outline-none focus:border-primary transition-colors"
          />
        </div>

        {/* Filter Specialty */}
        <div className="flex items-center gap-1.5 overflow-x-auto w-full md:w-auto pb-1.5 md:pb-0 scrollbar-none">
          {specializations.map((spec) => (
            <button
              key={spec}
              onClick={() => setSpecialtyFilter(spec)}
              title={spec}
              className={`px-3 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-colors border cursor-pointer ${
                specialtyFilter === spec
                  ? 'bg-primary border-primary text-white'
                  : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-500 hover:border-slate-350 dark:hover:border-slate-700'
              }`}
            >
              {spec.split(' ')[0]} {/* short names */}
            </button>
          ))}
        </div>
      </div>

      {/* Grid List */}
      {filteredLawyers.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredLawyers.map((lawyer) => (
            <Card key={lawyer.id} className="flex gap-4 p-5 items-start">
              {/* Photo */}
              <img 
                src={lawyer.photo} 
                alt={lawyer.name} 
                className="h-16 w-16 sm:h-20 sm:w-20 rounded-2xl object-cover shrink-0 shadow"
              />

              {/* Data content */}
              <div className="flex-1 min-w-0 space-y-1">
                <div className="flex items-center justify-between gap-1 flex-wrap">
                  <h4 className="text-sm sm:text-base font-bold text-slate-950 dark:text-white truncate">
                    {lawyer.name}
                  </h4>
                  <div className="flex items-center text-amber-500 font-bold text-xs">
                    <FiStar className="h-3.5 w-3.5 fill-amber-500 mr-0.5" />
                    <span>{lawyer.rating}</span>
                    <span className="text-[10px] text-slate-400 ml-0.5 font-normal">({lawyer.reviews})</span>
                  </div>
                </div>
                
                <p className="text-xs text-primary font-semibold">{lawyer.specialization}</p>
                
                <div className="flex items-center gap-4 text-[10px] text-slate-400 font-medium py-1.5">
                  <span className="flex items-center gap-0.5"><FiClock className="h-3 w-3" /> {lawyer.experience} Yrs Exp</span>
                  <span className="flex items-center gap-0.5"><FiMapPin className="h-3 w-3 truncate" /> {lawyer.location.split(',')[0]}</span>
                  <span className="flex items-center gap-0.5 font-bold text-slate-655 dark:text-slate-350"><FiDollarSign className="h-3 w-3" /> {lawyer.fee}</span>
                </div>

                <div className="flex gap-2 pt-2">
                  <Button 
                    size="sm" 
                    onClick={() => setBookingLawyer(lawyer)}
                    icon={FiCalendar}
                    title={`Book consultation slot with ${lawyer.name}`}
                  >
                    Book Slot
                  </Button>
                  <Button 
                    size="sm" 
                    variant="outline" 
                    onClick={() => setProfileLawyer(lawyer)}
                    title={`View biography and credentials of ${lawyer.name}`}
                  >
                    View Bio
                  </Button>
                </div>
              </div>
            </Card>
          ))}
        </div>
      ) : (
        <div className="text-center py-16 border border-dashed border-slate-200 dark:border-slate-800 rounded-3xl bg-slate-50/20 dark:bg-slate-900/10 max-w-lg mx-auto">
          <FiUsers className="h-10 w-10 text-slate-400 mx-auto mb-3 animate-pulse" />
          <h3 className="text-base font-bold text-slate-900 dark:text-slate-200">No advocates matching found</h3>
          <p className="text-xs text-slate-500 mt-1">Try resetting the filter specialization pill or search query.</p>
        </div>
      )}

      {/* Profile Detail Modal */}
      <Modal
        isOpen={!!profileLawyer}
        onClose={() => setProfileLawyer(null)}
        title="Advocate Professional Profile"
        size="md"
      >
        {profileLawyer && (
          <div className="space-y-4 text-xs sm:text-sm">
            <div className="flex gap-4 items-center">
              <img src={profileLawyer.photo} alt={profileLawyer.name} className="h-14 w-14 rounded-2xl object-cover shadow" />
              <div>
                <h3 className="font-bold text-base text-slate-950 dark:text-white">{profileLawyer.name}</h3>
                <p className="text-xs text-primary font-semibold">{profileLawyer.specialization}</p>
                <p className="text-xxs text-slate-400 mt-0.5 font-semibold">Registered bar counsel: BAR-MAH-{profileLawyer.experience}42</p>
              </div>
            </div>

            <div className="space-y-2 border-y border-slate-100 dark:border-slate-750 py-3 text-slate-650 dark:text-slate-350">
              <h4 className="font-bold text-xs uppercase tracking-wider text-slate-400">Professional Bio</h4>
              <p className="leading-relaxed font-sans">{profileLawyer.bio}</p>
            </div>

            <div className="flex items-center justify-between text-xs pt-1 select-text">
              <span className="text-slate-450">Contact Email:</span>
              <a href={`mailto:${profileLawyer.email}`} className="font-semibold text-primary hover:underline">{profileLawyer.email}</a>
            </div>

            <div className="pt-4 flex gap-2 justify-end">
              <Button variant="outline" onClick={() => setProfileLawyer(null)} title="Return to advocate directory">
                Go Back
              </Button>
              <Button 
                onClick={() => { setBookingLawyer(profileLawyer); setProfileLawyer(null); }} 
                icon={FiCalendar}
                title={`Schedule appointment session with ${profileLawyer.name}`}
              >
                Book Consultation Slot
              </Button>
            </div>
          </div>
        )}
      </Modal>

      {/* Appointment Booking Modal */}
      <Modal
        isOpen={!!bookingLawyer}
        onClose={() => setBookingLawyer(null)}
        title={`Schedule Slot: ${bookingLawyer?.name}`}
        size="md"
      >
        {bookingLawyer && (
          <div className="space-y-4 text-xs sm:text-sm">
            
            {/* Booking date & time inputs */}
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-[10px] font-semibold text-slate-450 uppercase mb-1">Appointment Date</label>
                <input
                  type="date"
                  value={appointmentDate}
                  onChange={(e) => setAppointmentDate(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-850 border border-slate-200 dark:border-slate-750 text-xs text-slate-900 dark:text-white outline-none"
                />
              </div>
              <div>
                <label className="block text-[10px] font-semibold text-slate-450 uppercase mb-1">Select Time Slot</label>
                <select
                  value={appointmentTime}
                  onChange={(e) => setAppointmentTime(e.target.value)}
                  className="w-full px-3 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-850 border border-slate-200 dark:border-slate-750 text-xs text-slate-900 dark:text-white outline-none font-sans"
                >
                  <option value="10:00 AM">10:00 AM</option>
                  <option value="11:30 AM">11:30 AM</option>
                  <option value="03:00 PM">03:00 PM</option>
                  <option value="04:30 PM">04:30 PM</option>
                </select>
              </div>
            </div>

            {/* Document Upload Zone */}
            <div className="space-y-2">
              <label className="block text-[10px] font-semibold text-slate-450 uppercase mb-1">Upload Case Documents (Optional)</label>
              <div className="border border-dashed border-slate-250 dark:border-slate-750 rounded-xl p-4 text-center bg-slate-50/50 dark:bg-slate-900/10 hover:border-primary relative transition-colors cursor-pointer group">
                <input 
                  type="file" 
                  multiple 
                  onChange={handleFileUpload}
                  className="absolute inset-0 opacity-0 cursor-pointer" 
                />
                <FiUpload className="h-6 w-6 text-slate-400 mx-auto mb-1.5 group-hover:text-primary transition-colors" />
                <span className="text-[10px] text-slate-500 font-bold block">Click to attach case summaries, contracts, or notices</span>
                <span className="text-[8px] text-slate-400 mt-0.5 block">PDF, JPG format accepted</span>
              </div>

              {attachedFiles.length > 0 && (
                <div className="space-y-1 pt-1.5">
                  <span className="text-[9px] font-bold text-slate-400 uppercase tracking-wider pl-0.5">Attached Files ({attachedFiles.length})</span>
                  <div className="divide-y divide-slate-100 dark:divide-slate-800">
                    {attachedFiles.map((name, idx) => (
                      <div key={idx} className="py-1.5 flex justify-between items-center text-[10px] text-slate-650 dark:text-slate-350">
                        <span className="truncate">{name}</span>
                        <span className="text-green-550 dark:text-green-400 font-bold flex items-center gap-0.5 shrink-0"><FiCheckCircle className="h-3 w-3" /> Ready</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Price Fee detail */}
            <div className="flex items-center justify-between p-3 bg-primary/5 dark:bg-primary/10 border border-primary/20 rounded-xl">
              <span className="text-xxs text-slate-500 font-bold uppercase tracking-wider">Consultation Fee:</span>
              <span className="text-xs font-bold text-slate-900 dark:text-white">{bookingLawyer.fee}</span>
            </div>

            <div className="pt-4 flex gap-2 justify-end">
              <Button variant="outline" onClick={() => setBookingLawyer(null)}>
                Cancel Booking
              </Button>
              <Button onClick={handleBook} icon={FiCalendar}>
                Confirm Appointment Slot
              </Button>
            </div>
          </div>
        )}
      </Modal>

    </div>
  );
};

export default LawyerConsultation;
