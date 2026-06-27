import React from 'react'
import { TrafficLight } from './components/TrafficLight'
import { TrafficLightWithEffect } from './useState/TraficLightWithEffect'
import { TraficLightWithEffectWithHook } from './useState/TraficLightWithEffectWithHook'

const HooksApp = () => {
  return (
    <div className='bg-gradient'>
      <h1 className='text-4xl'>Hola mundo</h1>
      <TraficLightWithEffectWithHook/>
    </div>
  )
}

export default HooksApp
