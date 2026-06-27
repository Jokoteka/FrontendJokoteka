import { use, useEffect, useState } from "react";
import useTrafficLight, { colors } from "../customHook/useTrafficLight";


export const TraficLightWithEffectWithHook = () => {
    const {ligth, countDown, handleColorChange } = useTrafficLight();
  
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-gray-900 to-slate-800 flex items-center justify-center p-4">
      <div className="flex flex-col items-center space-y-8">
        <div>Countdown {countDown}</div>
        <div className="w-64 bg-gray-700 rounded-full h-2 overflow-hidden">
  <div
    className="h-full bg-red-600 transition-all duration-1000 ease-linear"
    style={{ width: `${(countDown / 2) * 100}%` }}
  />
</div>
        <div className={`w-32 h-32 ${ligth == 'red'? colors[ligth]: 'bg-gray-500'} rounded-full`}></div>
        <div className={`w-32 h-32 ${ligth == 'yelow'? colors[ligth]: 'bg-gray-500'} rounded-full`}></div>
        <div className={`w-32 h-32 ${ligth == 'green'? colors[ligth]: 'bg-gray-500'} rounded-full`}></div>

        {/* Botón para cambiar el estado de la luz */}
        <div className="flex gap-2">
          <button
          onClick={()=>{handleColorChange('red')}}
            className="bg-red-500 text-white px-4 py-2 rounded-md cursor-pointer">
            Rojo
          </button>
          <button
          onClick={()=>{handleColorChange('yelow')}}
            className="bg-yellow-500 text-white px-4 py-2 rounded-md cursor-pointer">
            Amarillo
          </button>
          <button
            onClick={()=>{handleColorChange('green')}}
            className="bg-green-500 text-white px-4 py-2 rounded-md cursor-pointer">
            Verde
          </button>
        </div>
      </div>
    </div>
  );
};