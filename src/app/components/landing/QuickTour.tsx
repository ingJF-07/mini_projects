import Image from 'next/image'
import React from 'react'
import Green from "@/assets/images/image.jpg"


const QuickTour = () => {
    return (
        <section className='bg-[#e4f0d3]'>

            <div className="  max-w-4xl  mx-auto text-center  py-20 " >
             <h3 className='text-[#03363e] text-4xl font-bold mb-5'>Take a quick tour</h3>
             <p className='text-[#03363e] text-sm max-w-2xl mx-auto '>Lorem ipsum dolor sit amet consectetur adipisicing elit. Corporis quas laborum est aliquam assumenda at accusantium veniam dolorum fuga, quidem necessitatibus ipsum provident mollitia, omnis nisi officiis. Delectus, omnis dignissimos?
             Sapiente fuga totam mollitia libero earum aliquam modi repellendus debitis expedita accusamus! Perspiciatis, voluptatem, quo dolorem explicabo iste earum accusantium veniam illo eos corporis eligendi enim laboriosam. Nostrum, molestias a?
            </p>                
            <Image className='mx-auto my-16' src={Green} alt='Green' width={500} height={500}/>
           

                </div>

        </section>
    )


}

export default QuickTour