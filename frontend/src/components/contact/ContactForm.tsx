import { useEffect, useState } from "react"
import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import { toast } from "sonner"

import { getServices, type Service } from "@/api/servicesApi"
import { sendContactMessage } from "@/api/contactApi"
import type { ContactPageSettings } from "@/api/contactPageApi"
import { contactSchema } from "@/schemas/contactSchema"
import type { ContactSchema } from "@/schemas/contactSchema"

type ContactFormProps = {
  settings: ContactPageSettings
}

export default function ContactForm({ settings }: ContactFormProps) {
  const [services, setServices] = useState<Service[]>([])

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactSchema>({
    resolver: zodResolver(contactSchema),
  })

  useEffect(() => {
    async function loadServices() {
      try {
        const response = await getServices()

        setServices(response)
      } catch (error) {
        console.error("Unable to load contact services:", error)
      }
    }

    void loadServices()
  }, [])

  async function onSubmit(data: ContactSchema) {
    try {
      await sendContactMessage(data)

      toast.success(settings.success_message)
      reset()
    } catch (error) {
      console.error(error)
      toast.error(settings.error_message)
    }
  }

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-slate-900">
          {settings.form_title}
        </h2>

        <p className="mt-3 leading-7 text-slate-600">
          {settings.form_description}
        </p>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        <FormField
          label={settings.full_name_label}
          error={errors.fullName?.message}
        >
          <input {...register("fullName")} className={inputClassName} />
        </FormField>

        <FormField label={settings.email_label} error={errors.email?.message}>
          <input
            type="email"
            {...register("email")}
            className={inputClassName}
          />
        </FormField>

        <FormField label={settings.company_label}>
          <input {...register("company")} className={inputClassName} />
        </FormField>

        <FormField label={settings.phone_label} error={errors.phone?.message}>
          <input type="tel" {...register("phone")} className={inputClassName} />
        </FormField>

        <FormField
          label={settings.service_label}
          error={errors.service?.message}
        >
          <select {...register("service")} className={inputClassName}>
            <option value="">{settings.service_placeholder}</option>

            {services.map((service) => (
              <option key={service.id} value={service.title}>
                {service.title}
              </option>
            ))}
          </select>
        </FormField>

        <FormField
          label={settings.message_label}
          error={errors.message?.message}
        >
          <textarea
            rows={6}
            {...register("message")}
            className={`${inputClassName} resize-y`}
          />
        </FormField>

        <button
          type="submit"
          disabled={isSubmitting}
          className="inline-flex rounded-lg bg-blue-600 px-8 py-3 font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {isSubmitting
            ? settings.submitting_button_text
            : settings.submit_button_text}
        </button>
      </form>
    </div>
  )
}

function FormField({
  label,
  error,
  children,
}: {
  label: string
  error?: string
  children: React.ReactNode
}) {
  return (
    <div>
      <label className="mb-2 block font-medium text-slate-800">{label}</label>

      {children}

      {error && <p className="mt-1 text-sm text-red-600">{error}</p>}
    </div>
  )
}

const inputClassName =
  "w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-slate-900 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
