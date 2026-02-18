const imageInput = document.getElementById("imageInput");
const removeBtn = document.getElementById("removeBtn");
const resultImage = document.getElementById("resultImage");
const downloadLink = document.getElementById("downloadLink");

removeBtn.addEventListener("click", async () => {
	const file = imageInput.files[0];

	if(!file) {
		return;
	}

	const formData = new FormData();
	formData.append("file", file);

	try {
		const response = await fetch("http://localhost:8000/remove-bg", {
			method: "POST",
			body: formData,
		});

		if (!response.ok) {
			console.error("Failed to remove background:", response.statusText);
			return;
		}

		const blob = await response.blob();
		const imageUrl = URL.createObjectURL(blob);

		resultImage.src = imageUrl;
		downloadLink.href = imageUrl;
		downloadLink.style.display = "inline";
	} catch (error) {
		console.error("Error connecting to backend:", error);
		alert("Could not connect to the server. Please check if the backend is running and CORS is configured.");
	}
});
