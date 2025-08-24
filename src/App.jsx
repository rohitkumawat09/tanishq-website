import tanishq from "./img/tanishq.svg";
import { useState, useEffect } from "react";
import { IoDiamondOutline } from "react-icons/io5";
import { IoStorefrontOutline } from "react-icons/io5";
import { FaRegHeart } from "react-icons/fa";
import { FaRegUser } from "react-icons/fa";
import { IoBagHandleOutline } from "react-icons/io5";
import { FaSearch } from "react-icons/fa";
import { FaCamera } from "react-icons/fa";
import { FaMicrophone } from "react-icons/fa";
import { GiJewelCrown } from "react-icons/gi";
import { AiFillGold } from "react-icons/ai";
import { GiDropEarrings } from "react-icons/gi";
import { GiDiamondRing } from "react-icons/gi";
import { GiEarrings } from "react-icons/gi";
import { BsCollection } from "react-icons/bs";
import { GiDoorRingHandle } from "react-icons/gi";
import { FaGift } from "react-icons/fa";
import { CiSquareMore } from "react-icons/ci";
import { CiCircleChevLeft } from "react-icons/ci";

import {
  FaWhatsapp,
  FaEnvelope,
  FaComments,
  FaInstagram,
  FaFacebookF,
  FaYoutube,
  FaCcVisa,
  FaCcMastercard,
  FaCcPaypal,
  FaCcDinersClub,
  FaCcDiscover,
} from "react-icons/fa";

import { CiCircleChevRight } from "react-icons/ci";
import two from "./img/two.jpg";
import good from "./img/next.jpg";

import next from "./img/chains.jpg";
import earrings from "./img/earrings.webp";
import pendants from "./img/pendants.webp";
import mangalsutra from "./img/mangalsutra.jpg";
import rings from "./img/rings.jpg";

import bracelets from "./img/bracelets.jpg";
import alljewcat from "./img/alljewcat.jpg";
import bangles from "./img/bangles.jpg";
import chaine from "./img/chaine2.jpg";

import ImageOne from "./img2/1.webp";
import ImageTwo from "./img2/2.webp";
import ImageThree from "./img2/3.webp";
import ImageFour from "./img2/4.webp";

import pandent from "./img2/pendants.webp";
import mangalsutra1 from "./img2/mangalsutra.webp";
import taquality from "./img2/tquality.svg";
import heart from "./img2/tanishq.svg";
import tquality2 from "./img2/heart.svg";



import exchange from "./img3/exchange.svg";
import lifetime from "./img3/lifetime.svg";
import india from "./img3/india.svg";
import trust from "./img3/trust.svg";
import video from "./img3/ge-dt.mp4"


import women from "./img3/a.jpg"
import men from "./img3/b.webp"
import kides from "./img3/c.webp"

import home from "./img3/home.svg"

import gift from "./img3/gifticon.svg"

const imge = [
  "https://www.tanishq.co.in/dw/image/v2/BKCK_PRD/on/demandware.static/-/Library-Sites-TanishqSharedLibrary/default/dw5a5ad31d/rivaahpage/rivaah-south-geo-d1.jpg",
  "https://www.tanishq.co.in/dw/image/v2/BKCK_PRD/on/demandware.static/-/Library-Sites-TanishqSharedLibrary/default/dw3271b2b1/homepage/HeroBanner/gd-desktop-woo.jpg",
  "https://www.tanishq.co.in/dw/image/v2/BKCK_PRD/on/demandware.static/-/Library-Sites-TanishqSharedLibrary/default/dwb9bcbcfb/homepage/HeroBanner/prettypink-desktop.jpg",
];

function App() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev === imge.length - 1 ? 0 : prev + 1));
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  const handlePrev = () => {
    setCurrent((prev) => (prev === 0 ? imge.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setCurrent((prev) => (prev === imge.length - 1 ? 0 : prev + 1));
  };

  return (
    <>
      <div className="main flex  w-full h-[70px] justify-between items-center pr-20 pt-5 pl-20 shadow-[0_4px_4px_0_rgba(0,0,0,0.1)] bg-white ">
        <div className="logo w-[70px] h-[70px]">
          <img src={tanishq} alt="Tanishq Logo" />
        </div>

        <div className="relative w-[500px]">
          <FaSearch className="absolute top-4 left-4 text-gray-500" />
          <input
            type="text"
            className="w-full h-[50px] pl-10 pr-20 rounded-3xl border-2 border-slate-400"
            placeholder="Search for products, brands and more"
          />
          <FaCamera className="absolute top-4 right-12 text-gray-500 cursor-pointer" />
          <FaMicrophone className="absolute top-4 right-4 text-gray-500 cursor-pointer" />
        </div>

        <div className="icons flex items-center justify-around gap-6">
          <div className="w-[50px] h-[50px] flex items-center justify-center  text-red-800 text-2xl">
            <IoDiamondOutline />
          </div>
          <div className="w-[50px] h-[50px] flex items-center justify-center  text-red-800 text-2xl">
            <IoStorefrontOutline />
          </div>
          <div className="w-[50px] h-[50px] flex items-center justify-center  text-red-800 text-2xl">
            <FaRegHeart />
          </div>
          <div className="w-[50px] h-[50px] flex items-center justify-center text-red-800 text-2xl">
            <FaRegUser />
          </div>
          <div className="w-[50px] h-[50px] flex items-center justify-center  text-red-800 text-2xl">
            <IoBagHandleOutline />
          </div>
        </div>
      </div>
      <div className="flex flex-wrap justify-between gap-6 px-6 py-4 w-full pt-4 pr-20 pl-20  bg-white  text-sm font-medium">
        <div className="flex items-center gap-2 cursor-pointer hover:text-red-800">
          <GiJewelCrown /> Jewellery
        </div>
        <div className="flex items-center gap-2 cursor-pointer hover:text-red-800">
          <AiFillGold /> Gold
        </div>
        <div className="flex items-center gap-2 cursor-pointer hover:text-red-800">
          <IoDiamondOutline /> Diamond
        </div>
        <div className="flex items-center gap-2 cursor-pointer hover:text-red-800">
          <GiDropEarrings /> Earring
        </div>
        <div className="flex items-center gap-2 cursor-pointer hover:text-red-800">
          <GiDiamondRing /> Diamond Ring
        </div>
        <div className="flex items-center gap-2 cursor-pointer hover:text-red-800">
          <GiEarrings /> Dailywear
        </div>
        <div className="flex items-center gap-2 cursor-pointer hover:text-red-800">
          <BsCollection /> Collection
        </div>
        <div className="flex items-center gap-2 cursor-pointer hover:text-red-800">
          <GiDoorRingHandle /> Wedding
        </div>
        <div className="flex items-center gap-2 cursor-pointer hover:text-red-800">
          <FaGift /> Gifting
        </div>
        <div className="flex items-center gap-2 cursor-pointer hover:text-red-800">
          <CiSquareMore /> More
        </div>
      </div>
      <div className="flex justify-center items-center w-full h-[500px] pt-2 bg-white">
        <div className="relative w-full h-full">
          <img
            src={imge[current]}
            alt="Slideshow"
            className="w-full h-full object-cover transition-all duration-1000 ease-in-out"
          />
        </div>

        <div
          onClick={handlePrev}
          className="absolute top-30px left-30 transform -translate-y-1/2  bg-white rounded-full text-black text-3xl cursor-pointer z-10"
        >
          <CiCircleChevLeft />
        </div>

        <div
          onClick={handleNext}
          className="absolute top-30px right-30 bg-white transform -translate-y-1/2 rounded-full text-black text-3xl cursor-pointer z-10"
        >
          <CiCircleChevRight />
        </div>
      </div>

      <div className="text-center pt-20  font-bold   items-center w-full ">
        <h1 className="text-4xl font-bold text-black-800">
          Tanishq Collections
        </h1>
        <p className="text-2xl text-gray-500 pt-5">
          Explore our newly launched collection
        </p>
      </div>

      <div className="tanishq-section flex flex-col md:flex-row justify-center items-center gap-3 w-full h-auto pt-10 px-4">
        <div className="image-container md:w-[550px] pt-3 w-full h-[640px]">
          <img
            src={two}
            alt="Main Tanishq promotional image"
            className="w-full h-full object-cover rounded-lg"
          />
        </div>

        <div className="collection-images flex flex-col gap-4 w-full md:w-[500px]">
          <div className="image-wrapper w-full h-[380px] md:h-[300px]">
            <img
              src={good}
              alt="First product image"
              className="w-full h-full object-cover rounded-lg"
            />
          </div>
          <div className="image-wrapper w-full h-[400px] md:h-[310px]">
            <img
              src={next}
              alt="Second product image"
              className="w-full h-full object-cover rounded-lg"
            />
          </div>
        </div>
      </div>

      <div className=" Match text-center pt-14  font-bold   items-center w-full ">
        <h1 className="text-4xl font-bold text-black-800">
          Find Your Perfect Match
        </h1>
        <p className="text-2xl text-gray-500 pt-2">Shop by Categories</p>
      </div>

      <div className="pendant flex flex-wrap justify-center items-center gap-4 w-full h-auto pt-10 px-4">
        <div className="mangalsutra  w-[260px] h-[400px] md:h-[360px]">
          <img
            src={mangalsutra}
            alt=""
            className="w-full h-full object-cover rounded-lg"
          />

          <h1 className="text-center mt-2 text-lg font-medium">mangalsutra</h1>
        </div>

        <div className="earrings w-[260px] h-[400px] md:h-[360px]">
          <img
            src={earrings}
            alt=""
            className="w-full h-full object-cover rounded-lg"
          />

          <h1 className="text-center mt-2  font-medium text-2xl">earrings</h1>
        </div>

        <div className="pendants w-[260px] h-[400px] md:h-[360px]">
          <img
            src={pendants}
            alt=""
            className="w-full h-full object-cover rounded-lg"
          />

          <h1 className="text-center mt-2 text-2xl font-medium">pendants</h1>
        </div>

        <div className="rings w-[260px] h-[400px] md:h-[360px]">
          <img
            src={rings}
            alt=""
            className="w-full h-full object-cover rounded-lg"
          />
          <h1 className="text-center mt-2 text-2xl font-medium">Rings</h1>
        </div>
      </div>

      <div className="bracelets flex flex-wrap justify-center items-center gap-4 w-full h-auto pt-20  px-4">
        <div className="mangalsutra  w-[260px] h-[400px] md:h-[360px]">
          <img
            src={chaine}
            alt=""
            className="w-full h-full object-cover rounded-lg"
          />

          <h1 className="text-center mt-2 text-lg font-medium">chaine</h1>
        </div>

        <div className="earrings w-[260px] h-[400px] md:h-[360px]">
          <img
            src={bangles}
            alt=""
            className="w-full h-full object-cover rounded-lg"
          />

          <h1 className="text-center mt-2  font-medium text-2xl">bangles</h1>
        </div>

        <div className="pendants w-[260px] h-[400px] md:h-[360px]">
          <img
            src={bracelets}
            alt=""
            className="w-full h-full object-cover rounded-lg"
          />

          <h1 className="text-center mt-2 text-2xl font-medium">bracelets</h1>
        </div>

        <div className="rings w-[260px] h-[400px] md:h-[360px] border border-gray-300 shadow-md rounded-lg">
          <img
            src={alljewcat}
            alt=""
            className="w-full h-full object-cover rounded-lg"
          />
          <h1 className="text-center mt-2 text-2xl font-medium">View all</h1>
        </div>
      </div>

      <div className=" Match text-center pt-30  font-bold   items-center w-full ">
        <h1 className="text-4xl font-bold text-black-800">Tanishq World</h1>
        <p className="text-2xl text-gray-500 pt-2">
          A companion for every occasion
        </p>
      </div>

      <div className="gallery-container flex flex-col items-center gap-8 w-full h-auto pt-10 px-4">
        <div className="flex flex-wrap justify-center gap-4">
          <div className="relative w-[540px] h-[400px] md:h-[360px] overflow-hidden rounded-lg">
            <img
              src={ImageFour}
              alt="Wedding"
              className="w-full h-full object-cover"
            />
            <div className="absolute bottom-0 left-0 w-full h-24 bg-gradient-to-t from-[#7e1f1f] to-transparent flex items-end justify-center rounded-b-lg">
              <h1 className="text-white text-2xl font-semibold mb-4">
                Wedding
              </h1>
            </div>
          </div>
          <div className="relative w-[550px] h-[400px] md:h-[360px] overflow-hidden rounded-lg">
            <img
              src={ImageTwo}
              alt="Diamond"
              className="w-full h-full object-cover"
            />
            <div className="absolute bottom-0 left-0 w-full h-24 bg-gradient-to-t from-[#7e1f1f] to-transparent flex items-end justify-center rounded-b-lg">
              <h1 className="text-white text-2xl font-semibold mb-4">
                Diamond
              </h1>
            </div>
          </div>
        </div>

        <div className="flex flex-wrap justify-center gap-4">
          <div className="relative w-[550px] h-[400px] md:h-[360px] overflow-hidden rounded-lg">
            <img
              src={ImageThree}
              alt="Gold"
              className="w-full h-full object-cover"
            />
            <div className="absolute bottom-0 left-0 w-full h-24 bg-gradient-to-t from-[#7e1f1f] to-transparent flex items-end justify-center rounded-b-lg">
              <h1 className="text-white text-2xl font-semibold mb-4">Gold</h1>
            </div>
          </div>
          <div className="relative w-[550px] h-[400px] md:h-[360px] overflow-hidden rounded-lg">
            <img
              src={ImageOne}
              alt="Dailywear"
              className="w-full h-full object-cover"
            />
            <div className="absolute bottom-0 left-0 w-full h-24 bg-gradient-to-t from-[#7e1f1f] to-transparent flex items-end justify-center rounded-b-lg">
              <h1 className="text-white text-2xl font-semibold mb-4">
                Dailywear
              </h1>
            </div>
          </div>
        </div>
      </div>

      


       <div className="relative mb-[20rem]">
        <div
          className="  bg-[url('./img2/background.jpg')] bg-cover bg-center h-[400px] w-full mt-20 relative"
        >
          <div className="absolute top-14 left-[7%] px-4 sm:px-8">
            <div className="flex flex-wrap items-center pt-[20px]">
              <h1 className="text-white text-3xl sm:text-5xl mr-5">
                New Arrivals
              </h1>
              <span className="flex flex-wrap bg-gray-50 px-3 py-2 rounded-4xl opacity-70 text-sm sm:text-base">
                <IoDiamondOutline /> 
                500+ New Items
              </span>
            </div>
            <p className="text-white text-lg sm:text-3xl w-full sm:w-[750px] mt-3">
              New Arrivals Dropping Daily, Monday through Friday. Explore the
              Latest Launches Now!
            </p>
          </div>
        </div>

       <div className="flex  justify-center items-center gap-6 sm:gap-10 absolute top-[63%]  w-full px-4 sm:px-8">

          <div className="relative w-full sm:w-[606px] h-[auto] sm:h-[385px] p-3 sm:p-4 rounded-[10px] bg-white">
            <img
              src={mangalsutra1}
              alt="Mangalsutra"
              className="w-full h-full object-cover rounded-lg"
            />
          </div>

          <div className="relative w-full sm:w-[606px] h-[auto] sm:h-[385px] p-3 sm:p-4 rounded-[10px] bg-white">
            <img
              src={pandent}
              alt="Pendant"
              className="w-full h-full object-cover rounded-lg"
            />
          </div>
        </div>
      </div>


      

      <div className="flex flex-wrap align-items-center justify-center w-[100%] gap-25 h-[400px] border-t-1 border-gray-300">
        <div className="w-[40%] border-r-1 border-gray-300 flex flex-col items-center justify-center text-center">
          <h1 className="text-6xl">
            Tanishq <span className="text-amber-700">Assurance</span>
          </h1>
          <p className="text-gray-400 text-2xl">
            Crafted by experts, cherished by you
          </p>
        </div>

        <div className="flex flex-wrap align-items-center justify-between w-[30%] mt-[8rem]">
          <div className="w-[100px]">
            <img src={tquality2} alt="" className="mix-blend-color-burn" />
            <h2 className="w-[200xp]">Quality Craftmanship</h2>
          </div>

          <div className="w-[100px]">
            <img src={heart} alt="" className="mix-blend-color-burn" />
            <h2 className="w-[200xp]">Ethically Sourced</h2>
          </div>

          <div className="w-[100px]">
            <img
              src={taquality}
              alt=""
              className="mix-blend-color-burn"
            />
            <h2 className="w-[200xp]">100% Transparency</h2>
          </div>
        </div>
      </div>






 <div className="text-center mt-5">
        <div>
          <h1 className="text-4xl ">Exchange Program</h1>
          <p className="text-2xl text-gray-500">Trusted by 2.8M+ families</p>
        </div>
        <div className="mt-10">
          <video autoPlay muted loop controls className="w-full">
            <source
              src={video}
              type="video/mp4"
            />
          </video>
        </div>
      </div>

      <div className="text-center ">
        <p className="text-gray-500 text-2xl">
          Trust us to be part of your precious moments and to deliver jewellery
          that you'll <br />
          cherish forever.
        </p>
      </div>

      <div>
        <div className="flex flex-wrap align-items-center justify-center gap-45 mt-10 h-[200px]">
          <div className="w-[100px]">
            <img
              src={exchange}
              alt=""
              className="mix-blend-color-burn"
            />
            <h2 className="w-[100xp]">Tanishq Exchange</h2>
          </div>

          <div className="w-[100px]">
            <img src={india} alt="" className="mix-blend-color-burn" />
            <h2 className="w-[100xp]">The Purity Gurantee</h2>
          </div>

          <div className="w-[150px]">
            <img
              src={lifetime}
              alt=""
              className="mix-blend-color-burn"
            />
            <h2 className="w-[100xp]">Complete Transprancy and Trust </h2>
          </div>
          <div className="w-[100px]">
            <img
              src={trust}
              alt=""
              className="mix-blend-color-burn"
            />
            <h2 className="w-[100xp]">Lifetime Maintenance</h2>
          </div>
        </div>
      </div>
      





        <div className="text-center mt-5 h-[90vh]">
        <div>
          <h1 className="text-4xl ">Curated For You</h1>
          <p className="text-2xl text-gray-500">Shop By Gender</p>
        </div>
        <div className="text-center">
          <div className="flex flex-wrap items-center justify-center gap-5 pt-10">
            <div className="w-[350px] h-[450px]">
              <img
                src={women }
                alt="Gold Earrings"
                className="rounded-xl w-full h-full object-cover"
              />
              <h2 className="p-4 text-xl">Women jewellery</h2>
            </div>

            <div className="w-[350px] h-[450px]">
              <img
                src={men}
                alt="Gold Earrings"
                className="rounded-xl w-full h-full object-cover"
              />
              <h2 className="p-4 text-xl">Men jewellery</h2>
            </div>
            <div className="w-[350px] h-[450px]">
              <img
                src={kides }
                alt="Gold Earrings"
                className="rounded-xl w-full h-full object-cover"
              />
              <h2 className="p-4 text-xl">Kids jewellery</h2>
            </div>
          </div>
        </div>
      </div>
  
  <div className="flex flex-col md:flex-row items-center justify-center  pt-30  min-h-screen">
      
      <div className="bg-rose-50 p-10 rounded-3xl relative shadow-lg w-[510px] h-[550px]">
        <div className="absolute top-0 left-[20%] h-full w-6 bg-gradient-to-b from-red-900 to-red-500"></div>
        <div className="absolute left-0 top-[70%] w-full h-6 bg-gradient-to-r from-red-900 to-red-500"></div>
        <div className="absolute top-[67%] left-[12%]  h-16   shadow-inner z-10 flex items-center justify-center text-white font-bold">
            <img src={gift} alt="Exchange" className="w-30" />
          
        </div>

        <div className="mt-12 absolute left-[40%]">
          <h2 className="text-4xl font-serif font-semibold text-red-800  ">
            #GiftOfChoice
          </h2>
          <p className="mt-4 text-gray-700">
            Breathtaking gifts for your loved ones
          </p>
          <p className="font-semibold text-red-800 mt-2">
            STARTING AT ₹10,000
          </p>

          <button className="mt-6 px-6 py-2 border border-red-800 text-red-800 rounded-full hover:bg-red-800 hover:text-white transition">
            Explore Now
          </button>
        </div>
      </div>

      <div className=" p-5 relative  ">
        <div className="">
          <div className="mb-6   w-[510px] h-[500px]">
            <img src={home} alt="Exchange" className="w-400" />


            <div className=" absolute top-[40%] left-[20%]"><h2 className="text-3xl font-serif font-semibold text-red-900 text-center">
            Exchange your Old Gold <br /> for 100% Value!
          </h2>

          <p className="mt-6 text-gray-700 text-center">
            Unlock full value for your old gold today with our <br />
            <span className="font-bold">Exchange Program !</span>
          </p>

          <button className="mt-8 px-6 py-2 border border-amber-600 text-amber-800 rounded-full hover:bg-amber-600 hover:text-white transition">
            Know more 
          </button></div>
                
          </div>

          
        </div>
      </div>
     
   
    </div>
      <footer className="bg-[#2c0000] text-white py-10 mt-[100px] px-6 md:px-16 font-serif">
      <div className="text-center mb-10">
        <p className="text-lg font-semibold mb-2">
          Download the Tanishq App Now
        </p>
        <div className="flex justify-center gap-4">
          <button className="bg-gray-700 px-4 py-2 rounded">Play Store</button>
          <button className="bg-gray-700 px-4 py-2 rounded">App Store</button>
        </div>
      </div>

      <div className="flex flex-col lg:flex-row justify-center items-start gap-32 mb-10">
        <div>
          <h3 className="text-lg font-semibold mb-3">Useful Links</h3>
          <ul className="space-y-2 text-sm">
            <li>Delivery Information</li>
            <li>International Shipping</li>
            <li>Payment Options</li>
            <li>Track your Order</li>
            <li>Returns</li>
            <li>Find a Store</li>
          </ul>
        </div>

        <div>
          <h3 className="text-lg font-semibold mb-3">Information</h3>
          <ul className="space-y-2 text-sm">
            <li>Blog</li>
            <li>Offers & Contest Details</li>
            <li>Help & FAQs</li>
            <li>About Tanishq</li>
          </ul>
        </div>

        <div>
          <h3 className="text-lg font-semibold mb-3">Contact Us</h3>
          <p className="text-sm mb-4">1800-266-0123</p>
          <h3 className="text-lg font-semibold mb-1">Chat With Us</h3>
          <p className="text-xs mb-3">+91 8147349242</p>
          <hr />
          <div className="flex gap-4 text-xl mt-2">
            <FaWhatsapp className="hover:text-green-400 cursor-pointer" />
            <FaEnvelope className="hover:text-yellow-400 cursor-pointer" />
            <FaComments className="hover:text-blue-600 cursor-pointer" />
          </div>
        </div>
      </div>

      <hr className="border-gray-600 my-6" />

      <div className="flex flex-col lg:flex-row justify-between items-center gap-6 mb-6">
        <div className="flex items-center gap-4">
          <span className="text-lg font-semibold">Social</span>
          <FaInstagram className="hover:text-pink-700 cursor-pointer" />
          <FaFacebookF className="hover:text-blue-600 cursor-pointer" />
          <FaYoutube className="hover:text-red-600 cursor-pointer" />
        </div>
      </div>

      <hr className="border-gray-600" />

      <div className="flex items-center gap-4 mt-6 text-2xl">
        <FaCcVisa />
        <FaCcMastercard />
        <FaCcPaypal />
        <FaCcDinersClub />
        <FaCcDiscover />
      </div>

      <hr className="border-gray-600 mt-6" />

      <div className="mt-10 flex flex-col lg:flex-row justify-between items-center gap-6 text-xs text-gray-300 text-center md:text-left">
        <p>© 2025 Titan Company Limited. All Rights Reserved.</p>
        <div className="flex gap-4">
          <a href="#">Terms & Conditions</a>
          <a href="#">Privacy Policy</a>
          <a href="#">Disclaimer</a>
        </div>
      </div>
    </footer>


    </>
  );
}

export default App;



