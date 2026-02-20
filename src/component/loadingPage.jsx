import '../App.css';
import MyPhoto from '../assets/myLogo.webp'

export default function loadingPage(){
    return(
        <>
            <section className='w-full h-screen bg-black/80 fixed top-0 z-50 hideLoadingPage'>
                <div className='w-full h-screen grid lg:grid-cols-3 md:grid-cols-3 sm:grid-cols-1'>
                    <div></div>
                    <div className='w-full flex flex-col justify-center p-2'>
                        <div className='animateScale'>
                            <img src={MyPhoto} alt="webp" className='border-4 border-white rounded-full  animate' />
                        </div>
                    </div>
                    <div></div>
                </div>
            </section>
        </>
    )
}