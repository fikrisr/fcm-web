export async function fetchData<T>(url: string): Promise<T> {
  try {
    const response = await fetch(`${process.env.NEXT_PUBLIC_URL_DATA}/${url}`);
    if (!response.ok) {
      throw new Error(`HTTP error! Status: ${response.status}`);
    }
    return await response.json();
  } catch (error) {
    console.error("Error fetching data:", error);
    throw error;
  }
}
