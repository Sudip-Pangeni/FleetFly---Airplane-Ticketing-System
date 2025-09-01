import React from 'react';

const ETicket = ({ ticket, onClose }) => {
  if (!ticket) return null;

  const formatDate = (dateTimeStr) => {
    return new Date(dateTimeStr).toLocaleDateString('en-US', {
      weekday: 'short',
      day: 'numeric',
      month: 'short',
      year: 'numeric'
    });
  };

  const formatTime = (dateTimeStr) => {
    return new Date(dateTimeStr).toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit',
      hour12: true
    });
  };

  // Generate a barcode-like representation (purely visual)
  const generateBarcode = () => {
    return (
      <div className="barcode flex items-center justify-center h-12 bg-white border border-gray-300 rounded-md overflow-hidden">
        <div className="flex space-x-px">
          {Array.from({ length: 60 }).map((_, i) => (
            <div
              key={i}
              className={`h-8 ${Math.random() > 0.4 ? 'bg-black' : 'bg-transparent'}`}
              style={{ width: Math.floor(Math.random() * 3) + 1 + 'px' }}
            />
          ))}
        </div>
        <span className="mx-4 text-xs font-mono tracking-widest">{ticket._id?.slice(-12).toUpperCase() || 'TKT123456789'}</span>
      </div>
    );
  };

  // Generate QR code (visual representation)
  const generateQRCode = () => {
    return (
      <div className="qr-code bg-white p-2 rounded-lg border-2 border-dashed border-blue-300 inline-block">
        <div className="grid grid-cols-4 gap-1 w-20 h-20">
          {Array.from({ length: 16 }).map((_, i) => (
            <div
              key={i}
              className={`w-4 h-4 rounded-sm ${Math.random() > 0.4 ? 'bg-blue-600' : 'bg-gray-200'}`}
            />
          ))}
        </div>
      </div>
    );
  };

  return (
    <>
      <style>
        {`
          @media print {
            body * {
              visibility: hidden;
            }
            .print-ticket, .print-ticket * {
              visibility: visible;
            }
            .print-ticket {
              position: absolute;
              left: 0;
              top: 0;
              width: 100%;
              height: 100%;
              background: white !important;
              color: black !important;
              box-shadow: none !important;
              border: none !important;
              border-radius: 0 !important;
              margin: 0 !important;
              padding: 0 !important;
            }
            .print-ticket > * {
              border-radius: 0 !important;
            }
            .no-print {
              display: none !important;
            }
            .print-only {
              display: block !important;
            }
            .barcode {
              border: 1px solid #000 !important;
            }
            .bg-gray-800 {
              background-color: #1f2937 !important;
              color: white !important;
              -webkit-print-color-adjust: exact;
              color-adjust: exact;
            }
            .bg-gradient-to-r {
              background: linear-gradient(135deg, #1e40af 0%, #7e22ce 100%) !important;
              -webkit-print-color-adjust: exact;
              color-adjust: exact;
            }
            .bg-blue-100 {
              background-color: #dbeafe !important;
              -webkit-print-color-adjust: exact;
              color-adjust: exact;
            }
            .bg-yellow-50 {
              background-color: #fefce8 !important;
              -webkit-print-color-adjust: exact;
              color-adjust: exact;
            }
            .border-yellow-200 {
              border-color: #fde68a !important;
            }
            .text-blue-100 {
              color: #dbeafe !important;
            }
            .text-green-300 {
              color: #22c55e !important;
            }
            .text-primary-600 {
              color: #4f46e5 !important;
            }
            .shadow-md, .shadow-lg, .shadow-xl {
              box-shadow: 0 2px 4px rgba(0,0,0,0.1) !important;
            }
            .airline-pattern {
              background-image: none !important;
            }
          }
          .print-only {
            display: none;
          }
          .airline-pattern {
            background-image: url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%239C92AC' fill-opacity='0.05'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E");
          }
        `}
      </style>

      <div className="fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center z-50 p-4 backdrop-blur-sm no-print">
        <div className="print-ticket bg-gradient-to-br from-blue-50 to-indigo-100 rounded-3xl shadow-2xl max-w-2xl w-full max-h-screen overflow-y-auto border-2 border-white airline-pattern">
          {/* Print header - only shows when printing */}
          <div className="print-only bg-gray-800 text-white p-4 text-center border-b-2 border-gray-600">
            <h1 className="text-2xl font-bold">FleetFly E-Ticket</h1>
            <p className="text-sm">Valid Travel Document - Keep this ticket until the end of your journey</p>
          </div>

          {/* Header with airline branding */}
          <div className="bg-gradient-to-r from-blue-700 to-purple-700 text-white p-6 rounded-t-3xl border-b-4 border-blue-500 relative overflow-hidden">
            {/* Decorative elements */}
            <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -mr-16 -mt-16"></div>
            <div className="absolute bottom-0 left-0 w-24 h-24 bg-white/5 rounded-full -ml-12 -mb-12"></div>
            
            <div className="flex justify-between items-start mb-6 relative z-10">
              <div>
                <h2 className="text-4xl font-bold mb-2 tracking-tight">FleetFly</h2>
                <p className="text-blue-200 font-medium">Electronic Booking Confirmation</p>
              </div>
              <button
                onClick={onClose}
                className="text-white/80 hover:text-white transition-colors p-2 rounded-full hover:bg-white/10 no-print"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
            
            <div className="flex justify-between items-center bg-white/10 p-5 rounded-xl backdrop-blur-sm border border-white/20 relative z-10">
              <div>
                <p className="text-sm text-blue-200 font-semibold">Flight Number</p>
                <p className="text-2xl font-bold tracking-wider">{ticket.flightNumber}</p>
              </div>
              <div className="text-center">
                <p className="text-sm text-blue-200 font-semibold">Departure Date</p>
                <p className="text-xl font-bold">{formatDate(ticket.departure)}</p>
              </div>
              <div className="text-right">
                <p className="text-sm text-blue-200 font-semibold">Status</p>
                <p className="text-xl font-bold text-green-300 flex items-center justify-end">
                  <span className="w-3 h-3 bg-green-400 rounded-full mr-2"></span>
                  {ticket.status || 'CONFIRMED'}
                </p>
              </div>
            </div>
          </div>

          <div className="p-6">
            {/* Route and timing information */}
            <div className="bg-white rounded-2xl shadow-lg p-6 mb-6 border border-gray-200">
              <h3 className="text-xl font-bold text-gray-800 mb-6 text-center border-b border-gray-200 pb-3">Flight Itinerary</h3>
              
              <div className="flex justify-between items-center mb-8">
                <div className="text-center">
                  <p className="text-3xl font-bold text-gray-800">{ticket.from}</p>
                  <p className="text-sm text-gray-500 uppercase tracking-wider mt-1">Origin</p>
                  <p className="text-lg font-semibold text-blue-600 mt-2">{formatTime(ticket.departure)}</p>
                </div>
                
                <div className="flex flex-col items-center flex-1 mx-6">
                  <div className="relative">
                    <div className="w-20 h-20 bg-blue-100 rounded-full flex items-center justify-center border-4 border-white shadow-lg">
                      <svg className="w-10 h-10 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                      </svg>
                    </div>
                    <div className="absolute -bottom-2 left-0 right-0 flex justify-center">
                      <div className="bg-blue-600 text-white text-xs px-3 py-1 rounded-full font-bold shadow-md">
                        {ticket.class?.toUpperCase() || 'ECONOMY'}
                      </div>
                    </div>
                  </div>
                  <div className="w-full h-1 bg-gradient-to-r from-blue-400 to-purple-400 mt-6 rounded-full relative">
                    <div className="absolute -top-1 left-1/2 transform -translate-x-1/2 w-3 h-3 bg-blue-600 rounded-full"></div>
                  </div>
                  <p className="text-xs text-gray-500 mt-2">Direct Flight</p>
                </div>
                
                <div className="text-center">
                  <p className="text-3xl font-bold text-gray-800">{ticket.to}</p>
                  <p className="text-sm text-gray-500 uppercase tracking-wider mt-1">Destination</p>
                  <p className="text-lg font-semibold text-blue-600 mt-2">{formatTime(ticket.arrival)}</p>
                </div>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 bg-gray-50 p-4 rounded-xl border border-gray-200">
                <div className="text-center">
                  <p className="text-sm text-gray-600 font-semibold">Passengers</p>
                  <p className="text-lg font-bold text-gray-800">{ticket.passengers} {ticket.passengers === 1 ? 'Passenger' : 'Passengers'}</p>
                </div>
                <div className="text-center">
                  <p className="text-sm text-gray-600 font-semibold">Booking Date</p>
                  <p className="text-lg font-bold text-gray-800">{formatDate(ticket.bookedAt)}</p>
                </div>
                <div className="text-center">
                  <p className="text-sm text-gray-600 font-semibold">Ticket Number</p>
                  <p className="text-lg font-bold text-gray-800 font-mono">#{ticket._id?.slice(-8).toUpperCase() || 'TKT12345'}</p>
                </div>
              </div>
            </div>

            {/* Payment information */}
            <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-2xl p-6 mb-6 shadow-lg border border-blue-400">
              <h3 className="text-xl font-semibold mb-4 flex items-center">
                <svg className="w-6 h-6 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                Payment Summary
              </h3>
              <div className="flex justify-between items-center">
                <div>
                  <p className="text-blue-200 font-medium">Total Amount Paid</p>
                  <p className="text-4xl font-bold">${ticket.price}</p>
                </div>
                <div className="text-right">
                  <p className="text-blue-200 font-medium">Payment Status</p>
                  <p className="text-xl font-semibold text-green-300 flex items-center justify-end">
                    <svg className="w-5 h-5 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                    </svg>
                    CONFIRMED
                  </p>
                </div>
              </div>
            </div>

            {/* Security and barcode section */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
              <div className="bg-white rounded-xl p-5 shadow-md border border-gray-200">
                <h4 className="text-lg font-semibold text-gray-800 mb-3">Security Features</h4>
                <div className="space-y-2">
                  <div className="flex items-center">
                    <div className="w-2 h-2 bg-blue-500 rounded-full mr-3"></div>
                    <span className="text-sm text-gray-600">Holographic border design</span>
                  </div>
                  <div className="flex items-center">
                    <div className="w-2 h-2 bg-blue-500 rounded-full mr-3"></div>
                    <span className="text-sm text-gray-600">Unique ticket number</span>
                  </div>
                  <div className="flex items-center">
                    <div className="w-2 h-2 bg-blue-500 rounded-full mr-3"></div>
                    <span className="text-sm text-gray-600">QR code verification</span>
                  </div>
                </div>
                <div className="mt-4 flex justify-center">
                  {generateQRCode()}
                </div>
              </div>
              
              <div className="bg-white rounded-xl p-5 shadow-md border border-gray-200">
                <h4 className="text-lg font-semibold text-gray-800 mb-3">Boarding Pass Barcode</h4>
                <div className="barcode-container bg-gray-100 p-4 rounded-lg">
                  <div className="barcode flex items-center justify-center h-16 bg-white border-2 border-gray-300 rounded-md overflow-hidden">
                    <div className="flex space-x-1">
                      {Array.from({ length: 40 }).map((_, i) => (
                        <div
                          key={i}
                          className={`h-12 ${Math.random() > 0.4 ? 'bg-black' : 'bg-transparent'}`}
                          style={{ width: Math.floor(Math.random() * 4) + 2 + 'px' }}
                        />
                      ))}
                    </div>
                  </div>
                  <p className="text-center text-xs font-mono tracking-widest mt-2 text-gray-600">
                    {ticket._id?.slice(-16).toUpperCase() || 'TKT123456789ABCDEF'}
                  </p>
                </div>
              </div>
            </div>

            {/* Important information */}
            <div className="bg-yellow-50 border-2 border-yellow-200 rounded-2xl p-6 mb-6">
              <h3 className="text-xl font-semibold text-yellow-800 mb-4 flex items-center">
                <svg className="w-6 h-6 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                </svg>
                Important Travel Information
              </h3>
              <ul className="text-sm text-yellow-700 space-y-3">
                <li className="flex items-start">
                  <span className="inline-block w-2 h-2 bg-yellow-500 rounded-full mt-1.5 mr-3 flex-shrink-0"></span>
                  <span>Check-in opens 24 hours before departure and closes 45 minutes prior to departure</span>
                </li>
                <li className="flex items-start">
                  <span className="inline-block w-2 h-2 bg-yellow-500 rounded-full mt-1.5 mr-3 flex-shrink-0"></span>
                  <span>Bring a valid government-issued photo ID and this e-ticket</span>
                </li>
                <li className="flex items-start">
                  <span className="inline-block w-2 h-2 bg-yellow-500 rounded-full mt-1.5 mr-3 flex-shrink-0"></span>
                  <span>Baggage allowance: 20kg check-in + 7kg carry-on per passenger</span>
                </li>
                <li className="flex items-start">
                  <span className="inline-block w-2 h-2 bg-yellow-500 rounded-full mt-1.5 mr-3 flex-shrink-0"></span>
                  <span>Proceed to security check at least 60 minutes before departure</span>
                </li>
              </ul>
            </div>

            {/* Action buttons */}
            <div className="flex flex-col sm:flex-row justify-center space-y-3 sm:space-y-0 sm:space-x-4 no-print">
              <button
                onClick={() => window.print()}
                className="bg-gradient-to-r from-blue-600 to-purple-600 text-white py-3 px-8 rounded-xl hover:from-blue-700 hover:to-purple-700 transition-all duration-200 shadow-lg flex items-center justify-center font-semibold"
              >
                <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2z" />
                </svg>
                Print Ticket
              </button>
              <button
                onClick={onClose}
                className="bg-white border-2 border-gray-300 text-gray-700 py-3 px-8 rounded-xl hover:bg-gray-50 transition-all duration-200 shadow-md flex items-center justify-center font-semibold"
              >
                <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                </svg>
                Close
              </button>
            </div>
          </div>

          {/* Footer */}
          <div className="bg-gray-800 text-white text-center p-5 rounded-b-3xl border-t-2 border-gray-700">
            <p className="font-medium">Thank you for choosing FleetFly. Have a pleasant journey!</p>
            <p className="mt-2 text-gray-400 text-sm">© {new Date().getFullYear()} FleetFly Airlines. All rights reserved.</p>
            <p className="text-gray-500 text-xs mt-1">Ticket issued electronically. Environmentally friendly.</p>
          </div>
        </div>
      </div>
    </>
  );
};

export default ETicket;