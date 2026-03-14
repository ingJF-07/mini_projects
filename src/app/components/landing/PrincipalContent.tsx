
import React from 'react'

const PrincipalContent = () => {
  return (
    <div className='bg-[#17494c]'>
      <main className="flex gap-20 justify-between max-w-4xl  mx-auto text-white py-20 items-center"      >

        {/**  Elemnto de la derecha */}
        <div className='w-1/2' >
          <h2 className='text-6xl font-bold leading-[1.4]'>
            <span className='text-[#cc9fb6]'>
              Champions
            </span>
            <br /> <span className='text-[#fed6aa]'> of </span> <span className='text-[#00a655] border-b-4 border-white'> costomer </span>  <br /> <span className='text-[#31aabd] border-b-4 border-white'> service </span> 
          </h2>
        </div>

        {/**  Elemnto de la izquierda */}



        <div className='w-1/2'>
          <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit.
            Deleniti consequatur quia magnam delectus, earum eos nihil?
            Voluptatem, magni at soluta .</p>
          <div className='flex mt-5 gap-5'>
            <button className="bg-[#e4f0d3] p-3 text-[#00363e] font-medium "> Free trial </button>
            <button className='border-2 border-white p-3'>View demo</button>
          </div>

        </div>

      </main>
    </div>
  )
}

export default PrincipalContent