# Nusa Warta (front end)

Next.js 15 (App Router) + Tailwind CSS 3 + TypeScript.

    npm install
    npm run dev      # http://localhost:3000

- Data dummy: `lib/data.ts`
- Banner pemerintah: `app/page.tsx` (komponen `AdSlot` di bawah navbar)
- Iklan custom & Google Ads: `components/Sidebar.tsx`
- Warna/tema: variabel CSS di `app/globals.css` (default terang, mode gelap via class `dark`)
