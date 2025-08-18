import React from 'react'

const Ptag = ({children,className}) => {
  return (
    <p className={className}> 
        {children}
    </p>
  )
}

export default Ptag