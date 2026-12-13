
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Search, ShoppingBag } from "lucide-react";

export default function ShopPage() {
  const [showForm, setShowForm] = useState<boolean>(false);
  const [shop, setShop] = useState({ name: "" });
  const [mark, setMark] = useState<any>(null);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    async function getShop() {
      try {
        const res = await fetch("http://192.168.43.7:5000/getshop", {
          method: "GET",
          credentials: "include",
        });

        const data = await res.json();

        if (res.ok) {
          setMark(data.data);
          console.log("Data in shop frontend:", data);
        }
      } catch (error) {
        console.error("Error fetching shop:", error);
      } finally {
        setLoading(false);
      }
    }

    getShop();
  }, []);

  async function addShop() {
    if (!shop.name.trim()) return;

    try {
      const res = await fetch("http://192.168.43.7:5000/addshop/", {
        method: "POST",
        credentials: "include",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: shop.name,
        }),
      });

      const data = await res.json();

      console.log("Data in frontend /shop:", data);

      if (res.ok) {
        setMark(data.data);
        setShowForm(false);
      }
    } catch (error) {
      console.error("Error creating shop:", error);
    }
  }

  if (loading) {
    return <div className="min-h-screen bg-[#141118] text-white">
      Loading shop...
    </div>;
  }

  return (
    <>
      <div className="min-h-screen min-w-full bg-[#141118]">
        <div className="flex flex-row text-white w-full h-14 border-b border-emerald-400/50 bg-[#241c2b] justify-center gap-4 sm:gap-4 md:gap-6 lg:gap-8">

          <a className="text-3 transition-colors duration-300 hover:text-emerald-400 cursor-pointer sm:text-2xl md:text-3xl lg:text-4xl self-center">
            Home
          </a>

          <Link
            className="text-3 text-emerald-400 cursor-pointer sm:text-2xl md:text-3xl lg:text-4xl self-center"
            to="/catigories"
          >
            Categories
          </Link>

          <Link
            className="text-3 transition-colors duration-300 hover:text-emerald-400 cursor-pointer sm:text-2xl md:text-3xl lg:text-4xl self-center"
            to="/shop"
          >
            Shop
          </Link>

          <Link
            className="text-3 transition-colors duration-300 hover:text-emerald-400 cursor-pointer sm:text-2xl md:text-3xl lg:text-4xl self-center"
            to="/wishlist"
          >
            Wishlists
          </Link>

          <button className="active:scale-80 flex flex-row transition-all duration-300 hover:text-emerald-950 hover:bg-emerald-400 cursor-pointer rounded-2xl border border-emerald-700 p-1 sm:size-xl md:size-3xl lg:size-4xl self-center">
            <Search />
          </button>
        </div>

        {mark === null ? (
          <>
            {showForm && (
              <div className="fixed flex left-1/2 border border-emerald-300/20 text-white backdrop-blur-2xl flex-col items-center m-4 p-4 rounded-3xl bg-linear-to-tl from-transparent to-[rgba(152,222,186,0.12)]">
                <ShoppingBag />

                <p>Shop name</p>

                <input
                  type="text"
                  className="border border-emerald-200/20 p-2 rounded-2xl"
                  placeholder="Myshop033"
                  value={shop.name}
                  onChange={(e) => {
                    setShop((prev) => ({
                      ...prev,
                      name: e.target.value,
                    }));
                  }}
                />

                <button onClick={addShop}>
                  Enter
                </button>
              </div>
            )}

            <h1 className="text-2xl sm:text-2xl md:text-3xl lg:text-4xl text-emerald-100">
              Start building a shop!
            </h1>

            <button
              onClick={() => setShowForm((prev) => !prev)}
              className="p-4 m-4 text-emerald-100 bg-linear-to-tl from-[rgba(255,255,255,0.01)] via-[rgba(255,255,255,0.01)] to-emerald-200/20 border border-emerald-500/20 rounded-2xl active:scale-90 transition-all duration-300"
            >
              Start
            </button>
          </>
        ) : (
          <h1 className="text-white text-3xl">
            Welcome to {mark.name}
          </h1>
        )}
      </div>
    </>
  );
}
