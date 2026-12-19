async function fetchUserData(url) {
  try {
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error(`HTTP error! Status: ${response.status}`);
    }
    const data = await response.json();
    console.log("User Data:", data);
  } catch (error) {
    console.error("Failed to fetch data:", error.message);
  }
}

fetchUserData("https://jsonplaceholder.typicode.com/users/1");