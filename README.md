# school-management

هذا المشروع هو تطبيق لوحة إدارة مدرسة مبني باستخدام Vue 3 و Vite.

## نظرة عامة على المشروع

- الإطار: `Vue 3`
- نظام البناء: `Vite`
- لغة البرمجة: `TypeScript`
- إدارة الحالة: `Pinia`
- استعلام HTTP: `axios`
- التحقق من البيانات: `zod`
- أنماط CSS: `Sass`

## إعداد بيئة التطوير المقترحة

- محرر الكود: [VS Code](https://code.visualstudio.com/)
- إضافة Vue الرسمية: [Vue (Official)](https://marketplace.visualstudio.com/items?itemName=Vue.volar)
- يفضل تعطيل `Vetur` إذا كان مفعلًا

## إعداد المتصفح المقترح

- متصفحات مبنية على Chromium (Chrome، Edge، Brave، إلخ):
  - [Vue.js devtools](https://chromewebstore.google.com/detail/vuejs-devtools/nhdogjmejiglipccpnnnanhbledajbpd)
  - تفعيل عامل تنسيق الكائنات المخصص في أدوات المطور: http://bit.ly/object-formatters
- Firefox:
  - [Vue.js devtools](https://addons.mozilla.org/en-US/firefox/addon/vue-js-devtools/)
  - تفعيل عامل تنسيق الكائنات المخصص في أدوات المطور: https://fxdx.dev/firefox-devtools-custom-object-formatters/

## بنية المشروع الأساسية

- `src/`
  - `App.vue` و `main.ts`
  - `app/` لصفحات التطبيق والتخطيطات
  - `core/` للخدمات الأساسية، الإعدادات، التخزين، الحراس، الأنواع، والثيمات
  - `modules/` لوحدات التطبيق: `attendance`, `auth`, `classes`, `dashboard`, `exams`, `finance`, `grades`, `library`, `notifications`, `parents`, `profile`, `reports`, `settings`, `students`, `subjects`, `teachers`, `timetable`
  - `shared/` للمكونات والأدوات والأنماط المشتركة
  - `stores/` لمواقف الحالة (Pinia)
- `public/` للمحتوى الثابت
- `e2e/` لاختبارات Playwright

## ملف التكوين الرئيسي

- `vite.config.ts`
  - يستخدم إضافات `@vitejs/plugin-vue`, `@vitejs/plugin-vue-jsx`, و `vite-plugin-vue-devtools`
  - عرف `@` كاختصار إلى مجلد `src`

## إعداد TypeScript لـ Vue

يستخدم المشروع `vue-tsc` لدعم استيراد ملفات `.vue` في TypeScript. في بيئة التطوير يفضل استخدام `Volar` لدعم لغة TypeScript مع ملفات Vue.

## أوامر المشروع

- تثبيت الحزم:

  ```sh
  npm install
  ```

- تشغيل بيئة التطوير:

  ```sh
  npm run dev
  ```

- بناء المشروع للإنتاج:

  ```sh
  npm run build
  ```

- معاينة المشروع بعد البناء:

  ```sh
  npm run preview
  ```

- تشغيل اختبارات الوحدة:

  ```sh
  npm run test:unit
  ```

- تشغيل اختبارات نهاية إلى نهاية:

  ```sh
  npm run test:e2e
  ```

- فحص الكود:

  ```sh
  npm run lint
  ```

- تنسيق الكود:
  ```sh
  npm run format
  ```

## تعليمات إضافية لاختبار Playwright

- تثبيت المتصفحات لأول مرة:

  ```sh
  npx playwright install
  ```

- في بيئة CI يجب بناء المشروع أولاً:

  ```sh
  npm run build
  ```

- تشغيل اختبارات معينة أو في وضع Debug:
  ```sh
  npm run test:e2e -- --project=chromium
  npm run test:e2e -- tests/example.spec.ts
  npm run test:e2e -- --debug
  ```

## المكونات الرئيسية المستخدمة

- `vue`
- `vue-router`
- `pinia`
- `axios`
- `zod`
- `sass`
- `@vueuse/core`
- `@iconify/vue`

## ملاحظات

- المشروع مبني كنموذج لتطبيق إدارة مدرسة، ويتضمن بنية وحدات مرنة وقابلة للتوسع.
- استخدم `@` في الاستيراد للوصول إلى مجلد `src` بسهولة.
- تأكد من تشغيل `npm install` ثم `npm run dev` للعمل على التطبيق محليًا.

## روابط مفيدة

- [Vite Configuration Reference](https://vite.dev/config/)
- [Vue.js devtools](https://chromewebstore.google.com/detail/vuejs-devtools/nhdogjmejiglipccpnnnanhbledajbpd)
