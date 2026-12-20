import { z } from 'zod'

export const consultationSchema = z.object({
  fullName: z.string().min(3, 'نام و نام خانوادگی باید حداقل ۳ کاراکتر باشد'),
  phone: z.string().regex(/^09\d{9}$/, 'شماره موبایل باید با ۰۹ شروع شده و ۱۱ رقم باشد'),
  email: z.string().email('ایمیل معتبر وارد کنید').optional().or(z.literal('')),
  subject: z.string().min(3, 'موضوع مشاوره را وارد کنید'),
  preferredDate: z.string().min(1, 'تاریخ مورد نظر را انتخاب کنید'),
  preferredTime: z.string().min(1, 'ساعت مورد نظر را انتخاب کنید'),
  description: z.string().min(10, 'توضیحات باید حداقل ۱۰ کاراکتر باشد'),
})

export type ConsultationFormValues = z.infer<typeof consultationSchema>

export const petitionSchema = z.object({
  fullName: z.string().min(3, 'نام و نام خانوادگی را وارد کنید'),
  phone: z.string().regex(/^09\d{9}$/, 'شماره موبایل معتبر نیست'),
  email: z.string().email('ایمیل معتبر وارد کنید').optional().or(z.literal('')),
  serviceType: z.string().min(1, 'نوع خدمت را انتخاب کنید'),
  urgency: z.string().min(1, 'فوریت درخواست را انتخاب کنید'),
  description: z.string().min(15, 'توضیحات باید حداقل ۱۵ کاراکتر باشد'),
  files: z.any().optional(),
})

export type PetitionFormValues = z.infer<typeof petitionSchema>

export const loginSchema = z.object({
  phone: z.string().regex(/^09\d{9}$/, 'شماره موبایل معتبر نیست'),
  password: z.string().min(6, 'رمز عبور باید حداقل ۶ کاراکتر باشد'),
})

export type LoginFormValues = z.infer<typeof loginSchema>

export const registerSchema = z
  .object({
    fullName: z.string().min(3, 'نام و نام خانوادگی را وارد کنید'),
    phone: z.string().regex(/^09\d{9}$/, 'شماره موبایل معتبر نیست'),
    email: z.string().email('ایمیل معتبر وارد کنید').optional().or(z.literal('')),
    password: z.string().min(6, 'رمز عبور باید حداقل ۶ کاراکتر باشد'),
    confirmPassword: z.string().min(6, 'تکرار رمز عبور را وارد کنید'),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: 'رمز عبور و تکرار آن یکسان نیستند',
    path: ['confirmPassword'],
  })

export type RegisterFormValues = z.infer<typeof registerSchema>

export const powerOfAttorneySchema = z.object({
  clientName: z.string().min(3, 'نام و نام خانوادگی موکل را وارد کنید'),
  clientNationalId: z
    .string()
    .regex(/^\d{10}$/, 'کد ملی باید ۱۰ رقم باشد'),
  clientPhone: z.string().regex(/^09\d{9}$/, 'شماره موبایل معتبر نیست'),
  clientAddress: z.string().min(10, 'آدرس موکل را کامل وارد کنید'),
  poaType: z.string().min(1, 'نوع وکالت را انتخاب کنید'),
  caseSubject: z.string().min(5, 'موضوع پرونده را وارد کنید'),
  courtName: z.string().min(3, 'نام مرجع قضایی را وارد کنید'),
  description: z.string().min(10, 'توضیحات را وارد کنید'),
  agree: z.literal(true, {
    error: 'پذیرش شرایط الزامی است',
  }),
  files: z.any().optional(),
})

export type PowerOfAttorneyFormValues = z.infer<typeof powerOfAttorneySchema>