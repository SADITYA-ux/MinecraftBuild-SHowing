const API_URL = 'http://localhost:5000/api';

// Get all builds
export async function getBuilds() {
    const response = await fetch(`${API_URL}/builds`);
    return await response.json();
}

// Create a new build (no auth needed)
export async function createBuild(formData) {
    const response = await fetch(`${API_URL}/builds`, {
        method: 'POST',
        body: formData
    });
    return await response.json();
}