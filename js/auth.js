async function setAuth(user) {
    await setStorage('user', JSON.stringify(user));
}

async function getAuth() {
    return await getStorage('user');
}

async function deleteAuth() {
    await deleteStorage('user');
}

async function setAccessToken(access_token) {
    await setStorage('access_token', access_token);
}

async function getAccessToken() {
    return await getStorage('access_token');
}

async function deleteAccessToken() {
    await deleteStorage('access_token');
}


async function logout() {
    await deleteAccessToken();
    await deleteAuth();
    location.replace('');
}

