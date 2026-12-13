import { HomeIcon, Sidebar, SidebarOpen, Search } from "lucide-react";
import { useState } from "react";
import { Link } from "react-router-dom";


export default function HomePage(){
    let [search, setSearch]= useState<any>("")
    return(
        <>
            <div className={`min-h-screen min-w-full bg-[#141118]`}>
                <SidebarOpen className="fixed m-4 size-2xl sm:size-2xl md:size-3xl lg:size-4xl" color="gray" />
                
                
                <div className="flex flex-row text-white decoration-none w-full h-14 border-b border-b-emerald-400/50 bg-[#241c2b] justify-center gap-4 sm:gap-4 md:gap-6 lg:gap-8">
                    <a className="text-3 transition-colors duration-300 text-emerald-400 cursor-pointer text-shadow-[0_0_24px_rgba(110,231,183,1)] sm:text-2xl md:text-3xl lg:text-4xl self-center">Home</a>
                    <Link className="text-3 transition-colors duration-300 hover:text-emerald-400 cursor-pointer hover:text-shadow-[0_0_24px_rgba(110,231,183,1)] sm:text-2xl md:text-3xl lg:text-4xl self-center" to={'/categories'}>Categories</Link>
                    <Link className="text-3 transition-colors duration-300 hover:text-emerald-400 cursor-pointer hover:text-shadow-[0_0_24px_rgba(110,231,183,1)] sm:text-2xl md:text-3xl lg:text-4xl self-center" to={'/shop'}>Shop</Link>
                    <Link className="text-3 transition-colors duration-300 hover:text-emerald-400 cursor-pointer hover:text-shadow-[0_0_24px_rgba(110,231,183,1)] sm:text-2xl md:text-3xl lg:text-4xl self-center" to={'/wishlists'}>Wishlist</Link>
                    <button className="size-xl active:scale-80 active:shadow-none flex flex-row transition-all duration-300 hover:text-emerald-950 hover:bg-emerald-400 cursor-pointer rounded-2xl border border-emerald-700 p-1 hover:shadow-[0_0_12px_rgba(110,231,183,0.7)] sm:size-xl md:size-3xl lg:size-4xl self-center">
                        <Search  />
                    </button>
                </div>
                
            </div>
        </>
    )
}
