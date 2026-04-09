import React from 'react';
import trainerImg from "../assets/training-image.jpg";

const Training = () => {
  return (
    <section className="py-12 bg-black px-4">
      {/* Header Section */}
      <div className="max-w-7xl mx-auto mb-8">
        <h2 className="text-3xl font-bold text-white-900 font-oswald">Train Like a Champion</h2>
        <p className="text-white-600 mt-1">Unleash Your Power with Expert Boxing Training</p>
      </div>

      {/* Main Black Card */}
      <div className="max-w-7xl mx-auto bg-black rounded-[40px] p-8 lg:p-12 overflow-hidden">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          
          {/* Left Side: Trainer Image */}
          <div className="lg:col-span-4">
            <div className="rounded-3xl overflow-hidden aspect-[4/5]">
              <img 
                src={trainerImg} 
                alt="Trainer" 
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          {/* Right Side: Content */}
          <div className="lg:col-span-8 grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-10">
            
            {/* Training Focus Areas */}
            <div className="space-y-8">
              <h3 className="text-xl font-semibold text-white mb-6">Training Focus Areas:</h3>
              
              <div>
                <h4 className="text-white font-medium text-lg">Strength & Conditioning</h4>
                <p className="text-gray-400 text-sm mt-2 leading-relaxed">
                  Develop knockout power with a mix of strength training and explosive movements.
                </p>
              </div>

              <div>
                <h4 className="text-white font-medium text-lg">Speed & Agility</h4>
                <p className="text-gray-400 text-sm mt-2 leading-relaxed">
                  Sharpen your reflexes and footwork with dynamic drills that improve speed and coordination.
                </p>
              </div>

              <div>
                <h4 className="text-white font-medium text-lg">Endurance Training</h4>
                <p className="text-gray-400 text-sm mt-2 leading-relaxed">
                  Boost your stamina with high-intensity circuits that keep you fighting strong till the final round.
                </p>
              </div>
            </div>

            {/* Why Train With Us & Button */}
            <div className="space-y-8 flex flex-col justify-between">
              <div className="space-y-8">
                <h3 className="text-xl font-semibold text-white mb-6">Why Train With Us:</h3>
                
                <div>
                  <h4 className="text-white font-medium text-lg">Expert Coaches</h4>
                  <p className="text-gray-400 text-sm mt-2 leading-relaxed">
                    Our experienced boxing trainers have worked with amateur and professional athletes, ensuring you get the best training tailored to your goals.
                  </p>
                </div>

                <div>
                  <h4 className="text-white font-medium text-lg">Flexible Programs</h4>
                  <p className="text-gray-400 text-sm mt-2 leading-relaxed">
                    Whether you're a beginner or seasoned boxer, we offer flexible programs that fit your schedule and needs.
                  </p>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex items-center gap-4 pt-6">
                <button className="bg-[#64bc3c] hover:bg-[#55a332] text-white font-bold py-4 px-10 rounded-xl transition-all">
                  Punch Now
                </button>
                
                <button className="w-14 h-14 rounded-full border border-gray-700 flex items-center justify-center group hover:border-[#64bc3c] transition-all">
                  <div className="w-0 h-0 border-t-[8px] border-t-transparent border-l-[12px] border-l-[#64bc3c] border-b-[8px] border-b-transparent ml-1"></div>
                </button>
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
};

export default Training;