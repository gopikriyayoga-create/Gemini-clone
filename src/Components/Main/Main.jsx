import React, { useContext } from 'react'
import { assets } from '../../assets/assets'
import { Context } from '../../Context/Context'

const Main = () => {

          const {onSent,recentPrompt,showResult,loading,resultData,setInput,input} = useContext(Context);
 

  return (

    <div className='flex-1 min-h-100vh pb-3 relative'>
        <div className='flex items-center justify-between text-2xl p-5 text-[#585858]'>
            <p>Gemini</p>
            <img className='w-10 rounded-3xl' src={assets.user_icon} alt="" />
        </div>
        <div className='max-w-225 m-auto'>
            <div className='m-12 text-5xl text-[#c4c7c5] p-5'>
                <p><span className='bg-linear-to-r from-[#4b90ff] to-[#ff5546] bg-clip-text text-transparent'>Hello, Ishan.</span></p>
                <p>How can I help today?</p>
            </div>
            <div className='grid grid-flow-col gap-4 p-5'>
                <div className='h-50 p-4 bg-[#f0f4f9] rounded-2xl relative cursor-pointer hover:bg-[#dfe4ed]' >
                    <p className='text-[#585858] text-2xl'>Suggest beautiful places to see on upcoming road trips</p>
                    <img className='w-10 p-1 absolute bg-white rounded-2xl bottom-2 right-2' src={assets.compass_icon} alt="" />
                </div>
                <div className='h-50 p-4 bg-[#f0f4f9] rounded-2xl relative cursor-pointer  hover:bg-[#dfe4ed]'>
                    <p className='text-[#585858] text-2xl'>Briefly summerize this concepts urban planning</p>
                    <img className='w-10 p-1 absolute bg-white rounded-2xl bottom-2 right-2' src={assets.bulb_icon} alt="" />
                </div>
                <div className='h-50 p-4 bg-[#f0f4f9] rounded-2xl relative cursor-pointer  hover:bg-[#dfe4ed]'>
                    <p className='text-[#585858] text-2xl'>Brainstorm team bonding activities for our work retreat</p>
                    <img className='w-10 p-1 absolute bg-white rounded-2xl bottom-2 right-2' src={assets.message_icon} alt="" />
                </div>
                <div className='h-50 p-4 bg-[#f0f4f9] rounded-2xl relative cursor-pointer  hover:bg-[#dfe4ed]'>
                    <p className='text-[#585858] text-2xl'>Improve the readability of the following code</p>
                    <img className='w-10 p-1 absolute bg-white rounded-2xl bottom-2 right-2' src={assets.code_icon} alt="" />
                </div>
            </div>
            <div className='absolute bottom-0 w-full max-w-225 m-auto pr-4 pl-5'>
                <div className='flex items-center justify-between gap-5 bg-[#f0f4f9] pt-2 pb-2 pr-4 pl-5 rounded-2xl'>
                    <input onChange={(e)=>setInput(e.target.value)} value={input} className='flex-1 bg-transparent border-0  outline-0 p-2 text-xl' type="text" placeholder='Enter Prompt here' />
                    <div className='flex gap-2'>
                        <img className='w-6 cursor-pointer' src={assets.gallery_icon} alt="" />
                        <img className='w-6 cursor-pointer' src={assets.mic_icon} alt="" />
                        <img onClick={()=>onSent()} className='w-6 cursor-pointer' src={assets.send_icon} alt="" />
                    </div>
                </div>
                <p className='text-xl m-auto text-center'>
                    Gemini may display inaccurate info, including about people, so double-cheak its responces. Your privacy and Gemini Apps
                </p>
            </div>
        </div>
    </div>
  )
}

export default Main


// AIzaSyBgimjMpKujPT5P-Rk-u7NR4aushsFabP0