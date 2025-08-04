import React from 'react'
import { assets } from '../assets/assets'

const AppDownload = () => {
  return (
    <div className='font-semibold flex flex-col items-center text-center mt-10 p-4 sm:p-8 md:p-12 text-2xl sm:text-3xl md:text-4xl' id='app-download'>
        <p className='mb-5'>For better Experience Download <br />Phuket App</p>
        <div className='flex flex-col sm:flex-row mt-6 sm:mt-10 gap-6 sm:gap-10 justify-center mb-5'>
            <img src={assets.play_store} alt="Play Store" className='w-40 sm:w-48 md:w-56 cursor-pointer hover:scale-110 transition'/>
            <img src={assets.app_store} alt="App Store" className='w-40 sm:w-48 md:w-56 cursor-pointer hover:scale-110 transition'/>
        </div>
    </div>
  )
}

export default AppDownload