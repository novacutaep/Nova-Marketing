# Nova-Marketing — Supabase Auth тохируулах

Бүртгэл/нэвтрэх UI болон Supabase Auth client холбогдсон. Supabase project-ийн мэдээллийг эзэмшигч өөрөө тохируулах шаардлагатай.

## 1. Supabase project үүсгэх
1. https://supabase.com дээр project үүсгэнэ.
2. Dashboard → Project Settings → API хэсгээс **Project URL** болон **anon / publishable key**-г авна.
3. `public/supabase-config.js` доторх placeholder-уудыг солино:
   - `NOVA_SUPABASE_URL`
   - `NOVA_SUPABASE_ANON_KEY`
4. **service_role / secret key-г browser код, GitHub эсвэл Vercel-ийн public variables-д хэзээ ч бүү оруул.**

## 2. Auth тохиргоо
1. Dashboard → Authentication → Providers → Email идэвхтэй эсэхийг шалгана.
2. Authentication → URL Configuration хэсэгт локал болон production URL-ээ Site URL / Redirect URLs-д нэмнэ. Жишээ нь `http://localhost:8000/**`, `https://YOUR-DOMAIN/**`.
3. Email confirmation идэвхтэй бол бүртгүүлсний дараа хэрэглэгч имэйлээрээ баталгаажуулна.

## 3. Профайл хүснэгт (сонголтот)
Dashboard → SQL Editor дээр `supabase-setup.sql` файлын агуулгыг ажиллуул. Энэ нь нэр, утсыг profiles хүснэгтэд RLS хамгаалалттай хадгалж, хэрэглэгч зөвхөн өөрийн профайлаа унших/засах боломжтой болгоно.

## 4. Publish
`public` хавтсыг Vercel-д deploy хийнэ. Энэ нь static сайт хэвээр; нэмэлт npm install / `npm run dev` шаардлагагүй. Supabase JS SDK CDN-ээр ачаалагдана.

## Чухал хамгаалалтын хязгаарлалт
Одоогийн хувилбар Supabase Auth-р бүртгэл/нэвтрэлтийг хийдэг. Гэхдээ course content, admin actions, төлбөрийн эрхийн сервер талын хамгаалалт хараахан хийгдээгүй. Видео/материалын шууд URL-уудыг client кодоос нуух боломжгүй. Сургалтын төлбөрийн gate, admin role, private video storage-ийг бодитоор хамгаалахын тулд дараагийн шатанд Supabase RLS + Edge Functions/сервер талын шалгалт хийх шаардлагатай. Одоогийн demo админ нэвтрэх мэдээлэл client кодод байгааг анхаарна уу; нууц үгээ солиод сервер талын админ эрхээр солих хүртэл production хамгаалалт гэж үзэж болохгүй.

## Нууцлал
Нууц үгийг энэ сайт хадгалахгүй; Supabase Auth удирдана. `anon/publishable` түлхүүр browser-д байх зориулалттай ч өгөгдлийн хүснэгтүүдийг RLS-ээр хамгаалах ёстой.


## 5. Сургалтын төлбөрийн хүсэлт (QPay хараахан холбогдоогүй)
1. `supabase-setup.sql` файлыг бүхэлд нь SQL Editor дээр дахин ажиллуулж `payment_orders` хүснэгтийг үүсгэнэ.
2. Сургалтын карт дээрх **Худалдан авах** товчоор нэвтэрсэн хэрэглэгч төлбөрийн хүсэлт илгээнэ.
3. Одоогоор QPay QR, банкны дансны мэдээлэл болон автомат төлбөрийн баталгаажуулалт байхгүй. Банкны дансны мэдээллээ бэлэн болгосны дараа UI-д тохируулна.
4. Админ Supabase Dashboard → Table Editor → `payment_orders` дээрх хүсэлтийг шалгаж `status`-ийг `paid` эсвэл `rejected` болгон гараар шинэчилж болно.
5. Хэрэглэгч зөвхөн өөрийн хүсэлтийг харна. Browser талаас `status`-ийг өөрчлөх RLS эрх зориудаар олгоогүй.

**Чухал:** Энэ хувилбар төлбөрийн хүсэлт бүртгэнэ; одоогоор төлбөр амжилттай болсон үед сургалтын контентыг автоматаар түгжээнээс гаргах эрхийн gate хийгдээгүй. Төлбөрийн эрхийг production-д нээхээс өмнө сервер талын шалгалт (Supabase Edge Function/RPC + admin role) болон хичээлийн контентын хамгаалалт нэмнэ. Нууц түлхүүр, service_role key-г frontend-д бүү оруул.


## Admin Console: grant or revoke course access

1. Run the complete `supabase-setup.sql` in Supabase Dashboard → SQL Editor. This creates `course_access` and its Row Level Security policies.
2. In Supabase Dashboard → Authentication → Users, open the account that should be the site admin and set its **app_metadata** to include `{ "role": "admin" }` using a trusted server-side/admin process. Do not put a service-role key in `public/` or browser JavaScript. If your dashboard does not allow editing app_metadata, use a trusted server-side script/Edge Function with the service-role key kept only in server secrets.
3. The admin signs in with that account's email/password using the gear icon. In Admin Console → “Хэрэглэгчийн хичээл үзэх эрх”, choose a course and press “Зөвшөөрөх” to grant access, or “Цуцлах” to revoke it.
4. Registered users only see video/material links after a matching active access row exists. Users without approval see a locked notice.

Security note: this controls the Nova-Marketing interface and protects access records with RLS. If lesson URLs point to public YouTube/unlisted files, anyone who already has the direct URL may still open it outside the site. For strong content protection, host videos privately and issue authenticated/signed playback URLs from a server or Supabase Edge Function.
