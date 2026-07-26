import {
  BadgeCheck,
  BarChart3,
  BookOpen,
  Layers3,
  BriefcaseBusiness,
  Building2,
  CircleHelp,
  Cpu,
  HeartHandshake,
  Home,
  Images,
  Info,
  LayoutDashboard,
  LogOut,
  Mail,
  Menu,
  MessageSquareQuote,
  MessagesSquare,
  PanelBottom,
  Settings,
  UsersRound,
  Wrench,
} from "lucide-react"
import { NavLink, Outlet, useNavigate } from "react-router-dom"
import { toast } from "sonner"

import ScrollToTop from "@/components/common/ScrollToTop"
import { removeAccessToken } from "@/utils/auth"

export default function AdminLayout() {
  const navigate = useNavigate()

  function handleLogout() {
    removeAccessToken()
    toast.success("Logged out successfully.")
    navigate("/admin/login", { replace: true })
  }

  const navigationItems = [
    {
      title: "Dashboard",
      path: "/admin/dashboard",
      icon: LayoutDashboard,
    },
    {
      title: "Homepage",
      path: "/admin/homepage",
      icon: Home,
    },
    {
      title: "About Page",
      path: "/admin/about",
      icon: Info,
    },
    {
      title: "About Statistics",
      path: "/admin/about-statistics",
      icon: BarChart3,
    },
    {
      title: "About Values",
      path: "/admin/about-values",
      icon: HeartHandshake,
    },
    {
      title: "Navigation",
      path: "/admin/navigation",
      icon: Menu,
    },
    {
      title: "Footer Links",
      path: "/admin/footer-links",
      icon: PanelBottom,
    },
    {
      title: "Site Settings",
      path: "/admin/site-settings",
      icon: Settings,
    },
    {
      title: "Media Library",
      path: "/admin/media",
      icon: Images,
    },
    {
      title: "Homepage FAQs",
      path: "/admin/homepage-faqs",
      icon: CircleHelp,
    },
    {
      title: "Homepage Testimonials",
      path: "/admin/homepage-testimonials",
      icon: MessageSquareQuote,
    },
    {
      title: "Homepage Benefits",
      path: "/admin/homepage-benefits",
      icon: BadgeCheck,
    },
    {
      title: "Homepage Industries",
      path: "/admin/homepage-industries",
      icon: Building2,
    },
    {
      title: "Homepage Statistics",
      path: "/admin/homepage-statistics",
      icon: BarChart3,
    },
    {
      title: "Contact Page",
      path: "/admin/contact-page",
      icon: MessagesSquare,
    },
    {
      title: "Contact Requests",
      path: "/admin/contacts",
      icon: Mail,
    },
    {
      title: "Blogs Page",
      path: "/admin/blog-page",
      icon: BookOpen,
    },
    {
      title: "Blogs",
      path: "/admin/blogs",
      icon: BookOpen,
    },
    {
      title: "Case Studies Page",
      path: "/admin/case-studies-page",
      icon: BriefcaseBusiness,
    },
    {
      title: "Case Studies",
      path: "/admin/case-studies",
      icon: BriefcaseBusiness,
    },
    {
      title: "Services Page",
      path: "/admin/services-page",
      icon: Layers3,
    },
    {
      title: "Services",
      path: "/admin/services",
      icon: Wrench,
    },
    {
      title: "Technologies Page",
      path: "/admin/technology-page",
      icon: Layers3,
    },
    {
      title: "Technologies",
      path: "/admin/technologies",
      icon: Cpu,
    },
    {
      title: "Careers Page",
      path: "/admin/career-page",
      icon: BriefcaseBusiness,
    },
    {
      title: "Job Openings",
      path: "/admin/job-openings",
      icon: BriefcaseBusiness,
    },
    {
      title: "Career Applications",
      path: "/admin/career-applications",
      icon: UsersRound,
    },
  ]

  return (
    <div className="min-h-screen overflow-x-hidden bg-slate-100">
      <ScrollToTop />

      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6">
          <button
            type="button"
            onClick={() => navigate("/admin/dashboard")}
            className="flex items-center gap-3 text-left"
          >
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-600 text-white">
              <LayoutDashboard className="h-5 w-5" />
            </div>

            <div>
              <p className="font-bold text-slate-900">Cubicles Services</p>
              <p className="text-sm text-slate-500">Admin Portal</p>
            </div>
          </button>

          <button
            type="button"
            onClick={handleLogout}
            className="inline-flex items-center rounded-lg bg-slate-900 px-5 py-3 font-semibold text-white transition hover:bg-slate-800"
          >
            <LogOut className="mr-2 h-4 w-4" />
            Logout
          </button>
        </div>
      </header>

      <div className="mx-auto grid max-w-7xl gap-6 px-4 py-6 sm:px-6 lg:grid-cols-[220px_minmax(0,1fr)]">
        <aside className="h-fit rounded-2xl bg-white p-4 shadow-sm">
          <nav className="space-y-2">
            {navigationItems.map((item) => {
              const Icon = item.icon

              return (
                <NavLink
                  key={item.path}
                  to={item.path}
                  className={({ isActive }) =>
                    `flex items-center rounded-xl px-4 py-3 font-semibold transition ${
                      isActive
                        ? "bg-blue-50 text-blue-700"
                        : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
                    }`
                  }
                >
                  <Icon className="mr-3 h-5 w-5" />
                  {item.title}
                </NavLink>
              )
            })}
          </nav>
        </aside>

        <main className="min-w-0">
          <Outlet />
        </main>
      </div>
    </div>
  )
}
