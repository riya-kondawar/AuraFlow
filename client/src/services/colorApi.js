// src/services/colorApi.js
export async function analyzeColor(hexCode) {
  try {
    const response = await fetch(
      `https://www.thecolorapi.com/id?hex=${hexCode.replace("#", "")}`
    );
    return await response.json();
  } catch (error) {
    console.error("Error fetching color data:", error);
    return null;
  }
}
