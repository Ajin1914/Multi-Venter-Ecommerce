export default function Product() {
    return (
        <div className="min-h-screen bg-gray-50 p-6">

            <div className="flex flex-col gap-6">

                {/* Product Card */}
                <div className="border rounded-xl shadow-md bg-white h-20 flex items-start justify-start p-4">

  <input
    type="text"
    placeholder="Search products..."
    className="w-full sm:w-1/2 md:w-1/3 px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-400"
  />

</div>
               {/* {four box} */}
                <div className="  border rounded-xl shadow-md bg-white  flex items-center justify-center">

  <div className="flex min-h-screen gap-4">
    
    <div className="  w-50 h-50 bg-gray-200 rounded-lg flex items-center justify-center">
      1
    </div>

    <div className="w-50 h-50 bg-gray-200 rounded-lg flex items-center justify-center">
      2
    </div>

    <div className="w-50 h-50 bg-gray-200 rounded-lg flex items-center justify-center">
      3
    </div>

    <div className="w-50 h-50 bg-gray-200 rounded-lg flex items-center justify-center">
      4
    </div>

  </div>

</div>

                <div className="border rounded-xl shadow-md bg-white h-64 flex items-center justify-center">
                    Product 3
                </div>

                

                

                

            </div>

        </div>
    );
}