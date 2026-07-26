import { useEffect, useMemo, useState } from "react"
import {
  Eye,
  Pencil,
  Plus,
  Search,
  Settings2,
  Trash2,
  Wrench,
} from "lucide-react"
import { Link } from "react-router-dom"
import { toast } from "sonner"

import {
  deleteAdminService,
  getAdminServices,
  type AdminService,
} from "@/api/adminServicesApi"
import ErrorState from "@/components/common/ErrorState"
import PageLoader from "@/components/common/PageLoader"
import SEO from "@/components/seo/SEO"

export default function AdminServices() {
  const [services, setServices] = useState<AdminService[]>([])

  const [searchTerm, setSearchTerm] = useState("")
  const [deletingId, setDeletingId] = useState<number | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [hasError, setHasError] = useState(false)

  async function loadServices() {
    try {
      setIsLoading(true)
      setHasError(false)

      const response = await getAdminServices()

      setServices(response)
    } catch (error) {
      console.error(error)
      setHasError(true)
    } finally {
      setIsLoading(false)
    }
  }

  async function handleDelete(service: AdminService) {
    const confirmed = window.confirm(
      `Delete "${service.title}" permanently?\n\nThis service will also disappear from the public website.`
    )

    if (!confirmed) {
      return
    }

    try {
      setDeletingId(service.id)

      await deleteAdminService(service.id)

      setServices((currentServices) =>
        currentServices.filter(
          (currentService) => currentService.id !== service.id
        )
      )

      toast.success("Service deleted successfully.")
    } catch (error) {
      console.error(error)

      toast.error("Unable to delete the service.")
    } finally {
      setDeletingId(null)
    }
  }

  useEffect(() => {
    void loadServices()
  }, [])

  const filteredServices = useMemo(() => {
    const keyword = searchTerm.toLowerCase().trim()

    if (!keyword) {
      return services
    }

    return services.filter((service) => {
      return (
        service.title.toLowerCase().includes(keyword) ||
        service.slug.toLowerCase().includes(keyword) ||
        service.short_description.toLowerCase().includes(keyword) ||
        service.highlights.some((highlight) =>
          highlight.toLowerCase().includes(keyword)
        )
      )
    })
  }, [services, searchTerm])

  if (isLoading) {
    return <PageLoader message="Loading services..." />
  }

  if (hasError) {
    return (
      <ErrorState
        title="Unable to Load Services"
        message="The service records could not be loaded."
        onRetry={() => {
          void loadServices()
        }}
      />
    )
  }

  return (
    <>
      <SEO
        title="Manage Services | Cubicles Services Admin"
        description="Manage Cubicles Services website services."
      />

      <section>
        <div className="flex flex-col gap-4 rounded-xl bg-white p-5 shadow-sm sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="font-semibold tracking-wider text-blue-600 uppercase">
              Content Management
            </p>

            <h1 className="mt-1 text-2xl font-bold text-slate-900">Services</h1>

            <p className="mt-1 text-sm text-slate-600">
              Review and manage the services displayed on the public website.
            </p>
          </div>

          <Link
            to="/admin/services/create"
            className="inline-flex items-center justify-center rounded-lg bg-blue-600 px-5 py-3 font-semibold text-white transition hover:bg-blue-700"
          >
            <Plus className="mr-2 h-4 w-4" />
            Create Service
          </Link>
        </div>

        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <div className="rounded-xl bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="text-sm font-medium text-slate-500">
                  Total Services
                </p>

                <p className="mt-2 text-3xl font-bold text-slate-900">
                  {services.length}
                </p>
              </div>

              <div className="rounded-xl bg-blue-50 p-3 text-blue-600">
                <Wrench className="h-6 w-6" />
              </div>
            </div>
          </div>

          <div className="rounded-xl bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="text-sm font-medium text-slate-500">
                  Total Highlights
                </p>

                <p className="mt-2 text-3xl font-bold text-slate-900">
                  {services.reduce(
                    (total, service) => total + service.highlights.length,
                    0
                  )}
                </p>
              </div>

              <div className="rounded-xl bg-indigo-50 p-3 text-indigo-600">
                <Settings2 className="h-6 w-6" />
              </div>
            </div>
          </div>
        </div>

        <div className="mt-4">
          <div className="relative w-full max-w-md">
            <Search className="absolute top-1/2 left-4 h-5 w-5 -translate-y-1/2 text-slate-400" />

            <input
              type="text"
              value={searchTerm}
              onChange={(event) => setSearchTerm(event.target.value)}
              placeholder="Search services..."
              className="w-full rounded-xl border border-slate-300 bg-white py-3 pr-4 pl-12 transition outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            />
          </div>
        </div>

        {filteredServices.length === 0 ? (
          <div className="mt-6 rounded-xl bg-white px-6 py-16 text-center shadow-sm">
            <Wrench className="mx-auto h-12 w-12 text-slate-400" />

            <h2 className="mt-5 text-2xl font-bold text-slate-900">
              No Services Found
            </h2>

            <p className="mt-3 text-slate-600">
              {searchTerm
                ? "No services match your search."
                : "Service records will appear here."}
            </p>
          </div>
        ) : (
          <div className="mt-6 overflow-hidden rounded-xl bg-white shadow-sm">
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-slate-200">
                <thead className="bg-slate-50">
                  <tr>
                    <th className="px-5 py-4 text-left text-sm font-semibold text-slate-700">
                      Service
                    </th>

                    <th className="px-5 py-4 text-left text-sm font-semibold text-slate-700">
                      Icon
                    </th>

                    <th className="px-5 py-4 text-left text-sm font-semibold text-slate-700">
                      Highlights
                    </th>

                    <th className="px-5 py-4 text-left text-sm font-semibold text-slate-700">
                      Hero Title
                    </th>

                    <th className="px-5 py-4 text-right text-sm font-semibold text-slate-700">
                      Actions
                    </th>
                  </tr>
                </thead>

                <tbody className="divide-y divide-slate-100">
                  {filteredServices.map((service) => (
                    <tr
                      key={service.id}
                      className="align-top transition hover:bg-slate-50"
                    >
                      <td className="max-w-md px-5 py-4">
                        <p className="font-semibold text-slate-900">
                          {service.title}
                        </p>

                        <p className="mt-1 text-sm text-slate-500">
                          /services/{service.slug}
                        </p>

                        <p className="mt-2 line-clamp-2 text-sm leading-6 text-slate-600">
                          {service.short_description}
                        </p>
                      </td>

                      <td className="px-5 py-4">
                        <span className="inline-flex rounded-lg bg-blue-50 px-3 py-2 font-mono text-xs font-semibold text-blue-700">
                          {service.icon}
                        </span>
                      </td>

                      <td className="px-5 py-4">
                        <span className="inline-flex rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-700">
                          {service.highlights.length} items
                        </span>
                      </td>

                      <td className="max-w-xs px-5 py-4 text-sm text-slate-600">
                        {service.hero_title}
                      </td>

                      <td className="px-5 py-4 text-right">
                        <div className="flex justify-end gap-2">
                          <Link
                            to={`/admin/services/${service.id}/edit`}
                            title="Edit service"
                            aria-label={`Edit ${service.title}`}
                            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-300 text-slate-600 transition hover:bg-slate-50"
                          >
                            <Pencil className="h-4 w-4" />
                          </Link>

                          <Link
                            to={`/services/${service.slug}`}
                            target="_blank"
                            title="View public service"
                            aria-label={`View ${service.title}`}
                            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-blue-200 text-blue-600 transition hover:bg-blue-50"
                          >
                            <Eye className="h-4 w-4" />
                          </Link>

                          <button
                            type="button"
                            disabled={deletingId === service.id}
                            onClick={() => {
                              void handleDelete(service)
                            }}
                            title="Delete service"
                            aria-label={`Delete ${service.title}`}
                            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-red-200 text-red-600 transition hover:bg-red-50 disabled:cursor-not-allowed disabled:opacity-50"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </section>
    </>
  )
}
