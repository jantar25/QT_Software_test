const TOKEN_KEY = 'ACCESS_KEY'

const authService = {
  getToken: () => {
    const accessToken = localStorage.getItem(TOKEN_KEY)
    if (accessToken) {
      return accessToken
    }
    return null
  },

  setToken: (token: string) => {
    localStorage.setItem(TOKEN_KEY, token)
  },

  removeToken: () => {
    localStorage.removeItem(TOKEN_KEY)
  },

  isTokenExpired: () => {
    const token = authService.getToken()
    if (!token) return true

    const payload = JSON.parse(atob(token.split('.')[1]))
    const exp = payload.exp * 1000
    return Date.now() > exp
  }

}

export default authService