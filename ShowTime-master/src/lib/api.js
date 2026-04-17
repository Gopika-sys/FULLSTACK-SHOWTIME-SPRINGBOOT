export const API_BASE_URL = "http://localhost:8090/api";

export const getDashboardData = async () => {
    const res = await fetch(`${API_BASE_URL}/dashboard`);
    if (!res.ok) throw new Error("Failed to fetch dashboard data");
    return res.json();
};

export const getMovies = async () => {
    const res = await fetch(`${API_BASE_URL}/movies`);
    if (!res.ok) throw new Error("Failed to fetch movies");
    return res.json();
};

export const getShows = async () => {
    const res = await fetch(`${API_BASE_URL}/shows`);
    if (!res.ok) throw new Error("Failed to fetch active shows");
    return res.json();
};

export const createShow = async (showData) => {
    const res = await fetch(`${API_BASE_URL}/shows`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(showData)
    });
    if (!res.ok) throw new Error("Failed to create show");
    return res.json();
};
