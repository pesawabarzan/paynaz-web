import ProductsGrid from "../../components/ProductsGrid";

export const metadata = { title: "محصولات | Sandale Paynaz" };

const data = [
  { id:1, name:"مدل لُرین", price:"۱,۹۸۰,۰۰۰", img:"/p1.jpg" },
  { id:2, name:"مدل آیوی",  price:"۲,۱۵۰,۰۰۰", img:"/p2.jpg" },
  { id:3, name:"مدل سِنا",  price:"۲,۳۹۰,۰۰۰", img:"/p3.jpg" },
  { id:4, name:"مدل لِکس",  price:"۱,۸۹۰,۰۰۰", img:"/p4.jpg" },
  { id:5, name:"مدل نُوا",  price:"۲,۱۰۰,۰۰۰", img:"/p5.jpg" },
  { id:6, name:"مدل آورا",  price:"۲,۴۹۰,۰۰۰", img:"/p6.jpg" },
];

export default function ProductsPage() {
  return (
    <main dir="rtl" className="min-h-screen bg-[#F7F2EC] text-[#1F2937]">
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
        <h1 className="text-3xl sm:text-4xl font-extrabold mb-8">محصولات</h1>
        <ProductsGrid data={data} />
      </section>
    </main>
  );
}
