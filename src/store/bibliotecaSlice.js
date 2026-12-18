import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'
import { obtenerLibros, obtenerPrestamos, obtenerUsuarios } from '../api/biblioteca'

export const cargarBiblioteca = createAsyncThunk('biblioteca/cargar', async () => {
  const [libros, usuarios, prestamos] = await Promise.all([
    obtenerLibros(), obtenerUsuarios(), obtenerPrestamos(),
  ])
  return { libros, usuarios, prestamos }
})

const bibliotecaSlice = createSlice({
  name: 'biblioteca',
  initialState: { libros: [], usuarios: [], prestamos: [], estado: 'sin-cargar', error: '' },
  reducers: {},
  extraReducers: builder => builder
    .addCase(cargarBiblioteca.pending, state => { state.estado = 'cargando'; state.error = '' })
    .addCase(cargarBiblioteca.fulfilled, (state, action) => {
      state.estado = 'listo'
      state.libros = action.payload.libros
      state.usuarios = action.payload.usuarios
      state.prestamos = action.payload.prestamos
    })
    .addCase(cargarBiblioteca.rejected, (state, action) => {
      state.estado = 'error'
      state.error = action.error.message || 'No se pudieron cargar los datos.'
    }),
})

export default bibliotecaSlice.reducer
