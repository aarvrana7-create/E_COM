import { useNavigate } from "react-router-dom";
import { ShoppingBag, Store, Mail, Phone, MapPin, FileText } from "lucide-react";
import { useEffect, useState } from "react";

interface User{
  id: string | null,
  email: string | null,
  role: "admin"| 'user' | null,
  shop_id: string | null
}

export default function NewShop() {
  let navigate = useNavigate();
  let [user, setUser]= useState<User>({id: null, email: null, role: null, shop_id: null})

  useEffect(()=>{
    async function getUser() {
      let res= await fetch('http://192.168.43.7:5000/getme', {
        credentials: "include",
        method: "GET"
      })
      let data= await res.json()
      console.log("Data in get me: ", data)
      setUser(data.data)      
    }
    getUser()
  }, [])
  return (
    <div className="min-h-screen w-full bg-[#141118] flex items-center justify-center p-5">
      {
      user.role=== "admin" && 
        user.shop_id=== null &&

      (<div className="w-full max-w-2xl flex flex-col items-center gap-6 p-6 sm:p-10 rounded-3xl border border-emerald-400/20 bg-[#241c2b] shadow-[0_0_40px_rgba(52,211,153,0.08)]">

        <div className="flex items-center justify-center size-16 rounded-2xl bg-emerald-400/10 border border-emerald-400/20">
          <ShoppingBag size={34} className="text-emerald-300" />
        </div>

        <div className="text-center">
          <h1 className="text-3xl sm:text-4xl text-emerald-300 text-shadow-[0_0_12px] text-shadow-emerald-400">
            Build Your Shop
          </h1>

          <p className="mt-3 text-emerald-100/50 text-sm sm:text-base">
            Let's give your business its own identity.
          </p>
        </div>

        <div className="w-full flex flex-col gap-5">

          {/* Shop Name */}
          <div className="flex flex-col gap-2">
            <label className="text-emerald-100 text-sm">
              Shop Name *
            </label>
            <div className="flex items-center gap-3 border border-emerald-400/20 rounded-xl bg-[#141118] p-3 focus-within:border-emerald-400/70 transition">
              <Store className="text-emerald-400" size={20} />
              <input
                type="text"
                placeholder="My Awesome Store"
                className="w-full bg-transparent text-white outline-none placeholder:text-gray-600"
              />
            </div>
          </div>

          {/* Description */}
          <div className="flex flex-col gap-2">
            <label className="text-emerald-100 text-sm">
              Shop Description
            </label>
            <div className="flex items-start gap-3 border border-emerald-400/20 rounded-xl bg-[#141118] p-3 focus-within:border-emerald-400/70 transition">
              <FileText className="text-emerald-400 mt-1" size={20} />
              <textarea
                rows={3}
                placeholder="Tell customers about your shop..."
                className="w-full bg-transparent text-white outline-none resize-none placeholder:text-gray-600"
              />
            </div>
          </div>

          {/* Email */}
          <div className="flex flex-col gap-2">
            <label className="text-emerald-100 text-sm">
              Contact Email *
            </label>
            <div className="flex items-center gap-3 border border-emerald-400/20 rounded-xl bg-[#141118] p-3 focus-within:border-emerald-400/70 transition">
              <Mail className="text-emerald-400" size={20} />
              <input
                type="email"
                placeholder="store@example.com"
                className="w-full bg-transparent text-white outline-none placeholder:text-gray-600"
              />
            </div>
          </div>

          {/* Phone */}
          <div className="flex flex-col gap-2">
            <label className="text-emerald-100 text-sm">
              Contact Number
            </label>
            <div className="flex items-center gap-3 border border-emerald-400/20 rounded-xl bg-[#141118] p-3 focus-within:border-emerald-400/70 transition">
              <Phone className="text-emerald-400" size={20} />
              <input
                type="tel"
                placeholder="Your contact number"
                className="w-full bg-transparent text-white outline-none placeholder:text-gray-600"
              />
            </div>
          </div>

          {/* Address */}
          <div className="flex flex-col gap-2">
            <label className="text-emerald-100 text-sm">
              Shop Address
            </label>
            <div className="flex items-center gap-3 border border-emerald-400/20 rounded-xl bg-[#141118] p-3 focus-within:border-emerald-400/70 transition">
              <MapPin className="text-emerald-400" size={20} />
              <input
                type="text"
                placeholder="City, State, Country"
                className="w-full bg-transparent text-white outline-none placeholder:text-gray-600"
              />
            </div>
          </div>

        </div>

        <button
          className="w-full rounded-xl bg-emerald-400 hover:bg-emerald-300 text-[#141118] font-semibold p-4 transition-all duration-300 hover:-translate-y-1 active:scale-95"
        >
          Create My Shop
        </button>

        <p className="text-xs text-emerald-100/30 text-center">
          You can manage your shop details later.
        </p>

      </div>)}
    </div>
  );
}
