import Image from "next/image";
const mongoURI = process.env.MONGO_URI;

export default function Home() {
  console.log("Mongo URI in Home Page:", mongoURI);
  return (
    <div style={{ backgroundColor: "black" }}>
      <h1>HELLO ECOMMERCE GUYSs</h1>
      <img src="/logo.svg" alt="Vercel Logo" />
    </div>
  );
}
