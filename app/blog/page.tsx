"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Calendar, User, Search, BookOpen, Heart, MessageCircle } from "lucide-react"
import Link from "next/link"

const blogPosts = [
  {
    id: 1,
    title: "The Future of Web Development: What's Coming in 2024",
    excerpt:
      "Explore the latest trends and technologies shaping the future of web development, from AI integration to new frameworks.",
    author: "Alex Chen",
    date: "2024-01-15",
    category: "Technology",
    readTime: "8 min read",
    featured: true,
    likes: 247,
    comments: 23,
  },
  {
    id: 2,
    title: "Building Scalable Applications with Modern Architecture",
    excerpt:
      "Learn how to design and build applications that can handle millions of users with modern architectural patterns.",
    author: "Sarah Johnson",
    date: "2024-01-12",
    category: "Architecture",
    readTime: "12 min read",
    featured: true,
    likes: 185,
    comments: 15,
  },
  {
    id: 3,
    title: "The Art of Technical Writing: A Complete Guide",
    excerpt: "Master the skills needed to write clear, engaging technical content that resonates with your audience.",
    author: "Mike Rodriguez",
    date: "2024-01-10",
    category: "Writing",
    readTime: "6 min read",
    featured: true,
    likes: 320,
    comments: 31,
  },
  {
    id: 4,
    title: "Understanding React Server Components",
    excerpt: "Deep dive into React Server Components and how they're changing the way we build React applications.",
    author: "Emma Wilson",
    date: "2024-01-08",
    category: "React",
    readTime: "10 min read",
    featured: false,
    likes: 95,
    comments: 8,
  },
  {
    id: 5,
    title: "CSS Grid vs Flexbox: When to Use What",
    excerpt: "A comprehensive comparison of CSS Grid and Flexbox with practical examples and use cases.",
    author: "David Kim",
    date: "2024-01-05",
    category: "CSS",
    readTime: "7 min read",
    featured: false,
    likes: 160,
    comments: 12,
  },
  {
    id: 6,
    title: "Database Design Best Practices",
    excerpt:
      "Learn the fundamental principles of database design and how to create efficient, scalable database schemas.",
    author: "Lisa Zhang",
    date: "2024-01-03",
    category: "Database",
    readTime: "15 min read",
    featured: false,
    likes: 280,
    comments: 25,
  },
]

const categories = ["All", "Technology", "Architecture", "Writing", "React", "CSS", "Database"]

export default function BlogPage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("All")

  const filteredPosts = blogPosts.filter((post) => {
    const matchesSearch =
      post.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      post.excerpt.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesCategory = selectedCategory === "All" || post.category === selectedCategory
    return matchesSearch && matchesCategory
  })

  return (
    <div className="min-h-screen">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 w-full border-b bg-white/95 backdrop-blur">
        <div className="max-w-6xl mx-auto px-4">
          <div className="flex h-16 items-center justify-between">
            <Link href="/" className="flex items-center space-x-2">
              <div className="bg-gradient-to-r from-purple-600 to-blue-600 text-white p-2 rounded-lg">
                <BookOpen className="h-6 w-6" />
              </div>
              <span className="font-bold text-xl bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
                TechInsights
              </span>
            </Link>

            <div className="hidden md:flex items-center space-x-8">
              <Link href="/" className="text-sm font-medium text-gray-600 hover:text-purple-600">
                Home
              </Link>
              <Link href="/blog" className="text-sm font-medium text-purple-600">
                Blog
              </Link>
              <Link href="/about" className="text-sm font-medium text-gray-600 hover:text-purple-600">
                About
              </Link>
              <Link href="/contact" className="text-sm font-medium text-gray-600 hover:text-purple-600">
                Contact
              </Link>
            </div>

            <Button size="sm" className="bg-purple-600 hover:bg-purple-700">
              Subscribe
            </Button>
          </div>
        </div>
      </nav>

      <div className="py-8 px-4">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">Our Blog</h1>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Insights, tutorials, and thoughts on technology, development, and innovation.
            </p>
          </div>

          {/* Search and Filter */}
          <div className="flex flex-col md:flex-row gap-4 mb-8">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
              <Input
                placeholder="Search articles..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
            <div className="flex gap-2 flex-wrap">
              {categories.map((category) => (
                <Button
                  key={category}
                  variant={selectedCategory === category ? "default" : "outline"}
                  size="sm"
                  onClick={() => setSelectedCategory(category)}
                  className={selectedCategory === category ? "bg-purple-600 hover:bg-purple-700" : ""}
                >
                  {category}
                </Button>
              ))}
            </div>
          </div>

          {/* Results count */}
          <div className="mb-8">
            <p className="text-gray-600">
              Showing {filteredPosts.length} article{filteredPosts.length !== 1 ? "s" : ""}
              {selectedCategory !== "All" && ` in ${selectedCategory}`}
              {searchTerm && ` matching "${searchTerm}"`}
            </p>
          </div>

          {/* Blog Posts Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredPosts.map((post) => (
              <Card key={post.id} className="group hover:shadow-xl transition-all duration-300 border-0 shadow-md">
                <div className="relative overflow-hidden rounded-t-lg">
                  <div className="w-full h-48 bg-gradient-to-br from-purple-400 to-blue-500 flex items-center justify-center">
                    <BookOpen className="h-16 w-16 text-white opacity-50" />
                  </div>
                  <div className="absolute top-4 left-4 flex gap-2">
                    <Badge className="bg-purple-600 hover:bg-purple-700">{post.category}</Badge>
                    {post.featured && <Badge variant="secondary">Featured</Badge>}
                  </div>
                </div>
                <CardHeader>
                  <CardTitle className="group-hover:text-purple-600 transition-colors line-clamp-2">
                    {post.title}
                  </CardTitle>
                  <CardDescription className="line-clamp-3">{post.excerpt}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center justify-between text-sm text-gray-500 mb-4">
                    <div className="flex items-center gap-4">
                      <div className="flex items-center gap-1">
                        <User className="h-4 w-4" />
                        {post.author}
                      </div>
                      <div className="flex items-center gap-1">
                        <Calendar className="h-4 w-4" />
                        {new Date(post.date).toLocaleDateString()}
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="flex items-center gap-1 text-red-500">
                        <Heart className="h-4 w-4" />
                        {post.likes}
                      </div>
                      <div className="flex items-center gap-1 text-blue-500">
                        <MessageCircle className="h-4 w-4" />
                        {post.comments}
                      </div>
                    </div>
                  </div>
                  <Link href={`/blog/${post.id}`}>
                    <Button variant="ghost" className="w-full group-hover:bg-purple-50 group-hover:text-purple-600">
                      Read Article
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* No results */}
          {filteredPosts.length === 0 && (
            <div className="text-center py-12">
              <p className="text-gray-500 text-lg">No articles found matching your criteria.</p>
              <Button
                variant="outline"
                onClick={() => {
                  setSearchTerm("")
                  setSelectedCategory("All")
                }}
                className="mt-4"
              >
                Clear Filters
              </Button>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
