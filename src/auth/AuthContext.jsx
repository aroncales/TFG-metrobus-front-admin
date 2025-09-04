import React, { createContext, useContext, useEffect, useState } from 'react'
import { isLoggedIn, login as doLogin, logout as doLogout, getUser } from '../api/client.js'

const Ctx = createContext({ logged: false, user: null, login: async () => {}, logout: () => {} })

export function AuthProvider({ children }) {
  const [logged, setLogged] = useState(isLoggedIn())
  const [user, setUser] = useState(getUser())

  const login = async (usuario, password) => {
    const data = await doLogin(usuario, password)
    setLogged(true)
    setUser({ usuario: data.usuario ?? usuario, user_id: data.user_id ?? null })
  }

  const logout = () => { 
    doLogout(); 
    setLogged(false); 
    setUser(null) 
  }

  useEffect(() => { 
    setLogged(isLoggedIn()) 
    setUser(getUser())
  }, [])

  return <Ctx.Provider value={{ logged, user, login, logout }}>{children}</Ctx.Provider>
}

export const useAuth = () => useContext(Ctx)