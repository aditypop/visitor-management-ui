const BASE_URL = "http://localhost:8080/api/v1"

export async function loginApi({ username, password }) {
    const res = await fetch(`${BASE_URL}/auth/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password }),
    })

    const data = await res.json()

    if (!res.ok) {
        throw new Error(data.error || "Login failed")
    }

    localStorage.setItem("access_token", data.access_token)
    localStorage.setItem("refresh_token", data.refresh_token)

    return data
}

export function getAccessToken() {
    return localStorage.getItem("access_token")
}

export async function refreshTokenApi() {
    const refresh_token = localStorage.getItem("refresh_token")
    if (!refresh_token) throw new Error("No refresh token")

    const res = await fetch(`${BASE_URL}/auth/refresh`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ refresh_token }),
    })

    const data = await res.json()

    if (!res.ok) {
        throw new Error(data.error || "Session expired")
    }

    localStorage.setItem("access_token", data.access_token)
    localStorage.setItem("refresh_token", data.refresh_token)

    return data
}

export async function logoutApi() {
    const access_token = getAccessToken()
    if (access_token) {
        await fetch(`${BASE_URL}/auth/logout`, {
            method: "POST",
            headers: { Authorization: `Bearer ${access_token}` },
        }).catch(() => {}) // fire and forget — still clear tokens on failure
    }
    localStorage.removeItem("access_token")
    localStorage.removeItem("refresh_token")
}
