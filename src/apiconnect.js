// const apiUrl = "AIzaSyBICrvWJw9l4w6jPXnOKXCyilh0jTQJ";
const apiUrl = `https://www.googleapis.com/youtube/v3/videos?part=snippet&chart=mostPopular&maxResults=5&key=AIzaSyBICrvWJw9l4w6jPXnOKXCyilh0jTQJ`;


export async function sendData() {
  try {
    const response = await fetch(apiUrl, { method: "GET" });
    const data = await response.json();
    console.log("API Response:", data);
  } catch (error) {
    console.error("Error connecting to API:", error);
  }
}