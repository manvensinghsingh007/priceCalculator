import React, { useContext } from 'react'
import './slide.css'
import { Context } from '../ContextFunction'

function SlideButton({price,method,idx,currCost}) {

  const {legend} = useContext(Context)
  const currLegendKey = currCost/price*100;
  const keys = Object.keys(legend);
  const currLegendIndex = keys.indexOf(""+currLegendKey)
  const wid = currLegendKey===0?20:currLegendKey;

  // Use CSS variables for progress bar colors; fallback for zero state
  const barColor = currLegendKey === 0
    ? 'var(--theme-text-muted)'
    : currLegendKey === 40
      ? 'var(--theme-accent)'
      : currLegendKey === 65
        ? 'var(--theme-accent-warm)'
        : 'var(--theme-accent-hot)';

  const handleAdd = () =>{
    if (currLegendKey === 100) return
    const nextKey = keys[currLegendIndex+1];
    method(nextKey/100*price,idx)
  }

  const handleSub = () =>{
    if (currLegendKey === 0) return
    const prevKey = keys[currLegendIndex-1];
    method(prevKey/100*price,idx)
  }

  return (
    <div className='container'>
        <button onClick={handleSub} className='sub'>-</button>
         <div className='progress-bar' style={{width:`${wid}%`, backgroundColor: barColor}}>
            <span className='legend' style={wid===20 ? {color:'var(--theme-text-muted)'}:{}}>{legend[currLegendKey]}</span>
         </div>
         <button onClick={handleAdd} className="plus">+</button>
    </div>
  )
}

export default SlideButton
