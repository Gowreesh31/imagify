import React, { useState } from 'react'
import { assets } from '../assets/assets'
import {motion} from "motion/react"
import { useContext } from 'react'
import { AppContext } from '../context/AppContext'

const Result = () => {
    const [image, setImage] = useState(assets.sample_img_1)
    const [isImageLoaded,setisImageLoaded]=useState(false)
    const [loading,setLoading]=useState(false)
    const [input,setInput]=useState('')

    const {generateImage} = useContext(AppContext)

    const onSubmitHandler = async (e) =>{
      e.preventDefault()
      setLoading(true)
      if(input){
        const image = await generateImage(input)
        if(image){
          setisImageLoaded(true)
          setImage(image)
        }
      }
      setLoading(false)
    }

    return (
    <div className="min-h-screen flex flex-col justify-start items-center px-4 pt-10">
      {/* Image + progress bar */}
      <div className="flex flex-col items-center gap-4">
        <div className="relative">
          <img
            src={image}
            alt=""
            className="max-w-sm rounded-md"
          />
          <span className={`absolute bottom-0 left-0 h-[2px] bg-blue-500 ${loading ? 'w-full transition-all duration-[10s]' : 'w-0'}`} />
        </div>

        <p className={!loading ? 'hidden' : ''}>Loading.....</p>
      </div>

      {/* Rounded input + rounded button */}
      <motion.form 
      initial={{opacity:0.2,y:100}}
      transition={{duration:1}}
      whileInView={{opacity:1,y:0}}
      viewport={{once:true}}
      onSubmit={onSubmitHandler}  className="w-full flex justify-center mt-20">
{!isImageLoaded &&
        <div className="flex w-full max-w-2xl bg-[#5A5A5A] rounded-full overflow-hidden">
          <input
            onChange={e => setInput(e.target.value)} value={input}
            type="text"
            placeholder="Describe what you want to generate"
            className="flex-grow bg-[#5A5A5A] text-white outline-none px-6 py-3 text-base placeholder-gray-300"
          />
          <button
            type="submit"
            className="bg-black text-white w-[140px] py-3 text-base font-semibold rounded-full"
          >
            Generate
          </button>
        </div>}
      </motion.form>

      {/* Generate Another + Download buttons BELOW */}
      {isImageLoaded &&
      <div className="flex gap-4 flex-wrap justify-center text-sm mt-8">
        <p onClick={()=>{setisImageLoaded(false)}}
        className="bg-transparent border border-zinc-900 text-black px-8 py-3 rounded-full cursor-pointer">
          Generate Another
        </p>
        <a
          href={image}
          download
          className="bg-zinc-900 text-white px-10 py-3 rounded-full cursor-pointer"
        >
          Download
        </a>
      </div>}
    </div>
  )
}

export default Result
