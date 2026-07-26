import { useEffect, useMemo, useState } from "react"
import {
  ArrowRight,
  BookOpen,
  BriefcaseBusiness,
  Cpu,
  Mail,
  Plus,
  UsersRound,
  Wrench,
} from "lucide-react"
import { useNavigate } from "react-router-dom"

import {
  getAdminContacts,
  getAdminDashboardStats,
  type AdminContact,
  type AdminDashboardStats,
} from "@/api/adminApi"
import { getAdminBlogs, type AdminBlog } from "@/api/adminBlogsApi"
import {
  getAdminCareerApplications,
  type AdminCareerApplication,
  type CareerApplicationStatus,
} from "@/api/adminCareerApplicationsApi"
import {
  getAdminCaseStudies,
  type AdminCaseStudy,
} from "@/api/adminCaseStudiesApi"
import { getAdminServices } from "@/api/adminServicesApi"
import { getAdminTechnologies } from "@/api/adminTechnologiesApi"
import AdminStats from "@/components/admin/AdminStats"
import ErrorState from "@/components/common/ErrorState"
import PageLoader from "@/components/common/PageLoader"
import SEO from "@/components/seo/SEO"

type ContentSummary = {
  totalBlogs: number
  publishedBlogs: number
  draftBlogs: number
  totalCaseStudies: number
  publishedCaseStudies: number
  draftCaseStudies: number
  totalServices: number
  totalTechnologies: number
  activeTechnologies: number
  featuredTechnologies: number
  totalApplications: number
}

const emptySummary: ContentSummary = {
  totalBlogs: 0,
  publishedBlogs: 0,
  draftBlogs: 0,
  totalCaseStudies: 0,
  publishedCaseStudies: 0,
  draftCaseStudies: 0,
  totalServices: 0,
  totalTechnologies: 0,
  activeTechnologies: 0,
  featuredTechnologies: 0,
  totalApplications: 0,
}

export default function AdminDashboard() {
  const navigate = useNavigate()

  const [stats, setStats] = useState<AdminDashboardStats | null>(null)
  const [recentContacts, setRecentContacts] = useState<AdminContact[]>([])
  const [recentBlogs, setRecentBlogs] = useState<AdminBlog[]>([])
  const [recentCaseStudies, setRecentCaseStudies] = useState<AdminCaseStudy[]>(
    []
  )
  const [recentApplications, setRecentApplications] = useState<
    AdminCareerApplication[]
  >([])
  const [applications, setApplications] = useState<AdminCareerApplication[]>([])
  const [summary, setSummary] = useState<ContentSummary>(emptySummary)
  const [isLoading, setIsLoading] = useState(true)
  const [hasError, setHasError] = useState(false)

  async function loadDashboard() {
    try {
      setIsLoading(true)
      setHasError(false)

      const [
        statsResponse,
        contactsResponse,
        blogsResponse,
        caseStudiesResponse,
        servicesResponse,
        technologiesResponse,
        applicationsResponse,
      ] = await Promise.all([
        getAdminDashboardStats(),
        getAdminContacts(),
        getAdminBlogs(),
        getAdminCaseStudies(),
        getAdminServices(),
        getAdminTechnologies(),
        getAdminCareerApplications(),
      ])

      const sortedApplications = [...applicationsResponse].sort(
        (first, second) =>
          new Date(second.created_at).getTime() -
          new Date(first.created_at).getTime()
      )

      setStats(statsResponse)
      setRecentContacts(contactsResponse.slice(0, 5))
      setRecentBlogs(blogsResponse.slice(0, 5))
      setRecentCaseStudies(caseStudiesResponse.slice(0, 5))
      setRecentApplications(sortedApplications.slice(0, 5))
      setApplications(applicationsResponse)

      setSummary({
        totalBlogs: blogsResponse.length,
        publishedBlogs: blogsResponse.filter((blog) => blog.is_published)
          .length,
        draftBlogs: blogsResponse.filter((blog) => !blog.is_published).length,
        totalCaseStudies: caseStudiesResponse.length,
        publishedCaseStudies: caseStudiesResponse.filter(
          (caseStudy) => caseStudy.is_published
        ).length,
        draftCaseStudies: caseStudiesResponse.filter(
          (caseStudy) => !caseStudy.is_published
        ).length,
        totalServices: servicesResponse.length,
        totalTechnologies: technologiesResponse.length,
        activeTechnologies: technologiesResponse.filter(
          (technology) => technology.is_active
        ).length,
        featuredTechnologies: technologiesResponse.filter(
          (technology) => technology.is_featured
        ).length,
        totalApplications: applicationsResponse.length,
      })
    } catch (error) {
      console.error(error)
      setHasError(true)
    } finally {
      setIsLoading(false)
    }
  }

  useEffect(() => {
    void loadDashboard()
  }, [])

  const applicationBreakdown = useMemo(
    () => createApplicationBreakdown(applications),
    [applications]
  )

  if (isLoading) {
    return <PageLoader message="Loading dashboard..." />
  }

  if (hasError || !stats) {
    return (
      <ErrorState
        title="Unable to Load Dashboard"
        message="The admin dashboard could not be loaded."
        onRetry={() => {
          void loadDashboard()
        }}
      />
    )
  }

  return (
    <>
      <SEO
        title="Admin Dashboard | Cubicles Services"
        description="Cubicles Services administration dashboard."
      />

      <section>
        <div className="flex flex-col gap-4 rounded-xl bg-white p-5 shadow-sm lg:flex-row lg:items-center lg:justify-between">
          <div>
            <p className="font-semibold tracking-wider text-blue-600 uppercase">
              Admin Portal
            </p>
            <h1 className="mt-1 text-2xl font-bold text-slate-900">
              Dashboard Overview
            </h1>
            <p className="mt-1 text-sm text-slate-600">
              Review website content, enquiries and career applications from one
              place.
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <QuickAction
              label="New Blog"
              onClick={() => navigate("/admin/blogs/create")}
            />
            <QuickAction
              label="New Case Study"
              onClick={() => navigate("/admin/case-studies/create")}
            />
            <QuickAction
              label="New Service"
              onClick={() => navigate("/admin/services/create")}
            />
            <QuickAction
              label="New Technology"
              onClick={() => navigate("/admin/technologies/create")}
            />
          </div>
        </div>

        <div className="mt-4">
          <AdminStats stats={stats} />
        </div>

        <div className="mt-4 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          <DashboardCard
            label="Blogs"
            value={summary.totalBlogs}
            helper={`${summary.publishedBlogs} published · ${summary.draftBlogs} drafts`}
            icon={<BookOpen className="h-6 w-6" />}
            iconClassName="bg-blue-50 text-blue-600"
            onClick={() => navigate("/admin/blogs")}
          />
          <DashboardCard
            label="Case Studies"
            value={summary.totalCaseStudies}
            helper={`${summary.publishedCaseStudies} published · ${summary.draftCaseStudies} drafts`}
            icon={<BriefcaseBusiness className="h-6 w-6" />}
            iconClassName="bg-indigo-50 text-indigo-600"
            onClick={() => navigate("/admin/case-studies")}
          />
          <DashboardCard
            label="Services"
            value={summary.totalServices}
            helper="Public service pages"
            icon={<Wrench className="h-6 w-6" />}
            iconClassName="bg-emerald-50 text-emerald-600"
            onClick={() => navigate("/admin/services")}
          />
          <DashboardCard
            label="Technologies"
            value={summary.totalTechnologies}
            helper={`${summary.activeTechnologies} active · ${summary.featuredTechnologies} featured`}
            icon={<Cpu className="h-6 w-6" />}
            iconClassName="bg-purple-50 text-purple-600"
            onClick={() => navigate("/admin/technologies")}
          />
          <DashboardCard
            label="Career Applications"
            value={summary.totalApplications}
            helper={`${applicationBreakdown.new} new · ${applicationBreakdown.shortlisted} shortlisted`}
            icon={<UsersRound className="h-6 w-6" />}
            iconClassName="bg-amber-50 text-amber-600"
            onClick={() => navigate("/admin/career-applications")}
          />
          <DashboardCard
            label="Unread Enquiries"
            value={stats.unread_contacts}
            helper={`${stats.today_contacts} received today`}
            icon={<Mail className="h-6 w-6" />}
            iconClassName="bg-rose-50 text-rose-600"
            onClick={() => navigate("/admin/contacts")}
          />
        </div>

        <div className="mt-6 grid gap-6 xl:grid-cols-2">
          <DashboardSection
            title="Content Publishing"
            description="Published and draft content distribution."
            onViewAll={() => navigate("/admin/blogs")}
          >
            <div className="space-y-5 p-5">
              <ProgressRow
                label="Published Blogs"
                value={summary.publishedBlogs}
                total={summary.totalBlogs}
              />
              <ProgressRow
                label="Draft Blogs"
                value={summary.draftBlogs}
                total={summary.totalBlogs}
              />
              <ProgressRow
                label="Published Case Studies"
                value={summary.publishedCaseStudies}
                total={summary.totalCaseStudies}
              />
              <ProgressRow
                label="Draft Case Studies"
                value={summary.draftCaseStudies}
                total={summary.totalCaseStudies}
              />
            </div>
          </DashboardSection>

          <DashboardSection
            title="Application Pipeline"
            description="Current career application status."
            onViewAll={() => navigate("/admin/career-applications")}
          >
            <div className="grid gap-3 p-5 sm:grid-cols-2">
              {(
                Object.entries(applicationBreakdown) as [
                  CareerApplicationStatus,
                  number,
                ][]
              ).map(([status, value]) => (
                <div
                  key={status}
                  className="rounded-xl border border-slate-200 bg-slate-50 p-4"
                >
                  <p className="text-xs font-semibold tracking-wide text-slate-500 uppercase">
                    {formatStatus(status)}
                  </p>
                  <p className="mt-2 text-2xl font-bold text-slate-900">
                    {value}
                  </p>
                </div>
              ))}
            </div>
          </DashboardSection>
        </div>

        <div className="mt-6 grid gap-6 xl:grid-cols-2">
          <DashboardSection
            title="Recent Contact Requests"
            description="Latest enquiries submitted through the website."
            onViewAll={() => navigate("/admin/contacts")}
          >
            {recentContacts.length === 0 ? (
              <EmptyState
                icon={<Mail className="h-10 w-10" />}
                title="No Contact Requests"
                message="New customer enquiries will appear here."
              />
            ) : (
              <div className="divide-y divide-slate-100">
                {recentContacts.map((contact) => (
                  <button
                    key={contact.id}
                    type="button"
                    onClick={() => navigate("/admin/contacts")}
                    className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left transition hover:bg-slate-50"
                  >
                    <div className="min-w-0">
                      <div className="flex items-center gap-3">
                        <p className="truncate font-semibold text-slate-900">
                          {contact.full_name}
                        </p>
                        <span
                          className={`shrink-0 rounded-full px-2.5 py-1 text-xs font-semibold ${
                            contact.is_read
                              ? "bg-slate-100 text-slate-600"
                              : "bg-blue-100 text-blue-700"
                          }`}
                        >
                          {contact.is_read ? "Read" : "New"}
                        </span>
                      </div>
                      <p className="mt-1 truncate text-sm text-slate-500">
                        {contact.email}
                        {contact.service ? ` • ${contact.service}` : ""}
                      </p>
                    </div>
                    <DateValue value={contact.created_at} />
                  </button>
                ))}
              </div>
            )}
          </DashboardSection>

          <DashboardSection
            title="Recent Career Applications"
            description="Newest candidates in the hiring pipeline."
            onViewAll={() => navigate("/admin/career-applications")}
          >
            {recentApplications.length === 0 ? (
              <EmptyState
                icon={<UsersRound className="h-10 w-10" />}
                title="No Applications"
                message="New career applications will appear here."
              />
            ) : (
              <div className="divide-y divide-slate-100">
                {recentApplications.map((application) => (
                  <button
                    key={application.id}
                    type="button"
                    onClick={() => navigate("/admin/career-applications")}
                    className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left transition hover:bg-slate-50"
                  >
                    <div className="min-w-0">
                      <div className="flex items-center gap-3">
                        <p className="truncate font-semibold text-slate-900">
                          {application.full_name}
                        </p>
                        <ApplicationStatusBadge status={application.status} />
                      </div>
                      <p className="mt-1 truncate text-sm text-slate-500">
                        {application.position}
                        {application.location
                          ? ` • ${application.location}`
                          : ""}
                      </p>
                    </div>
                    <DateValue value={application.created_at} />
                  </button>
                ))}
              </div>
            )}
          </DashboardSection>

          <DashboardSection
            title="Recent Blogs"
            description="Recently created and updated articles."
            onViewAll={() => navigate("/admin/blogs")}
          >
            {recentBlogs.length === 0 ? (
              <EmptyState
                icon={<BookOpen className="h-10 w-10" />}
                title="No Blogs"
                message="Created articles will appear here."
              />
            ) : (
              <div className="divide-y divide-slate-100">
                {recentBlogs.map((blog) => (
                  <button
                    key={blog.id}
                    type="button"
                    onClick={() => navigate(`/admin/blogs/${blog.id}/edit`)}
                    className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left transition hover:bg-slate-50"
                  >
                    <div className="min-w-0">
                      <div className="flex items-center gap-3">
                        <p className="truncate font-semibold text-slate-900">
                          {blog.title}
                        </p>
                        <StatusBadge isPublished={blog.is_published} />
                      </div>
                      <p className="mt-1 truncate text-sm text-slate-500">
                        {blog.category} • {blog.author}
                      </p>
                    </div>
                    <DateValue value={blog.updated_at} />
                  </button>
                ))}
              </div>
            )}
          </DashboardSection>

          <DashboardSection
            title="Recent Case Studies"
            description="Recently created and updated customer-success stories."
            onViewAll={() => navigate("/admin/case-studies")}
          >
            {recentCaseStudies.length === 0 ? (
              <EmptyState
                icon={<BriefcaseBusiness className="h-10 w-10" />}
                title="No Case Studies"
                message="Created case studies will appear here."
              />
            ) : (
              <div className="divide-y divide-slate-100">
                {recentCaseStudies.map((caseStudy) => (
                  <button
                    key={caseStudy.id}
                    type="button"
                    onClick={() =>
                      navigate(`/admin/case-studies/${caseStudy.id}/edit`)
                    }
                    className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left transition hover:bg-slate-50"
                  >
                    <div className="min-w-0">
                      <div className="flex items-center gap-3">
                        <p className="truncate font-semibold text-slate-900">
                          {caseStudy.title}
                        </p>
                        <StatusBadge isPublished={caseStudy.is_published} />
                      </div>
                      <p className="mt-1 truncate text-sm text-slate-500">
                        {caseStudy.industry} • {caseStudy.service}
                      </p>
                    </div>
                    <DateValue value={caseStudy.updated_at} />
                  </button>
                ))}
              </div>
            )}
          </DashboardSection>
        </div>
      </section>
    </>
  )
}

function QuickAction({
  label,
  onClick,
}: {
  label: string
  onClick: () => void
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="inline-flex items-center rounded-lg border border-blue-200 bg-blue-50 px-4 py-2.5 text-sm font-semibold text-blue-700 transition hover:bg-blue-100"
    >
      <Plus className="mr-2 h-4 w-4" />
      {label}
    </button>
  )
}

type DashboardCardProps = {
  label: string
  value: number
  helper: string
  icon: React.ReactNode
  iconClassName: string
  onClick: () => void
}

function DashboardCard({
  label,
  value,
  helper,
  icon,
  iconClassName,
  onClick,
}: DashboardCardProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="rounded-xl border border-slate-200 bg-white p-5 text-left shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
    >
      <div className="flex items-center justify-between gap-4">
        <div className="min-w-0">
          <p className="text-sm font-medium text-slate-500">{label}</p>
          <p className="mt-2 text-3xl font-bold text-slate-900">{value}</p>
          <p className="mt-2 truncate text-xs text-slate-500">{helper}</p>
        </div>
        <div className={`shrink-0 rounded-xl p-3 ${iconClassName}`}>{icon}</div>
      </div>
    </button>
  )
}

type DashboardSectionProps = {
  title: string
  description: string
  onViewAll: () => void
  children: React.ReactNode
}

function DashboardSection({
  title,
  description,
  onViewAll,
  children,
}: DashboardSectionProps) {
  return (
    <div className="overflow-hidden rounded-xl bg-white shadow-sm">
      <div className="flex items-center justify-between gap-4 border-b border-slate-200 px-5 py-4">
        <div>
          <h2 className="text-lg font-bold text-slate-900">{title}</h2>
          <p className="mt-1 text-sm text-slate-500">{description}</p>
        </div>
        <button
          type="button"
          onClick={onViewAll}
          className="inline-flex shrink-0 items-center text-sm font-semibold text-blue-600 transition hover:text-blue-700"
        >
          View All
          <ArrowRight className="ml-2 h-4 w-4" />
        </button>
      </div>
      {children}
    </div>
  )
}

function ProgressRow({
  label,
  value,
  total,
}: {
  label: string
  value: number
  total: number
}) {
  const percentage = total > 0 ? Math.round((value / total) * 100) : 0

  return (
    <div>
      <div className="flex items-center justify-between gap-4 text-sm">
        <span className="font-medium text-slate-700">{label}</span>
        <span className="font-semibold text-slate-900">
          {value} / {total}
        </span>
      </div>
      <div className="mt-2 h-2.5 overflow-hidden rounded-full bg-slate-100">
        <div
          className="h-full rounded-full bg-blue-600"
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  )
}

type EmptyStateProps = {
  icon: React.ReactNode
  title: string
  message: string
}

function EmptyState({ icon, title, message }: EmptyStateProps) {
  return (
    <div className="px-6 py-14 text-center">
      <div className="mx-auto w-fit text-slate-400">{icon}</div>
      <h3 className="mt-4 text-lg font-bold text-slate-900">{title}</h3>
      <p className="mt-2 text-sm text-slate-500">{message}</p>
    </div>
  )
}

function StatusBadge({ isPublished }: { isPublished: boolean }) {
  return (
    <span
      className={`shrink-0 rounded-full px-2.5 py-1 text-xs font-semibold ${
        isPublished
          ? "bg-green-100 text-green-700"
          : "bg-amber-100 text-amber-700"
      }`}
    >
      {isPublished ? "Published" : "Draft"}
    </span>
  )
}

function ApplicationStatusBadge({
  status,
}: {
  status: CareerApplicationStatus
}) {
  const classNameByStatus: Record<CareerApplicationStatus, string> = {
    new: "bg-blue-100 text-blue-700",
    reviewing: "bg-amber-100 text-amber-700",
    shortlisted: "bg-purple-100 text-purple-700",
    rejected: "bg-red-100 text-red-700",
    hired: "bg-green-100 text-green-700",
  }

  return (
    <span
      className={`shrink-0 rounded-full px-2.5 py-1 text-xs font-semibold ${classNameByStatus[status]}`}
    >
      {formatStatus(status)}
    </span>
  )
}

function DateValue({ value }: { value: string }) {
  return (
    <p className="shrink-0 text-xs text-slate-500">
      {new Date(value).toLocaleDateString("en-GB", {
        day: "2-digit",
        month: "short",
        year: "numeric",
      })}
    </p>
  )
}

function createApplicationBreakdown(
  applications: AdminCareerApplication[]
): Record<CareerApplicationStatus, number> {
  return applications.reduce(
    (summary, application) => {
      summary[application.status] += 1
      return summary
    },
    {
      new: 0,
      reviewing: 0,
      shortlisted: 0,
      rejected: 0,
      hired: 0,
    } satisfies Record<CareerApplicationStatus, number>
  )
}

function formatStatus(status: CareerApplicationStatus): string {
  return status.charAt(0).toUpperCase() + status.slice(1)
}
