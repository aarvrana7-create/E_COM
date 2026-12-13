import { Loader } from 'lucide-react'

export default function CallBackPage(){
    return(
        <>
        <div className='bg-gray-950 min-h-screen flex justify-center p-8'>
            <div className='flex col justify-center w-full max-w-sm bg-blue-950/30 rounded-2xl '>
            <Loader className='size-12 sm:size-18 md:24 lg:28 relative top-24 animate-spin shadow-[0_0_12px] shadow-blue-700 text-blue-800/60' />

            </div>
        </div>
            
        </>
    )
}