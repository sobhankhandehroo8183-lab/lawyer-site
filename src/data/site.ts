export const site = {
  // اطلاعات وکیل و دفتر
  lawyer: {
    fullName: 'دکتر امیرحسین محمدی',
    title: 'وکیل پایه یک دادگستری',
    licenseNo: '۱۲۳۴۵',
    barAssociation: 'کانون وکلای دادگستری تهران',
    experienceYears: 15,
  },
  office: {
    name: 'دفتر وکالت محمدی',
    address: 'تهران، خیابان ولیعصر، بالاتر از میدان ونک، پلاک ۱۲۰، طبقه ۵، واحد ۱۲',
    phone: '۰۲۱-۸۸۷۷۶۶۵۵',
    phoneRaw: '+982188776655',
    mobile: '۰۹۱۲۳۴۵۶۷۸۹',
    mobileRaw: '+989123456789',
    email: 'info@mohammadi-law.ir',
    workingHours: 'شنبه تا چهارشنبه، ۹ صبح تا ۶ عصر',
  },
  social: {
    instagram: 'https://instagram.com/mohammadi.law',
    telegram: 'https://t.me/mohammadi_law',
    linkedin: 'https://linkedin.com/company/mohammadi-law',
  },
  seo: {
    siteTitle: 'دفتر وکالت محمدی — مشاوره و تنظیم لوایح',
    siteDescription:
      'ارائه خدمات حقوقی تخصصی توسط دکتر امیرحسین محمدی، وکیل پایه یک دادگستری. مشاوره حضوری، تنظیم دادخواست و لوایح، و انتشار کتب و مقالات تخصصی.',
    keywords:
      'وکیل دادگستری, دفتر وکالت, مشاوره حقوقی, دادخواست, لایحه دفاعیه, وکیل تهران, دکتر امیرحسین محمدی',
  },
  // قیمت‌های خدمات (تومان)
  pricing: {
    consultation: 800000,
    petition: 1500000,
    laihe: 2000000,
    shakvaiye: 1200000,
    other: 1000000,
    fastMultiplier: 1.5,
  },
  // حساب مدیر پیش‌فرض (برای seed بک‌اند)
  adminSeed: {
    fullName: 'دکتر امیرحسین محمدی',
    email: 'admin@mohammadi-law.ir',
    phone: '09123456789',
    password: 'Admin@123456',
    role: 'admin' as const,
  },
} as const