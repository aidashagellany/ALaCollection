export default function Blog() {
  return (
    <section className="2xl:container mx-auto px-6 py-14">
      {/* Title */}
      <h1 className="text-4xl font-bold text-center mb-12 text-[#3E2522]">
        Fashion Guide 2026 ✨
      </h1>

      <div className="max-w-4xl mx-auto space-y-12">

        {/* Section 1 */}
        <div className="bg-[#FFF2DF] rounded-2xl shadow-md p-8">
          <h2 className="text-2xl font-semibold mb-4 text-[#D3A376]">
            🎨 Color Trends of 2026
          </h2>
          <p className="text-[#8C6E63] leading-7">
            Fashion in 2026 is all about balance, calm energy, and natural tones.
            Popular colors include soft blue, warm mocha brown, sage green,
            cream, and off-white.
          </p>
          <ul className="list-disc list-inside mt-4 text-[#8C6E63] space-y-1">
            <li>Soft Blue + Cream → Clean & minimal look</li>
            <li>Mocha Brown + Olive Green → Trendy everyday style</li>
            <li>White + Neutral colors → Always stylish</li>
          </ul>
        </div>

        {/* Section 2 */}
        <div className="bg-[#FFF2DF] rounded-2xl shadow-md p-8">
          <h2 className="text-2xl font-semibold mb-4 text-[#D3A376]">
            👕 How to Take Care of Your Clothes
          </h2>
          <p className="text-[#8C6E63] leading-7">
            Proper care helps your clothes last longer and keeps them looking
            new. Always separate dark and light clothes, wash in cold or
            lukewarm water, and avoid strong drying modes.
          </p>
          <ul className="list-disc list-inside mt-4 text-[#8C6E63] space-y-1">
            <li>Turn clothes inside out before washing</li>
            <li>Use gentle washing modes</li>
            <li>Avoid high heat drying</li>
          </ul>
        </div>

        {/* Section 3 */}
        <div className="bg-[#FFF2DF] rounded-2xl shadow-md p-8">
          <h2 className="text-2xl font-semibold mb-4 text-[#D3A376]">
            🧴 Choosing the Right Detergent
          </h2>
          <p className="text-[#8C6E63] leading-7">
            Using the right detergent protects fabric quality and skin health.
            Color-safe detergents are best for colored clothes, while mild and
            fragrance-free detergents are ideal for sensitive skin.
          </p>
          <ul className="list-disc list-inside mt-4 text-[#8C6E63] space-y-1">
            <li>Color Care detergent for colored clothes</li>
            <li>Gentle detergent for delicate fabrics</li>
            <li>Hypoallergenic detergent for sensitive skin</li>
          </ul>
        </div>

        {/* Section 4 */}
        <div className="bg-[#FFF2DF] rounded-2xl shadow-md p-8">
          <h2 className="text-2xl font-semibold mb-4 text-[#D3A376]">
            🎭 Choosing Colors Based on Skin Tone
          </h2>
          <p className="text-[#8C6E63] leading-7">
            Wearing colors that match your skin tone can elevate your entire
            look and boost confidence.
          </p>
          <ul className="list-disc list-inside mt-4 text-[#8C6E63] space-y-1">
            <li>Light skin: pastel shades, light gray, soft pink</li>
            <li>Medium skin: olive green, beige, navy blue</li>
            <li>Dark skin: white, mustard, emerald green</li>
          </ul>
        </div>

        {/* Footer Tip */}
        <div className="text-center text-[#8C6E63] italic">
          Style is not just about trends — it’s about knowing yourself ✨
        </div>
      </div>
    </section>
  )
}