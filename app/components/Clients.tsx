"use client";

export default function Clients() {
  const logos = ["/images/client1.png","/images/client2.png","/images/client3.png"]; // Add your logos
  return (
    <section className="py-20 px-6 bg-gray-50">
      <div className="max-w-6xl mx-auto text-center">
        <h2 className="text-4xl font-bold mb-12">Trusted by 20+ brands & creators</h2>
        <div className="flex flex-wrap justify-center gap-8">
          {logos.map((logo, i) => (
            <img key={i} src={logo} alt="Client Logo" className="h-12 object-contain"/>
          ))}
        </div>
      </div>
    </section>
  );
}
