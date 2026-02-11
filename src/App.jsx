import React, { useEffect, useState } from 'react'



const App = () => {


//state ke liye
const [products, setProducts] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemPerPage] = useState(4);

   // API call
  useEffect(() => {
    fetch("https://dummyjson.com/products?limit=100")
      .then(res => res.json())
      .then(data => {
        setProducts(data.products);
      });
  }, []);
  //pagination ka calculate
  const totalPages = Math.ceil(products.length / itemsPerPage);
  const startIndex = (currentPage-1) * itemsPerPage;
  const currentitems = products.slice(
    startIndex, startIndex + itemsPerPage
  );




  return (
    <div className='min-h-screen bg-linear-to-br from-indigo-600 to-pink-500 p-6'>
      {/* {heading text} */}
      <h1 className='text-3xl font-bold text-white text-center mb-6'>
        Product Pagination
      </h1>
      {/* {dropdown} */}
      <div className='flex justify-center mb-6'>
        <select
        value={itemsPerPage}
        onChange={(e) =>{
          setItemPerPage(Number(e.target.value));
          setCurrentPage(1);
        }}
         className='px-3 py-2 rounded-md' >
          <option value={4}>4 page</option>
           <option value={8}>8 page</option>

        </select>
      </div>
      {/* {products card grid lay} */}
      <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6'>
        {currentitems.map((product) =>(
          <div
          key={product.id}
          className='bg-white rounded-xl shadow-lg hover:scale-105 transition duration-300'
          >
            <img
            src = {product.thumbnail}
            alt = {product.title}
            className = "w-full h-48 object-cover rounded-t-xl"
            />
            <div className='p-4 text-center'>
              <h2 className='font-semibold text-lg'>
                {product.title}
              </h2>
              <p className='text-pink-600 font-bold'>
                 ₹{product.price}
              </p>
              <button className='mt-3 w-full bg-indigo-500 text-white py-2 rounded-lg hover:bg-indigo-600'>
                Add to Cart
              </button>

            </div>



          </div>
        ))}


      </div>


      {/* {pagination button} */}

      <div className='flex justify-center items-center gap-2 mt-8'>
        {/* prev butn */}
        <button
        disabled = {currentPage === 1}
        onClick={() => setCurrentPage(currentPage -1)}
        className='px-4 py-2 rounded bg-white disabled:opacity-50'>

          prev

        </button>
        {/* page num btn */}

        {[...Array(totalPages)].map((_, index) => (

          <button
          key={index}
          onClick={() => setCurrentPage(index +1)}
          className = {`px-4 py-2 rounded ${
            currentPage === index + 1
            ? "bg-black text-white" : "bg-white"
          }`}>

            {index + 1}

          </button>
        ))}


        {/* next btn */}

        <button
        disabled = {currentPage === totalPages}
        onClick={() => setCurrentPage(currentPage + 1)}

         className="px-4 py-2 rounded bg-white disabled:opacity-50">
          Next
         </button>

      </div>

    </div>
  )
}

export default App
