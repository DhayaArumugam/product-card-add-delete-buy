function ProductCard({ item, increase, decrease, count, addToCart }) {
  return (
    <div className=" bg-white-100 rounded-xl p-4 flex flex-col items-center shadow-md 
                    hover:shadow-xl transform hover:-translate-y-2 transition w-full max-w-sm">

      <img
        src={item.image}
        alt={item.name}
        className="w-40 h-40 object-contain mb-3 hover:scale-110 transition"
      />

      <h2 className="text-lg font-semibold text-gray-800">{item.name}</h2>
      <p className="text-orange-600 font-bold">₹{item.price}</p>

      <div className="flex items-center gap-3 my-3">
        <button
          onClick={() => decrease(item.id)}
          className="bg-sky-300 px-3 py-1 rounded hover:bg-sky-400 active:scale-95"
        >
          -
        </button>

        <span className="font-bold">{count}</span>

        <button
          onClick={() => increase(item.id)}
          className="bg-sky-300 px-3 py-1 rounded hover:bg-sky-400 active:scale-95"
        >
          +
        </button>
      </div>

      <button
        onClick={() => addToCart(item, count)}
        className="bg-red-400 w-full py-2 rounded-lg text-white font-bold 
                   hover:bg-red-500 hover:scale-105 transition"
      >
        Add to Cart
      </button>
    </div>
  );
}

export default ProductCard;