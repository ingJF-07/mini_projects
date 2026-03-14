import Link from 'next/link'
import React from 'react'

function TopBanner() {
  return (
    <div className='bg-[#00363e] text-center p-5'>
        <ul className='flex justify-center gap-10 text-white'>
            <li>Cx Trends 2024</li>
            <li> abismo azul</li>
            <li> <Link href="#" className='underline'>reporte</Link></li>
        </ul>
    </div>
  )
}

export default TopBanner