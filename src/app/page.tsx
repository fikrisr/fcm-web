import Navbar from "@/components/NavBar";

export default function Home() {
  return (
    <div>
      <Navbar />
      <div className="container mx-auto py-10">
        <h1 className="text-3xl font-bold text-center mb-6">Our Features</h1>
        {/* Tambahkan list fitur di sini */}
      </div>
    </div>
  );
}
