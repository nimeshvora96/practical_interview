import { createSlice, type PayloadAction } from "@reduxjs/toolkit"
import type { User } from "../types"

interface AuthState {
  user: User | null
  token: string | null
  isAuthenticated: boolean
}

const initialState: AuthState = {
  user: null,
  token: null,
  isAuthenticated: false,
}

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    setCredentials: (state, action: PayloadAction<User>) => {
      state.user = action.payload
      state.token = action.payload.token
      state.isAuthenticated = true

      // Store token in localStorage
      if (typeof window !== "undefined") {
        localStorage.setItem("token", action.payload.token)
      }
    },
    logout: (state) => {
      state.user = null
      state.token = null
      state.isAuthenticated = false

      // Remove token from localStorage
      if (typeof window !== "undefined") {
        localStorage.removeItem("token")
      }
    },
    rehydrateAuth: (state) => {
      // Rehydrate auth state from localStorage
      if (typeof window !== "undefined") {
        const token = localStorage.getItem("token")
        if (token) {
          state.token = token
          state.isAuthenticated = true
        }
      }
    },
  },
})

export const { setCredentials, logout, rehydrateAuth } = authSlice.actions
export default authSlice.reducer
