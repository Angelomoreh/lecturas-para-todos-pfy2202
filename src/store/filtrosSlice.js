import { createSlice } from '@reduxjs/toolkit'

const filtrosSlice = createSlice({
  name: 'filtros',
  initialState: { genero: 'Todos', busqueda: '' },
  reducers: {
    cambiarGenero: (state, action) => { state.genero = action.payload },
    cambiarBusqueda: (state, action) => { state.busqueda = action.payload },
    limpiarFiltros: state => { state.genero = 'Todos'; state.busqueda = '' },
  },
})

export const { cambiarGenero, cambiarBusqueda, limpiarFiltros } = filtrosSlice.actions
export default filtrosSlice.reducer
