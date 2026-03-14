import Link from 'next/link'
import React from 'react'

const SubBanner = () => {
    return (
<section className="bg-[#17494c]">

  <nav 
    className="flex justify-end  text-sm text-white max-w-4xl mx-auto"
    aria-label="secondary navigation" 
  >
    
    <ul className="flex items-center gap-6 py-2">
      <li>
        <Link href="#">Sign in</Link>
      </li>

      <li>
        <Link href="#">Product Support</Link>
      </li>

      <li>
        <Link href="#">Company</Link>
      </li>

      <li>
        <Link href="#">Contact us</Link>
      </li>

      <li>
        <Link href="#">English</Link>
      </li>
    </ul>

  </nav>

</section>
    )
}

export default SubBanner