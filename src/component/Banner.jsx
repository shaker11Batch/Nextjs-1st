import Image from 'next/image';
import React from 'react';
import photo1 from "../../public/photo1.jpg"

const Banner = () => {
    return (
        <div className='flex justify-center items-center  gap-6 mt-60'>
            <div className='flex-1'>
                <h1 className='font-bold text-4xl mb-4'>Lorem ipsum dolor sit amet.</h1>
                <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Vel ea iure ipsum saepe eum reiciendis harum atque? Natus porro nesciunt voluptate iste rem repellendus a dolorem soluta, ipsa ea doloribus.</p>
            </div>
            <div className='flex-1 rounded-2xl'>
                <Image src={photo1} alt="" width={600} height={400} className='rounded-2xl'/>
            </div>
        </div>
    );
};

export default Banner;