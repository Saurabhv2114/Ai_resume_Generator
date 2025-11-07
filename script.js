document.getElementById("generatorForm").addEventListener("submit", async (e) => {
  e.preventDefault();

  const formData = new FormData(e.target);
  const data = Object.fromEntries(formData.entries());

  console.log("Sending request to backend...");

  try {
   const response = await fetch("http://127.0.0.1:4000/generate", {
  // 👈 IMPORTANT
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });

    const result = await response.json();
    document.getElementById("output").textContent = result.text;
  } catch (err) {
    console.error("Error generating content:", err);
    document.getElementById("output").textContent = "Something went wrong.";
  }
});
