"use client"

import type React from "react"

import { useRef, useEffect, useState } from "react"
import { Provider } from "react-redux"
import { makeStore, type AppStore } from "./store"
import { rehydrateAuth } from "./features/authSlice"

export default function StoreProvider({
  children,
}: {
  children: React.ReactNode
}) {
  const storeRef = useRef<AppStore>()
  const [isHydrated, setIsHydrated] = useState(false)

  if (!storeRef.current) {
    storeRef.current = makeStore()
  }

  useEffect(() => {
    // Only run on client side
    if (storeRef.current && typeof window !== 'undefined') {
      try {
        const savedAuth = localStorage.getItem('authState');
        const authState = savedAuth ? JSON.parse(savedAuth) : null;
        storeRef.current.dispatch(rehydrateAuth(authState));
      } catch (error) {
        console.error('Failed to rehydrate auth state:', error);
        storeRef.current.dispatch(rehydrateAuth(null));
      } finally {
        setIsHydrated(true)
      }
    }
  }, []);

  // Prevent hydration mismatch by waiting for client-side hydration
  if (!isHydrated) {
    return <Provider store={storeRef.current}>{children}</Provider>
  }

  return <Provider store={storeRef.current}>{children}</Provider>
}