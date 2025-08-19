// fade transition
window.addEventListener('load', () => {
    document.body.classList.add('visible');
});






const inputFile = document.getElementById("inputFile");
const dropArea = document.getElementById("drop-area");



dropArea.addEventListener("dragover", (e) => {
    e.preventDefault(); // prevents default / opening page in new tab
});



dropArea.addEventListener("drop", (e) => {
    e.preventDefault();

    const file = e.dataTransfer.files[0]; // grabs first file you selected, holds data
    if (file) {
        searchAnime(file); // call API directly with the file
    }
});


// fired when uploading new file / "change" s when you CLICK on the label
inputFile.addEventListener("change", () => {
    // checks if there is a file inside to began with 
    if (inputFile.files.length) {            
        searchAnime(inputFile.files[0]);  
    }
});


// Function to send image to trace.moe API / "async" runs multiple things at same time
async function searchAnime(file) {

    // create form object
    const formData = new FormData();

    // create a key value pair 
    formData.append("image", file);


    // send to API
    try {
        
        const response = await fetch("https://api.trace.moe/search", {
            method: "POST",
            body: formData
        });

        // waiting to see response, if response has .json data
        const data = await response.json();

        // check if data is valid
        if (!data.result || data.result.length === 0) {
            displayResult("No results found for this image.");
            return;
        }


        const animeInfo = data.result[0];
        const title = animeInfo.filename;


        displayResult(`
            <p><strong>Anime:</strong> ${title}</p>
            <p><strong>Episode:</strong> ${animeInfo.episode || "N/A"}</p>
            <p><strong>Time:</strong> ${animeInfo.duration} seconds</p>
        `);
        

    } catch (error) {

        console.error("Error:", error);
        displayResult("Failed to fetch anime info.");
    }
}


// Helper function to display results
function displayResult(html) {
    let resultDiv = document.getElementById("result");
    if (!resultDiv) {
        resultDiv = document.createElement("div");
        resultDiv.id = "result";
        resultDiv.style.marginTop = "20px";
        resultDiv.style.color = "#fff";
        dropArea.appendChild(resultDiv);
    }
    resultDiv.innerHTML = html;
}