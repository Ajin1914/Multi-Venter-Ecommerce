function Markiting() {
  return (
    <div className="flex flex-col md:flex-row w-full justify-between items-center p-4 bg-black md:bg-transparent gap-4">

      {/* LEFT SIDE */}
      <div className=" p-4 w-full md:w-1/2 text-center md:text-left">
        <h1 className="animate-[up_0.8s_ease-out]  text-2xl md:text-4xl font-bold text-green-500">
  We provide the best live fish experience
</h1>
      </div>

      {/* RIGHT SIDE */}
      <div className=" p-4 w-full md:w-1/2 text-center md:text-right">
        <h1 className="animate-[drop_0.8s_ease-out] text-xl text-green-800 font-bold">
  || Bringing colorful, healthy aquarium fish straight to your home
</h1>
      </div>

    </div>
  );
}

export default Markiting;