async function apicall() {
  try {
    let result = await fetch("https://meowfacts.herokuapp.com/");
    let finalresult = await result.json();
    let ultimateresult = finalresult.data[0];
    document.getElementById('finalfact').innerText = ultimateresult;
  } catch (error) {
    console.error("Error fetching cat fact:", error);
  }
}
