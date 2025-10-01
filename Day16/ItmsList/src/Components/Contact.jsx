import React from 'react'

const Contact = () => {
  return (
    <div className='flex items-center justify-center  h-[70vh]'>
         
    <div className='flex flex-col gap-4 text-center p-8 rounded-2xl max-w-3xl shadow-lg bg-green-200 '>
      <h2 className="text-2xl font-bold text-green-700 mb-6 text-center">Contact Us</h2>
        <span>
            📞 <strong>Mobile:</strong> 8302783900
        </span>

        <span>
            📧 <strong>Email:</strong> sstymrj@gmail.com
        </span>

        <span>
            📸 <strong>Instagram:</strong> satyamgupta2_
          </span>
    </div>
    </div>
  )
}

export default Contact

