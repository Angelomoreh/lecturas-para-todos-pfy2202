import { configureStore } from '@reduxjs/toolkit'
import bibliotecaReducer from './bibliotecaSlice'
import filtrosReducer from './filtrosSlice'

export const crearStore = () => configureStore({
  reducer: { biblioteca: bibliotecaReducer, filtros: filtrosReducer },
})
