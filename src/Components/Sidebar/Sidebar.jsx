import React, { useState } from 'react'
import { assets } from '../../assets/assets'

const Sidebar = () => {

    const [extended, setExtended] = useState(false);

    return (
        <div className='inline-flex min-h-100vh flex-col justify-between bg-[#f0f4f9]'>
            <div className='gap-3 flex flex-col '>
                <img onClick={()=>setExtended(prev=>!prev)} className='w-5 block ml-6 mt-4 mb-3 cursor-pointer ' src={assets.menu_icon} alt="" />
                <div className="mt-2 inline-flex items-center gap-3 p-3 m-3 bg-[#e6eaf1] rounded-2xl font-medium color-grey cursor-pointer">
                    <img className='w-3' src={assets.plus_icon} alt="" />
                    {extended ? <p>New Chat</p> : null}
                </div>
                {extended ?
                    <div className="flex flex-col ">
                        <p className='mt-2 font-medium ml-3 mb-2'>Recent</p>
                        <div className="flex items-start gap-2 p-2 pr-12 rounded-2xl cursor-pointer hover:bg-[#e2e6ab]">
                            <img className='w-5' src={assets.message_icon} alt="" />
                            
                        </div>
                    </div> : null
                }

            </div>
            <div className="flex flex-col gap-5 p-4 ">
                <div className='hover:bg-[#e2e6ab] cursor-pointer'>
                    <img className='w-5' src={assets.question_icon} alt="" />
                    {extended?<p>Help</p>:null}
                </div>
                <div className='hover:bg-[#e2e6ab] cursor-pointer'>
                    <img className='w-5' src={assets.history_icon} alt="" />
                    {extended?<p>Activity</p>:null}
                </div>
                <div className='hover:bg-[#e2e6ab] cursor-pointer'>
                    <img className='w-5' src={assets.send_icon} alt="" />
                    {extended?<p>Settings</p>:null}
                </div>
            </div>
        </div>
    )
}

export default Sidebar