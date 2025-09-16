import React from 'react'

const Contact = () => {
  return (
    <section className='bg-gray-700'>
      <div className='py-8 lg:py-16 px-4 mx-auto max-w-screen-md'>
        
        <h2 className='mb-4 text-4xl text-white font-extrabold text-center '>Contactame</h2>
        
        <form action="#" className='space-y-8'>

            <div>
                <label htmlFor="email" className='block mb-2 text-sm font-medium text-blue-500'>Su correo electronico</label>
                <input type="email" placeholder="correo@gmail.com" className='bg-gray-700 border border-gray-500 text-white text-sm rounded-lg block w-full p-2.5' />
            </div>
            
            <div>
                <label htmlFor="asunto" className='block mb-2 text-sm font-medium text-blue-500'>Asunto</label>
                <input type="text" placeholder="Su asunto" className='bg-gray-700 border border-gray-500 text-white text-sm rounded-lg block w-full p-2.5'/>
            </div>
           
            <div>
                <label htmlFor="mensaje" className='block mb-2 text-sm font-medium text-blue-500'>Su mensaje</label>
                <textarea rows="6" placeholder="Escriba su mensaje" className='bg-gray-700 border border-gray-500 text-white text-sm rounded-lg block w-full p-2.5'/>
            </div>

            <button className=' text-center text-white text-sm font-medium mt-16 border border-blue-500 h-10 w-28 rounded-lg bg-blue-500 transition-all hover:bg-blue-700 '>
                Enviar mensaje
            </button>

        </form>
     
      </div>
    </section>
  )
}

export default Contact
