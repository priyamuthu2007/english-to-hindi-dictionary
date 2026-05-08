async function translateWord() {

  const word =
    document.getElementById("word").value;

  try {

    const response = await fetch(
      "http://localhost:5000/translate",
      {
        method: "POST",

        headers: {
          "Content-Type": "application/json"
        },

        body: JSON.stringify({
          word: word
        })
      }
    );

    const data = await response.json();

    console.log(data);

    document.getElementById("result").innerText =
      data.hindi;

  } catch (error) {

    console.log(error);

    alert("Translation failed");

  }

}