import { useState, useEffect, useRef } from "react";
import Slideshow from "../../components/Slideshow";
import { useCart } from "../../context/CartContext";

const products = [
  {
    id: 1,
    name: "SWY Intensely",
    price: "Rp 2.200.000",
    image: "/images/swyinsten.png",
    description: "Emporio Armani Stronger With You Intensely (100ml)"
  },
  {
    id: 2,
    name: "JPG Elixir",
    price: "Rp 2.500.000",
    image: "/images/elixir.png",
    description: "Jean Paul Gaultier Le Male Elixir (125ml)"
  },
  {
    id: 3,
    name: "Paco Rabanne 1 Million",
    price: "Rp 1.400.000",
    image: "/images/pacorobane.png",
    description: "Aroma manis-spicy yang maskulin, dengan sentuhan mawar dan kulit."
  },
  {
    id: 4,
    name: "Dior Sauvage",
    price: "Rp 2.400.000",
    image: "/images/sauvage.png",
    description: "Aroma segar dan pedas dari bergamot, diperkaya dengan ambroxan."
  },
  {
    id: 5,
    name: "Valentino Born in Roma",
    price: "Rp 2.900.000",
    image: "/images/valentin.png",
    description: "Wewangian modern dengan perpaduan floral dan woody, elegan dan berani."
  },
  {
    id: 6,
    name: "YSL Y Edp",
    price: "Rp 2.700.000",
    image: "/images/yvessaint.png",
    description: "Kombinasi segar dari bergamot dan jahe dengan dasar woody yang kuat."
  },
  {
    id: 7,
    name: "JPG Le Parfum",
    price: "Rp 1.900.000",
    image: "/images/jpglemale.png",
    description: "Aroma intens dengan sentuhan vanila, lavender, dan rempah hangat."
  },
  {
    id: 8,
    name: "Spicebomb",
    price: "Rp 1.500.000",
    image: "/images/spicebomb.png",
    description: "Aroma rempah-rempah yang eksplosif, hangat, dan maskulin."
  },
  {
    id: 9,
    name: "Tom Ford - Oud Wood",
    price: "Rp 4.500.000",
    image: "/images/tomford.png",
    description: "Aroma mewah dan langka dari kayu oud, hangat dan sensual."
  },
  {
    id: 10,
    name: "Byredo Blanche",
    price: "Rp 3.300.000",
    image: "/images/byredo.png",
    description: "Aroma 'clean' dan minimalis, seperti wangi pakaian yang baru dicuci."
  },
  {
    id: 11,
    name: "Dyptique Capitale",
    price: "Rp 3.500.000",
    image: "/images/dyptiquecapitale.png",
    description: "Aroma floral-spicy yang elegan dengan keharuman mawar dan patchouli."
  },
  {
    id: 12,
    name: "Dyptique Orpheon",
    price: "Rp 3.100.000",
    image: "/images/dyptiqueorpheon.png",
    description: "Perpaduan unik dari juniper berries, melati, dan cedarwood yang sophisticated."
  },
  {
    id: 13,
    name: "Jo Malone",
    price: "Rp 2.600.000",
    image: "/images/jomalone.png",
    description: "Varian aroma segar dan elegan yang bisa dikombinasikan sesuai selera."
  },
  {
    id: 14,
    name: "Chanel No5",
    price: "Rp 2.500.000",
    image: "/images/channeln5.png",
    description: "Parfum klasik yang ikonik dengan wangi floral aldehida, misterius dan mewah."
  },
  {
    id: 15,
    name: "Chanel COCO",
    price: "Rp 2.900.000",
    image: "/images/cocochanel.png",
    description: "Wewangian oriental dengan sentuhan jeruk, mawar, dan melati yang memikat."
  },
  {
    id: 16,
    name: "Bvlgari Pour Homme",
    price: "Rp 1.800.000",
    image: "/images/bvlgaripourhomme.png",
    description: "Aroma woody dan musky yang lembut, bersih, dan elegan."
  },
  {
    id: 17,
    name: "Versace Eros",
    price: "Rp 1.700.000",
    image: "/images/vrsace.png",
    description: "Aroma yang kuat dan segar dengan sentuhan mint, lemon, dan vanila."
  },
  {
    id: 18,
    name: "Versace Eros Flame",
    price: "Rp 1.900.000",
    image: "/images/versaceros.png",
    description: "Versi yang lebih pedas dan intens dari Eros, dengan aroma lada dan lemon."
  },
  {
    id: 19,
    name: "Giorgio Armani",
    price: "Rp 2.100.000",
    image: "/images/giorgioarmani.png",
    description: "Wewangian maskulin dengan sentuhan bergamot, bunga zaitun, dan kayu guaiac."
  }
];

export default function Dashboard() {
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const { addToCart } = useCart();

  const handleAddToCart = () => {
    if (!selectedProduct) return;
    addToCart(selectedProduct, quantity);
    setSelectedProduct(null);
    setQuantity(1);
  };

  // Hook fade + stagger
  const useFadeOnScroll = (delay = 0) => {
    const ref = useRef();
    const [visible, setVisible] = useState(false);

    useEffect(() => {
      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            setTimeout(() => setVisible(true), delay); // stagger
            observer.unobserve(ref.current);
          }
        },
        { threshold: 0.1 }
      );

      if (ref.current) observer.observe(ref.current);
      return () => observer.disconnect();
    }, [delay]);

    return [ref, visible];
  };

  return (
    <div className="w-full">
      <Slideshow />

      <h1 className="text-3xl font-bold my-8 text-center text-green-900">
        COLLECTION
      </h1>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 w-full">
        {products.map((product, index) => {
          const [ref, visible] = useFadeOnScroll(index * 150); // delay tiap item 150ms

          return (
            <div
              key={product.id}
              ref={ref}
              className={`bg-white shadow-md p-4 border border-gray-200 transform transition-all duration-700 ease-out ${
                visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
              }`}
            >
              <img
                src={product.image}
                alt={product.name}
                className="mb-4 h-56 w-full object-cover rounded"
              />
              <h2 className="text-lg font-semibold text-gray-800">
                {product.name}
              </h2>
              <p className="text-green-600 font-bold">{product.price}</p>
              <button
                onClick={() => setSelectedProduct(product)}
                className="mt-3 inline-block bg-green-800 text-white px-4 py-2 text-sm hover:bg-green-700"
              >
                Detail
              </button>
            </div>
          );
        })}
      </div>

      {/* Modal Detail */}
      {selectedProduct && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white w-[800px] rounded-lg shadow-lg p-6 flex">
            <img
              src={selectedProduct.image}
              alt={selectedProduct.name}
              className="w-1/2 h-auto object-cover rounded"
            />
            <div className="w-1/2 pl-6 flex flex-col">
              <h2 className="text-2xl font-bold mb-2">{selectedProduct.name}</h2>
              <p className="text-green-600 font-bold mb-2">{selectedProduct.price}</p>
              <p className="text-gray-700 mb-4">{selectedProduct.description}</p>
              <p className="text-yellow-500 mb-4">⭐⭐⭐⭐⭐</p>

              <div className="flex items-center gap-3 mb-4">
                <label className="font-medium">Quantity:</label>
                <input
                  type="number"
                  min="1"
                  value={quantity}
                  onChange={(e) => setQuantity(parseInt(e.target.value))}
                  className="w-20 border rounded p-2 text-center"
                />
              </div>

              <p className="text-lg font-bold mb-4">
                Total: Rp{" "}
                {(
                  parseInt(selectedProduct.price.replace(/[^0-9]/g, "")) *
                  quantity
                ).toLocaleString("id-ID")}
              </p>

              <button
                onClick={handleAddToCart}
                className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
              >
                Add to Cart
              </button>
              <button
                onClick={() => setSelectedProduct(null)}
                className="mt-3 text-gray-600 hover:underline"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
