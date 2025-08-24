
import tanishq from "./img/tanishq.svg";
import { useState, useEffect } from "react";
import { IoDiamondOutline, IoStorefrontOutline, IoBagHandleOutline } from "react-icons/io5";
import { FaRegHeart, FaRegUser, FaSearch, FaCamera, FaMicrophone, FaWhatsapp, FaEnvelope, FaComments, FaInstagram, FaFacebookF, FaYoutube, FaCcVisa, FaCcMastercard, FaCcPaypal, FaCcDinersClub, FaCcDiscover, FaGift } from "react-icons/fa";
import { GiJewelCrown, GiDropEarrings, GiDiamondRing, GiEarrings, GiDoorRingHandle } from "react-icons/gi";
import { AiFillGold } from "react-icons/ai";
import { BsCollection } from "react-icons/bs";
import { CiSquareMore, CiCircleChevLeft, CiCircleChevRight } from "react-icons/ci";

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
import video from "./img3/ge-dt.mp4";

import women from "./img3/a.jpg";
import men from "./img3/b.webp";
import kides from "./img3/c.webp";

import home from "./img3/home.svg";
import gift from "./img3/gifticon.svg";

const images = [
  "https://www.tanishq.co.in/dw/image/v2/BKCK_PRD/on/demandware.static/-/Library-Sites-TanishqSharedLibrary/default/dw5a5ad31d/rivaahpage/rivaah-south-geo-d1.jpg",
  "https://www.tanishq.co.in/dw/image/v2/BKCK_PRD/on/demandware.static/-/Library-Sites-TanishqSharedLibrary/default/dw3271b2b1/homepage/HeroBanner/gd-desktop-woo.jpg",
  "https://www.tanishq.co.in/dw/image/v2/BKCK_PRD/on/demandware.static/-/Library-Sites-TanishqSharedLibrary/default/dwb9bcbcfb/homepage/HeroBanner/prettypink-desktop.jpg",
];

export default function App() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev === images.length - 1 ? 0 : prev + 1));
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  const handlePrev = () => setCurrent((p) => (p === 0 ? images.length - 1 : p - 1));
  const handleNext = () => setCurrent((p) => (p === images.length - 1 ? 0 : p + 1));

  return (
    <>
      {/* HEADER */}
      <header className="w-full bg-white shadow-sm sticky top-0 z-40">
        <div className="flex h-16 sm:h-20 items-center justify-between px-4 sm:px-6 lg:px-10">
          {/* Logo */}
          <div className="w-14 h-14 shrink-0">
            <img src={tanishq} alt="Tanishq" className="w-full h-full object-contain" />
          </div>

          {/* Search */}
          <div className="relative hidden md:block md:w-[420px] lg:w-[520px]">
            <FaSearch className="absolute top-1/2 -translate-y-1/2 left-3 text-gray-500" />
            <input
              type="text"
              className="w-full h-12 pl-10 pr-20 rounded-3xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-rose-300"
              placeholder="Search for products, brands and more"
              aria-label="Search"
            />
            <FaCamera className="absolute top-1/2 -translate-y-1/2 right-12 text-gray-500 cursor-pointer" />
            <FaMicrophone className="absolute top-1/2 -translate-y-1/2 right-4 text-gray-500 cursor-pointer" />
          </div>

          {/* Icons */}
          <div className="flex items-center gap-3 sm:gap-5 text-rose-900 text-xl">
            <button className="p-2 rounded-full hover:bg-rose-50" aria-label="Jewellery">
              <IoDiamondOutline />
            </button>
            <button className="p-2 rounded-full hover:bg-rose-50" aria-label="Store">
              <IoStorefrontOutline />
            </button>
            <button className="p-2 rounded-full hover:bg-rose-50" aria-label="Wishlist">
              <FaRegHeart />
            </button>
            <button className="p-2 rounded-full hover:bg-rose-50" aria-label="Account">
              <FaRegUser />
            </button>
            <button className="p-2 rounded-full hover:bg-rose-50" aria-label="Bag">
              <IoBagHandleOutline />
            </button>
          </div>
        </div>

        {/* Mobile search */}
        <div className="px-4 pb-3 md:hidden">
          <div className="relative">
            <FaSearch className="absolute top-1/2 -translate-y-1/2 left-3 text-gray-500" />
            <input
              type="text"
              className="w-full h-11 pl-10 pr-12 rounded-2xl border border-slate-300 focus:outline-none"
              placeholder="Search jewellery, gold, rings..."
            />
            <FaMicrophone className="absolute top-1/2 -translate-y-1/2 right-3 text-gray-500" />
          </div>
        </div>

        {/* Top Nav Row */}
        <nav className="hidden md:flex flex-wrap justify-center gap-4 md:gap-6 lg:gap-8 px-4 sm:px-6 lg:px-10 py-3 text-sm font-medium">
          <span className="flex items-center gap-2 cursor-pointer hover:text-rose-800"><GiJewelCrown /> Jewellery</span>
          <span className="flex items-center gap-2 cursor-pointer hover:text-rose-800"><AiFillGold /> Gold</span>
          <span className="flex items-center gap-2 cursor-pointer hover:text-rose-800"><IoDiamondOutline /> Diamond</span>
          <span className="flex items-center gap-2 cursor-pointer hover:text-rose-800"><GiDropEarrings /> Earring</span>
          <span className="flex items-center gap-2 cursor-pointer hover:text-rose-800"><GiDiamondRing /> Diamond Ring</span>
          <span className="flex items-center gap-2 cursor-pointer hover:text-rose-800"><GiEarrings /> Dailywear</span>
          <span className="flex items-center gap-2 cursor-pointer hover:text-rose-800"><BsCollection /> Collection</span>
          <span className="flex items-center gap-2 cursor-pointer hover:text-rose-800"><GiDoorRingHandle /> Wedding</span>
          <span className="flex items-center gap-2 cursor-pointer hover:text-rose-800"><FaGift /> Gifting</span>
          <span className="flex items-center gap-2 cursor-pointer hover:text-rose-800"><CiSquareMore /> More</span>
        </nav>
      </header>

      {/* HERO SLIDESHOW */}
      <section className="relative w-full h-[40vh] sm:h-[54vh] md:h-[64vh] lg:h-[72vh] bg-white">
        <img src={images[current]} alt="Hero banner" className="w-full h-full object-cover select-none" />

        <button
          onClick={handlePrev}
          aria-label="Previous slide"
          className="absolute left-3 sm:left-6 top-1/2 -translate-y-1/2 bg-white/80 backdrop-blur px-2 sm:px-3 py-2 rounded-full text-2xl shadow hover:bg-white"
        >
          <CiCircleChevLeft />
        </button>
        <button
          onClick={handleNext}
          aria-label="Next slide"
          className="absolute right-3 sm:right-6 top-1/2 -translate-y-1/2 bg-white/80 backdrop-blur px-2 sm:px-3 py-2 rounded-full text-2xl shadow hover:bg-white"
        >
          <CiCircleChevRight />
        </button>

        {/* Dots */}
        <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-2">
          {images.map((_, idx) => (
            <span
              key={idx}
              className={`h-2 w-2 rounded-full ${idx === current ? "bg-rose-700" : "bg-white/70"}`}
            />
          ))}
        </div>
      </section>

      {/* COLLECTIONS HEADING */}
      <section className="text-center px-4 pt-10 sm:pt-14">
        <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold">Tanishq Collections</h2>
        <p className="text-base sm:text-xl text-gray-500 pt-2">Explore our newly launched collection</p>
      </section>

      {/* TANISHQ SECTION */}
      <section className="flex flex-col md:flex-row justify-center items-stretch gap-3 w-full px-4 sm:px-6 lg:px-10 pt-6">
        <div className="md:w-[55%] w-full h-[320px] sm:h-[460px] md:h-[640px]">
          <img src={two} alt="Promo" className="w-full h-full object-cover rounded-lg" />
        </div>
        <div className="md:w-[45%] w-full flex flex-col gap-4">
          <div className="w-full h-[220px] sm:h-[280px] md:h-[300px]"><img src={good} alt="Collection 1" className="w-full h-full object-cover rounded-lg" /></div>
          <div className="w-full h-[240px] sm:h-[300px] md:h-[310px]"><img src={next} alt="Collection 2" className="w-full h-full object-cover rounded-lg" /></div>
        </div>
      </section>

      {/* SHOP BY CATEGORIES */}
      <section className="text-center px-4 pt-12">
        <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold">Find Your Perfect Match</h2>
        <p className="text-base sm:text-xl text-gray-500 pt-1">Shop by Categories</p>
      </section>

      <section className="flex flex-wrap justify-center gap-4 sm:gap-5 md:gap-6 px-4 sm:px-6 lg:px-10 pt-6">
        <div className="w-[47%] sm:w-[260px] h-[260px] sm:h-[360px]">
          <img src={mangalsutra} alt="Mangalsutra" className="w-full h-full object-cover rounded-lg" />
          <h3 className="text-center mt-2 text-base sm:text-lg font-medium">Mangalsutra</h3>
        </div>
        <div className="w-[47%] sm:w-[260px] h-[260px] sm:h-[360px]">
          <img src={earrings} alt="Earrings" className="w-full h-full object-cover rounded-lg" />
          <h3 className="text-center mt-2 text-base sm:text-lg font-medium">Earrings</h3>
        </div>
        <div className="w-[47%] sm:w-[260px] h-[260px] sm:h-[360px]">
          <img src={pendants} alt="Pendants" className="w-full h-full object-cover rounded-lg" />
          <h3 className="text-center mt-2 text-base sm:text-lg font-medium">Pendants</h3>
        </div>
        <div className="w-[47%] sm:w-[260px] h-[260px] sm:h-[360px]">
          <img src={rings} alt="Rings" className="w-full h-full object-cover rounded-lg" />
          <h3 className="text-center mt-2 text-base sm:text-lg font-medium">Rings</h3>
        </div>
      </section>

      <section className="flex flex-wrap justify-center gap-4 sm:gap-5 md:gap-6 px-4 sm:px-6 lg:px-10 pt-10">
        <div className="w-[47%] sm:w-[260px] h-[260px] sm:h-[360px]">
          <img src={chaine} alt="Chain" className="w-full h-full object-cover rounded-lg" />
          <h3 className="text-center mt-2 text-base sm:text-lg font-medium">Chain</h3>
        </div>
        <div className="w-[47%] sm:w-[260px] h-[260px] sm:h-[360px]">
          <img src={bangles} alt="Bangles" className="w-full h-full object-cover rounded-lg" />
          <h3 className="text-center mt-2 text-base sm:text-lg font-medium">Bangles</h3>
        </div>
        <div className="w-[47%] sm:w-[260px] h-[260px] sm:h-[360px]">
          <img src={bracelets} alt="Bracelets" className="w-full h-full object-cover rounded-lg" />
          <h3 className="text-center mt-2 text-base sm:text-lg font-medium">Bracelets</h3>
        </div>
        <div className="w-[47%] sm:w-[260px] h-[260px] sm:h-[360px] border border-gray-200 shadow rounded-lg">
          <img src={alljewcat} alt="All categories" className="w-full h-full object-cover rounded-lg" />
          <h3 className="text-center mt-2 text-base sm:text-lg font-medium">View all</h3>
        </div>
      </section>

      {/* TANISHQ WORLD */}
      <section className="text-center px-4 pt-14">
        <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold">Tanishq World</h2>
        <p className="text-base sm:text-xl text-gray-500 pt-1">A companion for every occasion</p>
      </section>

      <section className="flex flex-col items-center gap-6 px-4 sm:px-6 lg:px-10 pt-6">
        <div className="flex flex-wrap justify-center gap-4">
          <div className="relative w-full sm:w-[540px] h-[280px] sm:h-[360px] overflow-hidden rounded-lg">
            <img src={ImageFour} alt="Wedding" className="w-full h-full object-cover" />
            <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#7e1f1f] to-transparent flex items-end justify-center">
              <h3 className="text-white text-xl sm:text-2xl font-semibold mb-4">Wedding</h3>
            </div>
          </div>
          <div className="relative w-full sm:w-[540px] h-[280px] sm:h-[360px] overflow-hidden rounded-lg">
            <img src={ImageTwo} alt="Diamond" className="w-full h-full object-cover" />
            <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#7e1f1f] to-transparent flex items-end justify-center">
              <h3 className="text-white text-xl sm:text-2xl font-semibold mb-4">Diamond</h3>
            </div>
          </div>
        </div>

        <div className="flex flex-wrap justify-center gap-4">
          <div className="relative w-full sm:w-[540px] h-[280px] sm:h-[360px] overflow-hidden rounded-lg">
            <img src={ImageThree} alt="Gold" className="w-full h-full object-cover" />
            <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#7e1f1f] to-transparent flex items-end justify-center">
              <h3 className="text-white text-xl sm:text-2xl font-semibold mb-4">Gold</h3>
            </div>
          </div>
          <div className="relative w-full sm:w-[540px] h-[280px] sm:h-[360px] overflow-hidden rounded-lg">
            <img src={ImageOne} alt="Dailywear" className="w-full h-full object-cover" />
            <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#7e1f1f] to-transparent flex items-end justify-center">
              <h3 className="text-white text-xl sm:text-2xl font-semibold mb-4">Dailywear</h3>
            </div>
          </div>
        </div>
      </section>

      {/* NEW ARRIVALS BANNER + CARDS */}
      <section className="relative mt-10 sm:mt-14">
        <div className="bg-[url('./img2/background.jpg')] bg-cover bg-center h-[260px] sm:h-[320px] md:h-[400px] w-full" role="img" aria-label="New Arrivals background">
          <div className="px-4 sm:px-8 pt-8 sm:pt-12">
            <div className="flex flex-wrap items-center gap-3">
              <h3 className="text-white text-2xl sm:text-4xl md:text-5xl font-semibold">New Arrivals</h3>
              <span className="flex items-center gap-2 bg-white/80 px-3 py-1 rounded-full text-sm">
                <IoDiamondOutline /> 500+ New Items
              </span>
            </div>
            <p className="text-white text-base sm:text-xl md:text-2xl max-w-[46rem] mt-2">
              New Arrivals dropping daily, Monday through Friday. Explore the latest launches now!
            </p>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row justify-center items-stretch gap-4 sm:gap-6 px-4 sm:px-8 -mt-16 sm:-mt-20">
          <div className="w-full sm:w-[48%] bg-white rounded-xl shadow p-3">
            <img src={mangalsutra1} alt="Mangalsutra picks" className="w-full h-full object-cover rounded-lg" />
          </div>
          <div className="w-full sm:w-[48%] bg-white rounded-xl shadow p-3">
            <img src={pandent} alt="Pendant picks" className="w-full h-full object-cover rounded-lg" />
          </div>
        </div>
      </section>

      {/* ASSURANCE ROW */}
      <section className="flex flex-col lg:flex-row items-center justify-center gap-8 lg:gap-16 px-4 sm:px-6 lg:px-10 pt-16">
        <div className="text-center lg:text-right lg:pr-8 lg:border-r border-gray-200 lg:w-1/2">
          <h3 className="text-3xl sm:text-4xl lg:text-5xl font-serif">Tanishq <span className="text-amber-700">Assurance</span></h3>
          <p className="text-gray-500 text-base sm:text-lg mt-2">Crafted by experts, cherished by you</p>
        </div>
        <div className="grid grid-cols-3 gap-6 lg:w-1/2">
          <div className="text-center">
            <img src={tquality2} alt="Quality Craftmanship" className="mx-auto w-16 h-16 object-contain" />
            <h4 className="mt-2 text-sm sm:text-base">Quality Craftmanship</h4>
          </div>
          <div className="text-center">
            <img src={heart} alt="Ethically Sourced" className="mx-auto w-16 h-16 object-contain" />
            <h4 className="mt-2 text-sm sm:text-base">Ethically Sourced</h4>
          </div>
          <div className="text-center">
            <img src={taquality} alt="Transparency" className="mx-auto w-16 h-16 object-contain" />
            <h4 className="mt-2 text-sm sm:text-base">100% Transparency</h4>
          </div>
        </div>
      </section>

      {/* EXCHANGE PROGRAM VIDEO */}
      <section className="text-center mt-10 px-4 sm:px-6 lg:px-10">
        <h3 className="text-2xl sm:text-3xl font-bold">Exchange Program</h3>
        <p className="text-base sm:text-xl text-gray-500">Trusted by 2.8M+ families</p>
        <div className="mt-6">
          <video autoPlay muted loop controls className="w-full max-w-6xl rounded-lg overflow-hidden">
            <source src={video} type="video/mp4" />
          </video>
        </div>
        <p className="text-gray-500 text-sm sm:text-base mt-6">
          Trust us to be part of your precious moments and to deliver jewellery that you'll cherish forever.
        </p>
      </section>

      {/* ICON STRIP */}
      <section className="px-4 sm:px-6 lg:px-10 mt-8">
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 place-items-center">
          <div className="text-center">
            <img src={exchange} alt="Tanishq Exchange" className="mx-auto w-16 h-16 object-contain" />
            <h4 className="mt-2 text-sm sm:text-base">Tanishq Exchange</h4>
          </div>
          <div className="text-center">
            <img src={india} alt="Purity Guarantee" className="mx-auto w-16 h-16 object-contain" />
            <h4 className="mt-2 text-sm sm:text-base">The Purity Guarantee</h4>
          </div>
          <div className="text-center">
            <img src={lifetime} alt="Transparency & Trust" className="mx-auto w-16 h-16 object-contain" />
            <h4 className="mt-2 text-sm sm:text-base">Transparency & Trust</h4>
          </div>
          <div className="text-center">
            <img src={trust} alt="Lifetime Maintenance" className="mx-auto w-16 h-16 object-contain" />
            <h4 className="mt-2 text-sm sm:text-base">Lifetime Maintenance</h4>
          </div>
        </div>
      </section>

      {/* CURATED FOR YOU */}
      <section className="text-center mt-10 px-4 sm:px-6 lg:px-10">
        <h3 className="text-2xl sm:text-3xl font-bold">Curated For You</h3>
        <p className="text-base sm:text-xl text-gray-500">Shop By Gender</p>

        <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-6 pt-6">
          <div className="w-[90%] sm:w-[340px] h-[420px]">
            <img src={women} alt="Women jewellery" className="rounded-xl w-full h-full object-cover" />
            <h4 className="p-3 text-lg">Women jewellery</h4>
          </div>
          <div className="w-[90%] sm:w-[340px] h-[420px]">
            <img src={men} alt="Men jewellery" className="rounded-xl w-full h-full object-cover" />
            <h4 className="p-3 text-lg">Men jewellery</h4>
          </div>
          <div className="w-[90%] sm:w-[340px] h-[420px]">
            <img src={kides} alt="Kids jewellery" className="rounded-xl w-full h-full object-cover" />
            <h4 className="p-3 text-lg">Kids jewellery</h4>
          </div>
        </div>
      </section>

      {/* PROMO CARDS ROW */}
      <section className="flex flex-col lg:flex-row items-center justify-center gap-8 px-4 sm:px-6 lg:px-10 pt-14">
        <div className="relative bg-rose-50 p-8 sm:p-10 rounded-3xl shadow w-full lg:w-[520px] h-[520px]">
          <div className="absolute top-0 left-[18%] h-full w-4 bg-gradient-to-b from-rose-900 to-rose-500 rounded-full" />
          <div className="absolute left-0 top-[72%] w-full h-4 bg-gradient-to-r from-rose-900 to-rose-500 rounded-full" />

          <div className="absolute top-[60%] left-1/2 -translate-x-1/2 -translate-y-1/2">
            <img src={gift} alt="Gift icon" className="w-28" />
          </div>

          <div className="mt-8 lg:mt-12 text-center">
            <h4 className="text-3xl sm:text-4xl font-serif font-semibold text-rose-800">#GiftOfChoice</h4>
            <p className="mt-3 text-gray-700">Breathtaking gifts for your loved ones</p>
            <p className="font-semibold text-rose-800 mt-1">STARTING AT ₹10,000</p>
            <button className="mt-5 px-6 py-2 border border-rose-800 text-rose-800 rounded-full hover:bg-rose-800 hover:text-white transition">
              Explore Now
            </button>
          </div>
        </div>

        <div className="relative w-full lg:w-[520px]">
          <div className="w-full h-[460px] bg-white rounded-3xl shadow p-4">
            <img src={home} alt="Exchange program" className="w-full h-full object-contain" />
            <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
              <h4 className="text-2xl sm:text-3xl font-serif font-semibold text-rose-900 text-center">
                Exchange your Old Gold <br /> for 100% Value!
              </h4>
              <p className="mt-3 text-gray-700 text-center">
                Unlock full value for your old gold today with our <span className="font-bold">Exchange Program!</span>
              </p>
              <button className="mt-5 px-6 py-2 border border-amber-600 text-amber-800 rounded-full bg-white pointer-events-auto hover:bg-amber-600 hover:text-white transition">
                Know more
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-[#2c0000] text-white mt-16">
        <div className="px-4 sm:px-6 lg:px-16 py-10 font-serif">
          <div className="text-center mb-8">
            <p className="text-base sm:text-lg font-semibold">Download the Tanishq App Now</p>
            <div className="flex justify-center gap-3 mt-3">
              <button className="bg-gray-700 px-4 py-2 rounded">Play Store</button>
              <button className="bg-gray-700 px-4 py-2 rounded">App Store</button>
            </div>
          </div>

          <div className="flex flex-col lg:flex-row justify-center items-start gap-12 lg:gap-24 mb-10">
            <div>
              <h5 className="text-lg font-semibold mb-3">Useful Links</h5>
              <ul className="space-y-2 text-sm text-gray-200">
                <li>Delivery Information</li>
                <li>International Shipping</li>
                <li>Payment Options</li>
                <li>Track your Order</li>
                <li>Returns</li>
                <li>Find a Store</li>
              </ul>
            </div>
            <div>
              <h5 className="text-lg font-semibold mb-3">Information</h5>
              <ul className="space-y-2 text-sm text-gray-200">
                <li>Blog</li>
                <li>Offers & Contest Details</li>
                <li>Help & FAQs</li>
                <li>About Tanishq</li>
              </ul>
            </div>
            <div>
              <h5 className="text-lg font-semibold mb-3">Contact Us</h5>
              <p className="text-sm mb-2">1800-266-0123</p>
              <h6 className="text-lg font-semibold mb-1">Chat With Us</h6>
              <p className="text-xs mb-3">+91 8147349242</p>
              <hr className="border-white/20" />
              <div className="flex gap-4 text-xl mt-3">
                <FaWhatsapp className="hover:text-green-400 cursor-pointer" />
                <FaEnvelope className="hover:text-yellow-400 cursor-pointer" />
                <FaComments className="hover:text-blue-400 cursor-pointer" />
              </div>
            </div>
          </div>

          <hr className="border-white/20 my-6" />

          <div className="flex flex-col lg:flex-row justify-between items-center gap-4 mb-6">
            <div className="flex items-center gap-4">
              <span className="text-lg font-semibold">Social</span>
              <FaInstagram className="hover:text-pink-500 cursor-pointer" />
              <FaFacebookF className="hover:text-blue-500 cursor-pointer" />
              <FaYoutube className="hover:text-red-500 cursor-pointer" />
            </div>
            <div className="flex items-center gap-4 text-2xl">
              <FaCcVisa />
              <FaCcMastercard />
              <FaCcPaypal />
              <FaCcDinersClub />
              <FaCcDiscover />
            </div>
          </div>

          <hr className="border-white/20" />

          <div className="mt-6 flex flex-col lg:flex-row justify-between items-center gap-4 text-xs text-gray-300">
            <p>© 2025 Titan Company Limited. All Rights Reserved.</p>
            <div className="flex gap-4">
              <a href="#">Terms & Conditions</a>
              <a href="#">Privacy Policy</a>
              <a href="#">Disclaimer</a>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
