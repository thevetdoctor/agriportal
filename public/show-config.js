const env = window.__ENV__;
const API_URL = window.__ENV__?.API_BASE_URL ?? "http://localhost:3000";

console.log("API_URL", API_URL);
console.log("COGNITO_USER_POOL_ID", env?.COGNITO_USER_POOL_ID);
console.log("COGNITO_CLIENT_ID", env?.COGNITO_CLIENT_ID);
