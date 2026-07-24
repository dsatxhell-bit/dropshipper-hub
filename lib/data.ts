export type Pick = {
  slug: string; name: string; niche: string; cost: number; shipping: number; tariff: number; sell: number;
  margin: number; saturation: "Low" | "Medium" | "High"; supplier: string; shipTime: string; score: number; angle: string; risk: string;
};
export const picks: Pick[] = [
  { slug:"portable-espresso-maker", name:"Portable Espresso Maker", niche:"Travel", cost:18.4, shipping:6.2, tariff:2.1, sell:59.99, margin:55.5, saturation:"Medium", supplier:"CJ Verified", shipTime:"6–10 days", score:88, angle:"Coffee-shop quality without the café stop.", risk:"Strong creative needed to explain pressure system." },
  { slug:"pet-paw-cleaner", name:"Silicone Pet Paw Cleaner", niche:"Pets", cost:4.7, shipping:3.1, tariff:0.6, sell:24.99, margin:66.4, saturation:"Low", supplier:"US warehouse", shipTime:"3–6 days", score:91, angle:"Keep floors clean after wet walks.", risk:"Bundle strategy recommended to lift AOV." },
  { slug:"magnetic-cable-kit", name:"Magnetic Cable Management Kit", niche:"Home office", cost:5.2, shipping:2.9, tariff:0.8, sell:29.99, margin:70.3, saturation:"Medium", supplier:"Private agent", shipTime:"7–11 days", score:84, angle:"Desk transformation in under 60 seconds.", risk:"Commodity product; branding matters." },
  { slug:"cold-therapy-face-wrap", name:"Cold Therapy Face Wrap", niche:"Beauty", cost:8.8, shipping:4.2, tariff:1.0, sell:39.99, margin:64.9, saturation:"High", supplier:"CJ Verified", shipTime:"6–9 days", score:79, angle:"Morning de-puff routine without ice dripping.", risk:"Avoid medical claims in ads." }
];
export const posts = [
  { title:"AliExpress vs CJ vs Zendrop in 2026", excerpt:"A practical comparison of fulfillment speed, margins, sourcing control, and refund risk.", tag:"Suppliers", read:"8 min" },
  { title:"How to calculate landed cost before you launch", excerpt:"Product cost is only the first line. Add freight, tariffs, fees, refunds, and payment processing.", tag:"Margins", read:"6 min" },
  { title:"Is your product saturated—or is your angle weak?", excerpt:"Use creative density, review velocity, and ad-library signals to separate crowded from dead.", tag:"Research", read:"7 min" }
];
