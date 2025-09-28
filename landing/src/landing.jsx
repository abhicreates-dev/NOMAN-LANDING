
import React from "react";
import './App.css';

function Landing() {
	return (
        <div className="bg-white m-0 p-0 h-auto">
            <div className="bg-[#f8f8f8] h-full w-auto p-5 mr-7 ml-7 rounded-b-4xl " >
            <nav className="font-[Helvetica] tracking-tighter bg-white rounded-lg  px-6 py-3 flex items-center justify-between ">
            {/* Left Section */}
            <div className="flex items-center space-x-8">
            <img src="nomancomp.png" className="h-10 w-10" />
            
           
            <a href="#" className="text-gray-800 hover:text-gray-900">Home</a>
            <div className="relative group">
            <button className="flex items-center text-gray-800 hover:text-gray-900 focus:outline-none">
            Resources
            <svg
            className="ml-1 h-4 w-4"
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
            </button>
            </div>
            <a href="#" className="text-gray-800 hover:text-gray-900">Contact Us</a>
            </div>


            {/* Right Section */}
            <div className="flex items-center space-x-4">
            <a href="#" className="text-sm text-gray-500 hover:text-gray-700 font-medium">
            LOG IN
            </a>
           <button className="bg-gradient-to-r from-[#fe6311] to-[#ff8a3d] hover:from-[#e6590f] hover:to-[#ff751f] text-white text-sm font-semibold px-4 py-2 rounded-md shadow">
            SIGN IN
            </button>
            </div>
            </nav>

            <div className="h-full w-full flex items-center justify-around">
                <div className="flex flex-col space-y-5">
                <div className=" bg-white h-7 w-40 rounded-full flex items-center drop-shadow-lg">

                    <div className="h-5 w-5 m-2 rounded-full border-1 border-[#fe6311] flex items-center justify-center">
                    <div className="h-3 w-3 rounded-full bg-[#fe6311]"></div>
                    </div>
                    <div className="text-sm  font-normal">10+ Ai Agents</div>

                </div>
                <div>
                <h1 className=" font-[arial] text-6xl text-[#fe6311] font-bold tracking-[-0.06em] leading-15">No Man <span className="comp">Company</span>  <br /><span className="text-black">Let AI do the Work</span></h1>
                <p className="text-gray-500 tracking-tighter">Other AI can build apps, We build the full Company</p>
                </div>
                <button className="bg-gradient-to-r from-[#fe6311] to-[#ff8a3d] hover:from-[#e6590f] hover:to-[#ff751f] text-white text-sm font-normal px-8 py-3 rounded-md shadow w-[15rem]">
                    Let's Start the game
                </button>               
                </div>
                <img src="nomana.png" className="h-140 w-140" />

            </div>

                    <div className="flex border-r border-gray-400 divide-x divide-gray-400 h-12">
                    <div className="flex-1 flex items-center justify-center">
                        <img src="default (1).svg" alt="Image 1" className="h-full"/>
                    </div>
                    <div className="flex-1 flex items-center justify-center">
                        <img src="default.svg" alt="Image 2" className="h-full"/>
                    </div>
                    <div className="flex-1 flex items-center justify-center">
                        <img src="ens.png" alt="Image 3" className="h-full"/>
                    </div>
                    </div>
            
            

            </div>


            <div className="mt-20">

          <div className="flex flex-col w-screen justify-center items-center">
            <h1 className=" font-[arial] text-5xl text-[#fe6311] font-bold tracking-[-0.06em] leading-15 "><span className="text-gray-600">Meet Your AI Team</span></h1>
              
            
            <div className="grid align-middle  grid-cols-5 p-4 gap-25 ">
            <div className=" bg-gradient-to-b from-[#fe6311] to-white h-[250px] w-[200px] flex items-center justify-center ">
             <div className="bgimg w-full"><img src="public/ceo.png" alt="CEO" className="object-cover w-full h-full" /></div>
            </div>
            <div className=" bg-gradient-to-b from-[#fe6311] to-white h-[250px] w-[200px] flex items-center justify-center">
                <p className="text-sm font-semibold">Block 2</p>
            </div>
            <div className=" bg-gradient-to-b from-[#fe6311] to-white h-[250px] w-[200px] flex items-center justify-center">
                <p className="text-sm font-semibold">Block 3</p>
            </div>
            <div className=" bg-gradient-to-b from-[#fe6311] to-white h-[250px] w-[200px] flex items-center justify-center">
                <p className="text-sm font-semibold">Block 4</p>
            </div>

            <div className=" bg-gradient-to-b from-[#fe6311] to-white h-[250px] w-[200px] flex items-center justify-center">
                <p className="text-sm font-semibold">Block 4</p>
            </div>
            </div>
            </div>
            </div>
        </div>
	);
}

export default Landing;

