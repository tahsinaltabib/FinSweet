import React from 'react'
import H3tag from './H3tag';
import Ptag from './Ptag';

const HomeWorkCard = ({src,title,pera}) => {
  return (
    <div className='pb-[45px]'>
        <img src={src}/>
        <H3tag className='pt-[16px] pb-[6px] font-poppins text-[32px] font-medium'>{title}</H3tag>
        <Ptag className='font-poppins headin-card-pera w-[296px]'>{pera}</Ptag>
    </div>
  )
}

export default HomeWorkCard