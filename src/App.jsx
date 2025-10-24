import React, { useState } from "react";
import './App.css'


const App = () => {
 
  const [activeTab, setActiveTab] = useState("about");

  const [photos, setPhotos] = useState([]);

  const handleAddPhoto = (e) => {

    const files = Array.from(e.target.files);
    const urls = files.map((file) => URL.createObjectURL(file));
    setPhotos((prev) => [...prev, ...urls]);
  };

  return (
    <div className="min-h-screen bg-[#0c0c0d] flex items-center justify-center p-6">
    
      <div className="bg-[#1a1b1d] p-6 rounded-2xl shadow-xl border border-gray-700 w-full max-w-5xl flex flex-col gap-6">

    
        <div className="flex gap-3 flex-wrap">

          <button
            onClick={() => setActiveTab("about")} className={`px-4 py-2 rounded-lg text-sm font-medium ${
              activeTab === "about"
                ? "bg-gray-200 text-gray-900"
                : "bg-[#0c0c0d] text-gray-300 border border-gray-700"
            }`}
          >
            About Me
          </button>

        
          <button
            onClick={() => setActiveTab("experience")}className={`px-4 py-2 rounded-lg text-sm font-medium ${
              activeTab === "experience"
                ? "bg-gray-200 text-gray-900" : "bg-[#0c0c0d] text-gray-300 border border-gray-700" }`}
          >
            Experience
          </button>

     
          <button
            onClick={() => setActiveTab("recommendation")}
            className={`px-4 py-2 rounded-lg text-sm font-medium ${
              activeTab === "recommendation"
                ? "bg-gray-200 text-gray-900"
                : "bg-[#0c0c0c] text-gray-300 border border-gray-700"
            }`}
          >
            Recommendation
          </button>
        </div>

   
        <div className="bg-[#131415] border border-gray-700 rounded-xl p-5 text-gray-300 text-sm leading-relaxed shadow-inner">
          {activeTab === "about" && (
            <p>
              Hello! I'm Anjali Jha, a frontend developer who loves designing
              clean, responsive, and creative web applications using React and
              Tailwind CSS. My focus is on building smooth user experiences.
            </p>
          )}

          {activeTab === "experience" && (
            <p>
              I've worked on multiple React projects including dashboards,
              authentication systems, and gallery apps. My goal is to write
              simple, organized, and user-friendly code.
            </p>
          )}

          {activeTab === "recommendation" && (
            <p>
              “Anjali is a talented developer with a great eye for design and
              detail. She writes clean code and creates modern, responsive UIs.”
            </p>
          )}
        </div>

       
        <div className="bg-[#131415] border border-gray-700 rounded-xl p-5 shadow-inner">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-gray-200 font-semibold text-lg">Gallery</h2>

       
            <label className="bg-gray-200 text-gray-900 px-4 py-2 rounded-lg text-sm font-semibold cursor-pointer hover:bg-gray-300 transition-all">
              + Add Photo
              <input
                type="file"
                accept="image/*"
                multiple
                onChange={handleAddPhoto}
                className="hidden"
              />
            </label>
          </div>

       
          <div className="grid grid-cols-3 sm:grid-cols-3 gap-4">
            {photos.length > 0 ? (
              photos.map((src, i) => (
                <div
                  key={i}
                  className="aspect-square rounded-xl overflow-hidden border border-gray-700 bg-[#1a1b1d]"
                >
                  <img
                    src={src}
                    alt={`uploaded-${i}`}
                    className="w-full h-full object-cover"
                  />
                </div>
              ))
            ) : (
              <>
             
                <div className=" aspect-square rounded-xl bg-[#1a1b1d] border border-gray-700"></div>
                <div className="aspect-square rounded-xl bg-[#1a1b1d] border border-gray-700"></div>
                <div className="aspect-square rounded-xl bg-[#1a1b1d] border border-gray-700"></div>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default App;
