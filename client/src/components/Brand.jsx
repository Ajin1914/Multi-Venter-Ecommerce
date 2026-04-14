import { useState, useEffect } from "react"

import { motion } from "framer-motion"

export default function Brand() {
  const images = [
    "https://t3.ftcdn.net/jpg/12/23/90/46/360_F_1223904613_svu7eqNLvBUWLkmVefa66lCJfdWmTFf3.jpg",
    "https://m.media-amazon.com/images/I/61-tesw04EL._AC_UF1000,1000_QL80_.jpg",
    "https://aquariumproductsindia.in/cdn/shop/articles/YouTube_Thumbnail_-_Keep_Your_Fish_Safe_in_Hot_Weather_169953c6-7b07-453e-8e71-ecbcf3f3070d.png?v=1774199897&width=533",
    "https://images-wixmp-ed30a86b8c4ca887773594c2.wixmp.com/f/37817d49-a5a5-4ae6-9128-16049f4d1f18/dfm25sc-bc80bd60-fc74-4802-a6ce-400a23533950.png/v1/fill/w_1263,h_632/tom_and_jerry__2023_present__fanmade__by_tomthedeviant2_dfm25sc-pre.png?token=eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJzdWIiOiJ1cm46YXBwOjdlMGQxODg5ODIyNjQzNzNhNWYwZDQxNWVhMGQyNmUwIiwiaXNzIjoidXJuOmFwcDo3ZTBkMTg4OTgyMjY0MzczYTVmMGQ0MTVlYTBkMjZlMCIsIm9iaiI6W1t7ImhlaWdodCI6Ijw9NjQxIiwicGF0aCI6Ii9mLzM3ODE3ZDQ5LWE1YTUtNGFlNi05MTI4LTE2MDQ5ZjRkMWYxOC9kZm0yNXNjLWJjODBiZDYwLWZjNzQtNDgwMi1hNmNlLTQwMGEyMzUzMzk1MC5wbmciLCJ3aWR0aCI6Ijw9MTI4MCJ9XV0sImF1ZCI6WyJ1cm46c2VydmljZTppbWFnZS5vcGVyYXRpb25zIl19.fyWKEIkT4kq3YhWZ6c89X6euVMDG-PXjgnYVvDqrj2c"
  ];

  const [index, setIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % images.length);
    }, 2000); // 2 seconds

    return () => clearInterval(interval);
  }, []);

  const texts = [
    "GET LIVE FISH DELIVERED TO YOUR DOORSTEP",
    "ORDER LIVE FISH ONLINE",
    "BUY LIVE FISH WITH FAST & SAFE DELIVERY"
  ];
  const [textIndex, setTextIndex] = useState(0);
  const [displayedText, setDisplayedText] = useState("");

  useEffect(() => {
    let i = 0;
    let currentText = texts[textIndex];

    const interval = setInterval(() => {
      setDisplayedText(currentText.slice(0, i));
      i++;

      if (i > currentText.length) {
        clearInterval(interval);

        // move to next sentence after delay
        setTimeout(() => {
          setTextIndex((prev) => (prev + 1) % texts.length);
        }, 1000);
      }
    }, 50);

    return () => clearInterval(interval);
  }, [textIndex]);

  return (
    <>
      <div className="flex flex-col lg:flex-row justify-evenly items-center gap-5  p-4 bg-black md:bg-transparent">

        <div className="order-1 lg:order-2  flex flex-col items-center justify-center text-center pt-2 px-4">
          < h1 className="text-2xl sm:text-3xl md:text-5xl font-bold text-lime-300 animate-[drop_0.8s_ease-out]">
            TOM_JERRY_GUPPY
          </h1>

          <h2 className="mt-4 font-bold text-gray-600 text-sm sm:text-base md:text-lg min-h-[40px]">
            {displayedText}
            <span className="animate-pulse">|</span>
          </h2>

          <button className="mt-6 px-6 py-2 bg-lime-300 text-white rounded-full hover:bg-cyan-600 transition">
            Order Now
          </button>
        </div>

       <div className="w-full max-w-[900px] mx-auto h-[250px] sm:h-[300px] md:h-[350px] lg:h-[400px] xl:h-[450px] 2xl:h-[500px]  rounded-lg overflow-hidden">

  <div
    className="order-2 lg:order-1 flex h-full transition-transform duration-700 ease-in-out"
    style={{
      transform: `translateX(-${index * 100}%)`,
    }}
  >
    {images.map((img, i) => (
      <img
        key={i}
        src={img}
        alt="Aquarium"
        className="w-full h-full flex-shrink-0 object-contain"
      />
    ))}
  </div>

</div>

      </div>
    </>
  )
}