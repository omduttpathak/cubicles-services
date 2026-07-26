import { useEffect, useMemo, useState } from "react"
import { ArrowRight, CalendarDays, Search } from "lucide-react"
import { Link } from "react-router-dom"

import { getBlogs, type Blog } from "@/api/blogsApi"
import { getBlogPageSettings, type BlogPageSettings } from "@/api/blogPageApi"
import ErrorState from "@/components/common/ErrorState"
import PageLoader from "@/components/common/PageLoader"
import SEO from "@/components/seo/SEO"

export default function Blogs() {
  const [blogs, setBlogs] = useState<Blog[]>([])
  const [settings, setSettings] = useState<BlogPageSettings | null>(null)

  const [searchTerm, setSearchTerm] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("all")

  const [isLoading, setIsLoading] = useState(true)
  const [hasError, setHasError] = useState(false)

  async function loadPage() {
    try {
      setIsLoading(true)
      setHasError(false)

      const [blogsResponse, settingsResponse] = await Promise.all([
        getBlogs(),
        getBlogPageSettings(),
      ])

      setBlogs(blogsResponse)
      setSettings(settingsResponse)
    } catch (error) {
      console.error(error)
      setHasError(true)
    } finally {
      setIsLoading(false)
    }
  }

  useEffect(() => {
    void loadPage()
  }, [])

  const categories = useMemo(() => {
    return Array.from(new Set(blogs.map((blog) => blog.category))).sort()
  }, [blogs])

  const filteredBlogs = useMemo(() => {
    const keyword = searchTerm.toLowerCase().trim()

    return blogs.filter((blog) => {
      const matchesSearch =
        !keyword ||
        blog.title.toLowerCase().includes(keyword) ||
        blog.excerpt.toLowerCase().includes(keyword) ||
        blog.category.toLowerCase().includes(keyword) ||
        blog.author.toLowerCase().includes(keyword)

      const matchesCategory =
        selectedCategory === "all" || blog.category === selectedCategory

      return matchesSearch && matchesCategory
    })
  }, [blogs, searchTerm, selectedCategory])

  if (isLoading) {
    return <PageLoader message="Loading articles..." />
  }

  if (hasError || !settings) {
    return (
      <ErrorState
        title="Unable to Load Blogs"
        message="The latest articles could not be loaded."
        onRetry={() => {
          void loadPage()
        }}
      />
    )
  }

  const hasFilters = Boolean(searchTerm || selectedCategory !== "all")

  return (
    <>
      <SEO title={settings.seo_title} description={settings.seo_description} />

      {settings.show_hero && (
        <section className="bg-slate-950 py-20 text-white">
          <div className="container mx-auto px-6 text-center">
            <p className="font-semibold tracking-wider text-blue-400 uppercase">
              {settings.hero_eyebrow}
            </p>

            <h1 className="mt-4 text-4xl font-bold md:text-5xl">
              {settings.hero_title}
            </h1>

            <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-slate-300">
              {settings.hero_description}
            </p>
          </div>
        </section>
      )}

      {settings.show_articles && (
        <section className="bg-slate-50 py-20">
          <div className="container mx-auto px-6">
            {settings.show_filters && (
              <div className="mb-10 flex flex-col gap-4 rounded-2xl bg-white p-5 shadow-sm lg:flex-row lg:items-center">
                <div className="relative w-full max-w-xl">
                  <Search className="absolute top-1/2 left-4 h-5 w-5 -translate-y-1/2 text-slate-400" />

                  <input
                    type="text"
                    value={searchTerm}
                    onChange={(event) => setSearchTerm(event.target.value)}
                    placeholder={settings.search_placeholder}
                    className="w-full rounded-xl border border-slate-300 py-3 pr-4 pl-12 transition outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                  />
                </div>

                <select
                  value={selectedCategory}
                  onChange={(event) => setSelectedCategory(event.target.value)}
                  className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-slate-700 transition outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 lg:max-w-xs"
                >
                  <option value="all">{settings.all_categories_label}</option>

                  {categories.map((category) => (
                    <option key={category} value={category}>
                      {category}
                    </option>
                  ))}
                </select>

                {hasFilters && (
                  <button
                    type="button"
                    onClick={() => {
                      setSearchTerm("")
                      setSelectedCategory("all")
                    }}
                    className="rounded-xl border border-slate-300 px-5 py-3 font-semibold text-slate-700 transition hover:bg-slate-50"
                  >
                    {settings.clear_filters_text}
                  </button>
                )}
              </div>
            )}

            {filteredBlogs.length === 0 ? (
              <div className="rounded-2xl bg-white px-6 py-16 text-center shadow-sm">
                <h2 className="text-2xl font-bold text-slate-900">
                  {settings.empty_title}
                </h2>

                <p className="mt-3 text-slate-600">
                  {hasFilters
                    ? settings.filtered_empty_description
                    : settings.empty_description}
                </p>
              </div>
            ) : (
              <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-3">
                {filteredBlogs.map((blog) => (
                  <article
                    key={blog.id}
                    className="group flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl"
                  >
                    {blog.imageUrl ? (
                      <img
                        src={blog.imageUrl}
                        alt={blog.title}
                        className="h-52 w-full object-cover"
                      />
                    ) : (
                      <div className="flex h-52 items-center justify-center bg-gradient-to-br from-slate-900 to-blue-700 px-8 text-center">
                        <p className="text-2xl font-bold text-white">
                          {blog.category}
                        </p>
                      </div>
                    )}

                    <div className="flex flex-1 flex-col p-7">
                      <span className="w-fit rounded-full bg-blue-100 px-3 py-1 text-sm font-semibold text-blue-700">
                        {blog.category}
                      </span>

                      <h2 className="mt-5 text-2xl leading-8 font-bold text-slate-900">
                        {blog.title}
                      </h2>

                      <p className="mt-4 line-clamp-3 leading-7 text-slate-600">
                        {blog.excerpt}
                      </p>

                      {settings.show_date && (
                        <div className="mt-6 flex items-center gap-2 text-sm text-slate-500">
                          <CalendarDays className="h-4 w-4" />

                          {new Date(blog.publishedAt).toLocaleDateString(
                            "en-GB",
                            {
                              day: "2-digit",
                              month: "long",
                              year: "numeric",
                            }
                          )}
                        </div>
                      )}

                      {settings.show_author && (
                        <p className="mt-2 text-sm text-slate-500">
                          {settings.author_prefix} {blog.author}
                        </p>
                      )}

                      <Link
                        to={`/blogs/${blog.slug}`}
                        className="mt-7 inline-flex items-center font-semibold text-blue-600 transition group-hover:text-blue-700"
                      >
                        {settings.read_button_text}
                        <ArrowRight className="ml-2 h-4 w-4 transition group-hover:translate-x-1" />
                      </Link>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </div>
        </section>
      )}
    </>
  )
}
