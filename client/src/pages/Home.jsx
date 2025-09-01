import React from "react";
import { Link } from "react-router-dom";
import Kathmandu from "../photos/Kathmandu.jpg";
import Pokhara from "../photos/Pokhara.jpg";
import Butwal from "../photos/Butwal.jpeg";
import Hero from "../pages/Hero";
import Signin from "../pages/Signin";


const Home = () => {
  return (
    <div>
      <Hero />

      {/* Features Section */}
      <section className="gradient-bg py-20 px-4">
        <div className="container mx-auto max-w-6xl ">
          <div className="text-center mb-16 ">
            <h2 className="text-4xl md:text-5xl font-bold text-[#2baae4] mt-2 mb-4">
              Why Choose FleetFly?
            </h2>
            <p className="text-[#91AFD9max-w-2xl mx-auto">
              Experience the difference with our premium flight booking service
              designed for modern <br /> travelers who value convenience and
              reliability.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            <div className="bg-[#88CAD2] p-8 rounded-xl shadow-[#2f494c] shadow-xl card-hover relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 rounded-full -mr-16 -mt-16 bg-blue-100 opacity-50"></div>
              <div className="icon-wrapper w-20 h-20 bg-blue-100 rounded-2xl flex items-center justify-center mb-6 text-blue-600">
                <div className="fas fa-globe-americas text-3xl">
                  <div className="text-primary-600 text-4xl ">✈️</div>
                </div>
              </div>
              <h3 className="text-2xl font-semibold text-gray-800 mb-3">
                Wide Selection
              </h3>
              <p className="text-gray-600 mb-4">
                Choose from hundreds of flights to destinations across Nepal and
                beyond with our extensive network of airline partners.
              </p>
              <ul className="text-gray-600 space-y-2">
                <li className="flex items-center">
                  <i className="fas fa-check-circle text-green-500 mr-2"></i>
                  <span>⚪ Domestic & international flights</span>
                </li>
                <li className="flex items-center">
                  <i className="fas fa-check-circle text-green-500 mr-2"></i>
                  <span>⚪ Multiple airline options</span>
                </li>
                <li className="flex items-center">
                  <i className="fas fa-check-circle text-green-500 mr-2"></i>
                  <span>⚪ Flexible date options</span>
                </li>
              </ul>
            </div>

            <div className="bg-[#91AFD9] p-8 rounded-xl shadow-[#2f494c] shadow-xl card-hover relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 rounded-full -mr-16 -mt-16 bg-green-100 opacity-50"></div>
              <div className="icon-wrapper w-20 h-20 bg-green-100 rounded-2xl flex items-center justify-center mb-6 text-green-600">
                <div className="fas fa-tag text-3xl">
                  <div className="text-primary-600 text-4xl ">💰</div>
                </div>
              </div>
              <h3 className="text-2xl font-semibold text-gray-800 mb-3">
                Best Prices
              </h3>
              <p className="text-gray-600 mb-4">
                We guarantee the best prices for your flights with no hidden
                fees. Our price match promise ensures you always get the best
                deal.
              </p>
              <ul className="text-gray-600 space-y-2">
                <li className="flex items-center">
                  <i className="fas fa-check-circle text-green-500 mr-2"></i>
                  <span>🔵 Price match guarantee</span>
                </li>
                <li className="flex items-center">
                  <i className="fas fa-check-circle text-green-500 mr-2"></i>
                  <span>🔵 No hidden fees</span>
                </li>
                <li className="flex items-center">
                  <i className="fas fa-check-circle text-green-500 mr-2"></i>
                  <span>🔵 Exclusive deals & discounts</span>
                </li>
              </ul>
            </div>

            <div className="bg-[#84CDEE] p-8 rounded-xl shadow-[#2f494c] shadow-xl card-hover relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 rounded-full -mr-16 -mt-16 bg-purple-100 opacity-50"></div>
              <div className="icon-wrapper w-20 h-20 bg-purple-100 rounded-2xl flex items-center justify-center mb-6 text-purple-600">
                <div className="fas fa-lock text-3xl">
                  <div className="text-primary-600 text-4xl">📅</div>
                </div>
              </div>
              <h3 className="text-2xl font-semibold text-gray-800 mb-3">
                Secure Booking
              </h3>
              <p className="text-gray-600 mb-4">
                Your personal and payment information is protected with advanced
                security measures and encryption technologies.
              </p>
              <ul className="text-gray-600 space-y-2">
                <li className="flex items-center">
                  <i className="fas fa-check-circle text-green-500 mr-2"></i>
                  <span>⚫ SSL encrypted transactions</span>
                </li>
                <li className="flex items-center">
                  <i className="fas fa-check-circle text-green-500 mr-2"></i>
                  <span>⚫ Privacy protection</span>
                </li>
                <li className="flex items-center">
                  <i className="fas fa-check-circle text-green-500 mr-2"></i>
                  <span>⚫ Instant booking confirmation</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Popular Destinations */}
      <section className=" bg-gray-200 py-20 px-4">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mt-2 mb-4">
              Popular Destinations
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Discover the beauty of Nepal with our affordable flights to these
              amazing destinations. Experience the magic of the Himalayas.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="destination-card relative overflow-hidden rounded-2xl shadow-lg group ">
              <div className="relative h-80 overflow-hidden">
                <img
                  src={Kathmandu}
                  alt="Kathmandu"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 "
                />
                <div className="image-overlay absolute inset-0 flex flex-col justify-end p-6">
                  <div className="destination-info">
                    <h3 className="text-2xl font-bold text-white mb-1">
                      Kathmandu
                    </h3>
                    <p className="text-gray-200 mb-4">
                      The cultural heart of Nepal
                    </p>
                    <div className="flex items-center text-gray-200 mb-2">
                      <i className="fas fa-plane-departure mr-2"></i>
                      <span>Daily flights available</span>
                    </div>
                    <div className="flex items-center text-gray-200">
                      <i className="fas fa-clock mr-2"></i>
                      <span>Flight time: 45 mins from Pokhara</span>
                    </div>
                  </div>
                  <Link
                    to="/booking"
                    className="book-button bg-blue-500 hover:bg-blue-600 text-white font-semibold py-2 px-6 rounded-lg mt-4 self-start transition-colors"
                  >
                    Book Now
                  </Link>
                </div>
              </div>
              <div className="price-tag">From $99</div>
            </div>

            <div className="destination-card relative overflow-hidden rounded-2xl shadow-lg group">
              <div className="relative h-80 overflow-hidden">
                <img
                  src={Pokhara}
                  alt="Pokhara"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="image-overlay absolute inset-0 flex flex-col justify-end p-6">
                  <div className="destination-info">
                    <h3 className="text-2xl font-bold text-white mb-1">Pokhara</h3>
                    <p className="text-gray-200 mb-4">Gateway to the Himalayas</p>
                    <div className="flex items-center text-gray-200 mb-2">
                      <i className="fas fa-plane-departure mr-2"></i>
                      <span>Multiple flights daily</span>
                    </div>
                    <div className="flex items-center text-gray-200">
                      <i className="fas fa-clock mr-2"></i>
                      <span>Flight time: 25 mins from Butwal</span>
                    </div>
                  </div>
                  <Link
                    to="/booking"
                    className="book-button bg-blue-500 hover:bg-blue-600 text-white font-semibold py-2 px-6 rounded-lg mt-4 self-start transition-colors"
                  >
                    Book Now
                  </Link>
                </div>
              </div>
              <div className="price-tag">From $89</div>
            </div>

            <div className="destination-card relative overflow-hidden rounded-2xl shadow-lg group">
              <div className="relative h-80 overflow-hidden">
                <img
                  src={Butwal}
                  alt="Butwal"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="image-overlay absolute inset-0 flex flex-col justify-end p-6">
                  <div className="destination-info">
                    <h3 className="text-2xl font-bold text-white mb-1">Butwal</h3>
                    <p className="text-gray-200 mb-4">
                      The emerging commercial hub
                    </p>
                    <div className="flex items-center text-gray-200 mb-2">
                      <i className="fas fa-plane-departure mr-2"></i>
                      <span>Regular flights available</span>
                    </div>
                    <div className="flex items-center text-gray-200">
                      <i className="fas fa-clock mr-2"></i>
                      <span>Flight time: 35 mins from Kathmandu</span>
                    </div>
                  </div>
                  <Link
                    to="/booking"
                    className="book-button bg-blue-500 hover:bg-blue-600 text-white font-semibold py-2 px-6 rounded-lg mt-4 self-start transition-colors"
                  >
                    Book Now
                  </Link>
                </div>
              </div>
              <div className="price-tag">From $79</div>
            </div>
          </div>
        </div>
      </section>

      <Signin />
      
    </div>
  );
};

export default Home;
