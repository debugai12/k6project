import http from 'k6/http';
import { check, sleep } from 'k6';

const BASE_URL = 'http://192.168.3.29:5000/api'; // Adjust the base URL as needed

export let options = {
    vus: 100, // Number of virtual users
    duration: '30s', // Duration of the test
};

export default function () {
    // Test login endpoint
    let loginResponse = http.post(`${BASE_URL}/login`, JSON.stringify({
        email: 'test@example.com',
        password: 'password123'
    }), {
        headers: { 'Content-Type': 'application/json' },
    });

    check(loginResponse, {
        'login successful': (r) => r.status === 200,
    });

    // Test get posts endpoint
    let postsResponse = http.get(`${BASE_URL}/posts`, {
        headers: { 'Authorization': `Bearer ${loginResponse.json().token}` },
    });

    check(postsResponse, {
        'posts retrieved': (r) => r.status === 200,
    });

    sleep(1); // Sleep for 1 second between iterations
}