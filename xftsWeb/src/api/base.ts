// const app_url = 'http://localhost:8081/api'; 

export const apiFetch = async (endpoint: string, options?:RequestInit) => {
    const url = `/api${endpoint}`;
    const response = await fetch(url,{
        ...options,
        headers: {
            ...(options?.headers || {}) ,
        },


    });

    if (!response.ok){
        throw new Error(`HTTP error! status: ${response.status}`)
    }

    return response.json();
}