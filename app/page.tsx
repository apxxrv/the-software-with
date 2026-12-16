import { Navbar } from "@/components/navbar"
import { HeroSection } from "@/components/hero-section"
import { SpotlightSection } from "@/components/spotlight-section"
import { LatestNewsSection } from "@/components/latest-news-section"
import { PopularSection } from "@/components/popular-section"
import { CodeSnippetsSection } from "@/components/code-snippets-section"
import { Footer } from "@/components/footer"
import { getFeaturedArticles, getPopularArticles } from "@/lib/api"

export default async function Home() {
  // Fetch data from Supabase
  const [featuredArticles, popularArticles] = await Promise.all([
    getFeaturedArticles(3).catch(() => []),
    getPopularArticles(5).catch(() => []),
  ])

  return (
    <main className="min-h-screen bg-[#0a1929]">
      <Navbar />
      <HeroSection article={featuredArticles[0]} />
      <SpotlightSection articles={featuredArticles} />
      <LatestNewsSection />
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <CodeSnippetsSection />
          </div>
          <div className="lg:col-span-1">
            <PopularSection articles={popularArticles} />
          </div>
        </div>
      </div>
      <Footer />
    </main>
  )
}
