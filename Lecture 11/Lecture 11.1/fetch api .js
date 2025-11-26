const URL = "https://api.thecatapi.com/v1/images/0XYvRd7oD";
// const factPara = document.querySelector("#fact");

const getFacts = async () => {
    console.log("getting data.....");
    let response = await fetch(URL);
    console.log(response);  // JSON format
};