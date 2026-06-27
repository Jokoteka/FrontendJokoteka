import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import HooksApp from './hooksApp/HooksApp'
import { PokemonApp } from './Pokemon/PokemonApp'
import FocusScreen from './Pokemon/FocusScreen'
import { TasksApp } from './05-UseReducerCurso/TaskApp'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <TasksApp/>
  </StrictMode>,
)
