import { API_URL } from "./config.js";


export async function sendRequest(endpoint) { // promise
    try {
        const req = await fetch(`${API_URL}/${endpoint}`);
        const res = await req.json();
        return res
    } catch (err) {
        throw new Error("Something went worn...")
    }
}