import React, { useState, useEffect } from 'react';

const FlightTrackingSystem = () => {
  // Nepal airports coordinates (scaled for our SVG map)
  const airports = {
    KTM: { name: 'Tribhuvan International Airport', position: { x: 50, y: 30 } },
    PKR: { name: 'Pokhara Airport', position: { x: 40, y: 40 } },
    BIR: { name: 'Biratnagar Airport', position: { x: 65, y: 70 } },
    BWA: { name: 'Gautam Buddha Airport', position: { x: 30, y: 60 } },
    BDP: { name: 'Bhadrapur Airport', position: { x: 55, y: 85 } },
  };

  // Enhanced mock data for flights in Nepal
  const [flights, setFlights] = useState([
    { 
      id: 1, 
      flightNumber: 'RA201', 
      airline: 'Nepal Airlines',
      origin: 'KTM', 
      originName: 'Kathmandu',
      destination: 'PKR', 
      destinationName: 'Pokhara',
      status: 'In Flight', 
      altitude: '18,000 ft', 
      speed: '320 mph',
      aircraft: 'ATR 72',
      departureTime: '2023-06-15T14:30:00',
      arrivalTime: '2023-06-15T15:15:00',
      duration: '45m',
      progress: 5,
      position: { x: 45, y: 35 },
      route: [[50, 30], [45, 35], [40, 40]]
    },
    { 
      id: 2, 
      flightNumber: 'YT301', 
      airline: 'Yeti Airlines',
      origin: 'KTM', 
      originName: 'Kathmandu',
      destination: 'BIR', 
      destinationName: 'Biratnagar',
      status: 'In Flight', 
      altitude: '20,000 ft', 
      speed: '350 mph',
      aircraft: 'De Havilland Dash 8',
      departureTime: '2023-06-15T15:15:00',
      arrivalTime: '2023-06-15T16:10:00',
      duration: '55m',
      progress: 40,
      position: { x: 57, y: 50 },
      route: [[50, 30], [57, 50], [65, 70]]
    },
    { 
      id: 3, 
      flightNumber: 'RA115', 
      airline: 'Nepal Airlines',
      origin: 'PKR', 
      originName: 'Pokhara',
      destination: 'KTM', 
      destinationName: 'Kathmandu',
      status: 'Scheduled', 
      altitude: '0 ft', 
      speed: '0 mph',
      aircraft: 'ATR 72',
      departureTime: '2023-06-15T18:20:00',
      arrivalTime: '2023-06-15T19:05:00',
      duration: '45m',
      progress: 0,
      position: { x: 40, y: 40 },
      route: [[40, 40], [50, 30]]
    },
    { 
      id: 4, 
      flightNumber: 'SA451', 
      airline: 'Shree Airlines',
      origin: 'KTM', 
      originName: 'Kathmandu',
      destination: 'BWA', 
      destinationName: 'Bhairahawa',
      status: 'In Flight', 
      altitude: '15,000 ft', 
      speed: '300 mph',
      aircraft: 'Airbus A320',
      departureTime: '2023-06-15T13:45:00',
      arrivalTime: '2023-06-15T14:30:00',
      duration: '45m',
      progress: 75,
      position: { x: 40, y: 45 },
      route: [[50, 30], [40, 45], [30, 60]]
    },
    { 
      id: 5, 
      flightNumber: 'BZ701', 
      airline: 'Buddha Air',
      origin: 'KTM', 
      originName: 'Kathmandu',
      destination: 'BDP', 
      destinationName: 'Bhadrapur',
      status: 'In Flight', 
      altitude: '22,000 ft', 
      speed: '380 mph',
      aircraft: 'Beechcraft 1900D',
      departureTime: '2023-06-15T10:30:00',
      arrivalTime: '2023-06-15T11:45:00',
      duration: '1h 15m',
      progress: 85,
      position: { x: 52, y: 80 },
      route: [[50, 30], [52, 80], [55, 85]]
    },
  ]);

  const [selectedFlight, setSelectedFlight] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');

  // Simulate live updates
  useEffect(() => {
    const interval = setInterval(() => {
      setFlights(prevFlights => 
        prevFlights.map(flight => {
          if (flight.status === 'In Flight') {
            // Update progress
            let newProgress = flight.progress;
            if (flight.id === 1) newProgress = Math.min(95, flight.progress + 5);
            if (flight.id === 2) newProgress = Math.min(90, flight.progress + 4);
            if (flight.id === 4) newProgress = Math.min(99, flight.progress + 6);
            if (flight.id === 5) newProgress = Math.min(97, flight.progress + 3);
            
            // Update position based on progress
            const route = flight.route;
            const totalPoints = route.length;
            const progressPerSegment = 100 / (totalPoints - 1);
            const currentSegment = Math.floor(newProgress / progressPerSegment);
            const segmentProgress = (newProgress % progressPerSegment) / progressPerSegment;
            
            if (currentSegment < totalPoints - 1) {
              const startPoint = route[currentSegment];
              const endPoint = route[currentSegment + 1];
              
              const newX = startPoint[0] + (endPoint[0] - startPoint[0]) * segmentProgress;
              const newY = startPoint[1] + (endPoint[1] - startPoint[1]) * segmentProgress;
              
              return {
                ...flight,
                position: { x: newX, y: newY },
                progress: newProgress
              };
            }
            
            return {
              ...flight,
              progress: newProgress
            };
          }
          return flight;
        })
      );
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  const filteredFlights = flights.filter(flight => {
    const matchesSearch = 
      flight.flightNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
      flight.origin.toLowerCase().includes(searchTerm.toLowerCase()) ||
      flight.destination.toLowerCase().includes(searchTerm.toLowerCase()) ||
      flight.airline.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesStatus = 
      filterStatus === 'all' || 
      (filterStatus === 'in-flight' && flight.status === 'In Flight') ||
      (filterStatus === 'scheduled' && flight.status === 'Scheduled');
    
    return matchesSearch && matchesStatus;
  });

  // Function to format time
  const formatTime = (dateString) => {
    return new Date(dateString).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  // Simplified Nepal map outline coordinates
  const nepalOutline = "M45,20 L50,30 L55,35 L60,40 L65,45 L70,50 L75,55 L80,60 L75,65 L70,70 L65,75 L60,80 L55,85 L50,90 L45,85 L40,80 L35,75 L30,70 L25,65 L20,60 L25,55 L30,50 L35,45 L40,40 Z";

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-900 to-slate-800 p-4 md:p-8">
      <div className="max-w-7xl mx-auto pt-[50px]">
        <header className="mb-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-2">Nepal Flight Tracker</h1>
          <p className="text-blue-200">Real-time flight tracking over Nepal</p>
        </header>

        <div className="bg-slate-700 rounded-xl shadow-2xl p-6 mb-8">
          <div className="flex flex-col md:flex-row justify-between items-center mb-6 gap-4">
            <h2 className="text-2xl font-semibold text-white">Active Flight Tracking</h2>
            
            <div className="flex flex-col md:flex-row gap-3 w-full md:w-auto">
              <div className="relative w-full md:w-64">
                <input
                  type="text"
                  placeholder="Search flights, routes, airlines..."
                  className="w-full p-3 bg-slate-600 border border-slate-500 text-white rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 placeholder-slate-400"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
                <svg
                  className="absolute right-3 top-3 h-5 w-5 text-slate-400"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                  ></path>
                </svg>
              </div>
              
              <select 
                className="p-3 bg-slate-600 border border-slate-500 text-white rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                value={filterStatus}
                onChange={(e) => setFilterStatus(e.target.value)}
              >
                <option value="all">All Flights</option>
                <option value="in-flight">In Flight</option>
                <option value="scheduled">Scheduled</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Flight List */}
            <div className="lg:col-span-1">
              <div className="bg-slate-600 rounded-lg p-4 h-full">
                <div className="flex justify-between items-center mb-4">
                  <h3 className="text-lg font-medium text-white">Flight List</h3>
                  <span className="text-sm text-slate-300">{filteredFlights.length} flights</span>
                </div>
                
                <div className="space-y-3 max-h-[500px] overflow-y-auto pr-2">
                  {filteredFlights.map(flight => (
                    <div
                      key={flight.id}
                      className={`p-4 rounded-lg cursor-pointer transition-all duration-200 ${
                        selectedFlight?.id === flight.id
                          ? 'bg-blue-500/20 border-l-4 border-blue-400'
                          : 'bg-slate-500/50 hover:bg-slate-500/70 border-l-4 border-transparent'
                      }`}
                      onClick={() => setSelectedFlight(flight)}
                    >
                      <div className="flex justify-between items-start">
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="text-lg font-bold text-white">{flight.flightNumber}</span>
                            <span className="text-xs text-slate-300 bg-slate-700/50 px-2 py-1 rounded">
                              {flight.airline}
                            </span>
                          </div>
                          <div className="text-sm text-slate-300 mt-1">
                            {flight.origin} → {flight.destination}
                          </div>
                        </div>
                        <span
                          className={`px-2 py-1 rounded-full text-xs font-medium ${
                            flight.status === 'In Flight'
                              ? 'bg-green-500/20 text-green-300'
                              : 'bg-yellow-500/20 text-yellow-300'
                          }`}
                        >
                          {flight.status}
                        </span>
                      </div>
                      
                      <div className="flex items-center mt-3 gap-2">
                        <div className="flex-1 bg-slate-700 rounded-full h-2">
                          <div 
                            className="bg-blue-500 h-2 rounded-full" 
                            style={{ width: `${flight.progress}%` }}
                          ></div>
                        </div>
                        <span className="text-xs text-slate-300">{flight.progress}%</span>
                      </div>
                      
                      <div className="flex justify-between mt-3 text-sm">
                        <div>
                          <div className="text-slate-400">Altitude</div>
                          <div className="font-medium text-white">{flight.altitude}</div>
                        </div>
                        <div>
                          <div className="text-slate-400">Speed</div>
                          <div className="font-medium text-white">{flight.speed}</div>
                        </div>
                        <div>
                          <div className="text-slate-400">Aircraft</div>
                          <div className="font-medium text-white text-xs">{flight.aircraft}</div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Map View */}
            <div className="lg:col-span-2">
              <div className="bg-slate-900 rounded-lg overflow-hidden h-[500px] relative border border-slate-600">
                {/* Nepal Map */}
                <div className="absolute inset-0">
                  <svg viewBox="0 0 100 100" className="w-full h-full">
                    {/* Nepal outline */}
                    <path d={nepalOutline} fill="#2D3748" stroke="#4A5568" strokeWidth="0.5" />
                    
                    {/* Grid lines */}
                    {Array.from({ length: 10 }).map((_, i) => (
                      <line
                        key={`h-${i}`}
                        x1="0"
                        y1={i * 10}
                        x2="100"
                        y2={i * 10}
                        stroke="#4A5568"
                        strokeWidth="0.2"
                        strokeDasharray="2,2"
                      />
                    ))}
                    {Array.from({ length: 10 }).map((_, i) => (
                      <line
                        key={`v-${i}`}
                        x1={i * 10}
                        y1="0"
                        x2={i * 10}
                        y2="100"
                        stroke="#4A5568"
                        strokeWidth="0.2"
                        strokeDasharray="2,2"
                      />
                    ))}
                    
                    {/* Flight paths */}
                    {flights.map(flight => (
                      <polyline
                        key={flight.id}
                        points={flight.route.map(point => `${point[0]},${point[1]}`).join(' ')}
                        stroke={flight.status === 'In Flight' ? '#3B82F6' : '#9CA3AF'}
                        strokeWidth="1"
                        fill="none"
                        strokeDasharray={flight.status === 'Scheduled' ? "3,3" : "none"}
                      />
                    ))}
                    
                    {/* Airport markers */}
                    {Object.entries(airports).map(([code, airport]) => (
                      <g key={code}>
                        <circle cx={airport.position.x} cy={airport.position.y} r="2" fill="#E53E3E" />
                        <text x={airport.position.x + 3} y={airport.position.y} fill="#F7FAFC" fontSize="2">
                          {code}
                        </text>
                      </g>
                    ))}
                    
                    {/* Flight markers */}
                    {flights.map(flight => (
                      <g
                        key={flight.id}
                        onClick={() => setSelectedFlight(flight)}
                        className="cursor-pointer"
                        style={{
                          transform: `translate(${flight.position.x}px, ${flight.position.y}px)`,
                          transition: 'transform 1s ease-out'
                        }}
                      >
                        <svg
                          x={-4}
                          y={-4}
                          width="8"
                          height="8"
                          viewBox="0 0 20 20"
                          fill="none"
                          className={`${selectedFlight?.id === flight.id ? 'scale-125' : ''} transition-transform duration-300`}
                        >
                          <path
                            d="M10.894 2.553a1 1 0 00-1.788 0l-7 14a1 1 0 001.169 1.409l5-1.429A1 1 0 009 15.571V11.43a1 1 0 01.725-.962l5-1.429a1 1 0 001.169-1.409l-7-14z"
                            fill={flight.status === 'In Flight' ? '#10B981' : '#F59E0B'}
                          />
                        </svg>
                        {selectedFlight?.id === flight.id && (
                          <text x={5} y={-6} fill="#F7FAFC" fontSize="2">
                            {flight.flightNumber}
                          </text>
                        )}
                      </g>
                    ))}
                  </svg>
                </div>

                {/* Map controls */}
                <div className="absolute top-4 right-4 flex flex-col space-y-2 bg-slate-800/80 p-2 rounded-lg z-10">
                  <button className="p-2 rounded-lg bg-slate-700 text-slate-300 hover:bg-blue-500/50">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                    </svg>
                  </button>
                  <button className="p-2 rounded-lg bg-slate-700 text-slate-300 hover:bg-blue-500/50">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M20 12H4" />
                    </svg>
                  </button>
                </div>

                {/* Map legend */}
                <div className="absolute bottom-4 left-4 bg-slate-800/90 p-3 rounded-lg text-white z-10">
                  <div className="text-sm font-medium mb-2">Legend</div>
                  <div className="flex items-center mb-1">
                    <svg className="w-4 h-4 text-green-400 mr-2" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M10.894 2.553a1 1 0 00-1.788 0l-7 14a1 1 0 001.169 1.409l5-1.429A1 1 0 009 15.571V11.43a1 1 0 01.725-.962l5-1.429a1 1 0 001.169-1.409l-7-14z" />
                    </svg>
                    <span className="text-xs">In Flight</span>
                  </div>
                  <div className="flex items-center">
                    <svg className="w-4 h-4 text-yellow-400 mr-2" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M10.894 2.553a1 1 0 00-1.788 0l-7 14a1 1 0 001.169 1.409l5-1.429A1 1 0 009 15.571V11.43a1 1 0 01.725-.962l5-1.429a1 1 0 001.169-1.409l-7-14z" />
                    </svg>
                    <span className="text-xs">Scheduled</span>
                  </div>
                </div>
                
                {/* Coordinates display */}
                <div className="absolute bottom-4 right-4 bg-slate-800/90 text-white text-xs p-2 rounded z-10">
                  {selectedFlight ? 
                    `X: ${selectedFlight.position.x.toFixed(1)}, Y: ${selectedFlight.position.y.toFixed(1)}` : 
                    'Click on a flight for details'}
                </div>
              </div>

              {/* Selected Flight Details */}
              {selectedFlight && (
                <div className="bg-slate-600 rounded-lg p-4 mt-4 shadow-md">
                  <div className="flex justify-between items-start mb-4">
                    <h3 className="text-xl font-medium text-white">Flight {selectedFlight.flightNumber} Details</h3>
                    <span
                      className={`px-3 py-1 rounded-full text-sm font-medium ${
                        selectedFlight.status === 'In Flight'
                          ? 'bg-green-500/20 text-green-300'
                          : 'bg-yellow-500/20 text-yellow-300'
                      }`}
                    >
                      {selectedFlight.status}
                    </span>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-4">
                      <div>
                        <div className="text-slate-400 text-sm">Route</div>
                        <div className="font-medium text-white text-lg">
                          {selectedFlight.origin} → {selectedFlight.destination}
                        </div>
                        <div className="text-slate-300 text-sm">
                          {airports[selectedFlight.origin]?.name} to {airports[selectedFlight.destination]?.name}
                        </div>
                      </div>
                      
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <div className="text-slate-400 text-sm">Departure</div>
                          <div className="font-medium text-white">{formatTime(selectedFlight.departureTime)}</div>
                        </div>
                        <div>
                          <div className="text-slate-400 text-sm">Arrival</div>
                          <div className="font-medium text-white">{formatTime(selectedFlight.arrivalTime)}</div>
                        </div>
                      </div>
                      
                      <div>
                        <div className="text-slate-400 text-sm">Aircraft</div>
                        <div className="font-medium text-white">{selectedFlight.aircraft}</div>
                      </div>
                    </div>
                    
                    <div className="space-y-4">
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <div className="text-slate-400 text-sm">Altitude</div>
                          <div className="font-medium text-white">{selectedFlight.altitude}</div>
                        </div>
                        <div>
                          <div className="text-slate-400 text-sm">Speed</div>
                          <div className="font-medium text-white">{selectedFlight.speed}</div>
                        </div>
                      </div>
                      
                      <div>
                        <div className="text-slate-400 text-sm">Progress</div>
                        <div className="flex items-center gap-2 mt-1">
                          <div className="flex-1 bg-slate-700 rounded-full h-2">
                            <div 
                              className="bg-blue-500 h-2 rounded-full" 
                              style={{ width: `${selectedFlight.progress}%` }}
                            ></div>
                          </div>
                          <span className="text-sm text-slate-300">{selectedFlight.progress}%</span>
                        </div>
                      </div>
                      
                      <div>
                        <div className="text-slate-400 text-sm">Duration</div>
                        <div className="font-medium text-white">{selectedFlight.duration}</div>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        <footer className="text-center text-slate-400 text-sm mt-8">
          <p>© 2025 FleetFly</p>
        </footer>
      </div>
    </div>
  );
};

export default FlightTrackingSystem;