const postsFetch = axios.create({
    baseURL: "https://jsonplaceholder.typicode.com",
    headers: {
        Accept: "application/json",
        // Valor fictício (didático). Token real não deve ficar no front-end.
        Authorization: "meuNovoToken",
    },
});