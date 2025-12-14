const app_url = 'http://localhost:8081/api'; 

export const apiFetch = async (endpoint: string, options?:RequestInit) => {
    const url = `${app_url}${endpoint}`;
console.log(options?.headers)
    const response = await fetch(url,{
        ...options,
        headers: {
            ...(options?.headers || {}) ,
        },


    });

    if (!response.ok){
        throw new Error(`HTTP error! staus: ${response.status}`)
    }

    return response.json();
}