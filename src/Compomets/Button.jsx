import React from 'react'

const Button = ({btnTxt}) => {
  return (
    <button className={'bg-teal-600 px-3 py-2 rounded-2xl text-white'}>{btnTxt}</button>
  )
}

export default Button