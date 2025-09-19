import React, { useState } from 'react'
import PalletCard from './PalletCard'
import ProgressBar from './progressbar/ProgressBar'
import ColorPalletControl from './ColorPalletControl';

export default function ColorPallet({ cards }) {  
  return (
    <div className='flex flex-col gap-3'>
      {cards.map((card) => (
        <ColorPalletControl card={card} key={card.id} />
      ))}
    </div>
  )
}