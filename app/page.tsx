"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { ArrowRight, Calendar, User, TrendingUp, BookOpen, Users, Mail } from "lucide-react"
import Link from "next/link"

const featuredPosts = [
  {
    id: 1,
    title: "The Future of Web Development: What's Coming in 2024",
    excerpt:
      "Explore the latest trends and technologies shaping the future of web development, from AI integration to new frameworks.",
    author: "Alex Chen",
    date: "2024-01-15",
    category: "Technology",
    readTime: "8 min read",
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
  },
  {
    id: 3,
    title: "The Art of Technical Writing: A Complete Guide",
    excerpt: "Master the skills needed to write clear, engaging technical content that resonates with your audience.",
    author: "Mike Rodriguez",
    date: "2024-01-10",
    category: "Writing",
    readTime: "6 min read",
  },
]

const stats = [
  { icon: BookOpen, label: "Articles", value: "150+" },
  { icon: Users, label: "Readers", value: "50K+" },
  { icon: TrendingUp, label: "Monthly Views", value: "200K+" },
]

export default function HomePage() {
  const [email, setEmail] = useState("")
  const [isSubscribed, setIsSubscribed] = useState(false)
  const [isLoading, setIsLoading] = useState(false)

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!email.trim()) return

    setIsLoading(true)

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1500))

    setIsSubscribed(true)
    setIsLoading(false)
    setEmail("")
  }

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
              <Link href="/" className="text-sm font-medium text-purple-600">
                Home
              </Link>
              <Link href="/blog" className="text-sm font-medium text-gray-600 hover:text-purple-600">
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

      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 text-white py-20 px-4">
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="relative max-w-6xl mx-auto text-center">
          <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-white to-purple-200 bg-clip-text text-transparent">
            TechInsights Blog
          </h1>
          <p className="text-xl md:text-2xl mb-8 text-gray-300 max-w-3xl mx-auto">
            Discover the latest in technology, development, and innovation. Stay ahead with expert insights and
            practical tutorials.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
            <Link href="/blog">
              <Button size="lg" className="bg-purple-600 hover:bg-purple-700 text-white px-8 py-3">
                Explore Articles <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
            <Link href="/about">
              <Button
                variant="outline"
                size="lg"
                className="border-white text-white hover:bg-white hover:text-slate-900 px-8 py-3"
              >
                About Us
              </Button>
            </Link>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-2xl mx-auto">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <stat.icon className="h-8 w-8 mx-auto mb-2 text-purple-300" />
                <div className="text-2xl font-bold">{stat.value}</div>
                <div className="text-gray-300">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Enhanced Newsletter Signup */}
      <section className="py-20 px-4 bg-white relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-purple-600/5 to-blue-600/5"></div>
        <div className="relative max-w-4xl mx-auto text-center">
          {isSubscribed ? (
            <div className="bg-gradient-to-r from-green-500 to-emerald-600 text-white rounded-2xl p-8 shadow-2xl">
              <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">✓</span>
              </div>
              <h2 className="text-4xl font-bold mb-4">Welcome Aboard!</h2>
              <p className="text-xl opacity-90">
                Thank you for subscribing! You'll receive our latest articles and insights directly in your inbox.
              </p>
            </div>
          ) : (
            <>
              <div className="inline-flex items-center gap-2 bg-purple-100 text-purple-700 px-4 py-2 rounded-full text-sm font-medium mb-6">
                <Mail className="h-4 w-4" />
                Join 50,000+ Subscribers
              </div>
              <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
                Stay Ahead of the Curve
              </h2>
              <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
                Get exclusive insights, early access to new articles, and curated tech news delivered to your inbox
                every week.
              </p>
              <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-4 max-w-lg mx-auto mb-6">
                <Input
                  type="email"
                  placeholder="Enter your email address"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="flex-1 h-12 text-lg border-2 border-gray-200 focus:border-purple-500 transition-colors"
                  required
                />
                <Button
                  type="submit"
                  size="lg"
                  className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 h-12 px-8 text-lg font-semibold"
                  disabled={isLoading}
                >
                  {isLoading ? "Subscribing..." : "Subscribe Free"}
                </Button>
              </form>
              <div className="flex items-center justify-center gap-6 text-sm text-gray-500">
                <div className="flex items-center gap-1">
                  <span className="text-green-500">✓</span>
                  Weekly insights
                </div>
                <div className="flex items-center gap-1">
                  <span className="text-green-500">✓</span>
                  No spam ever
                </div>
                <div className="flex items-center gap-1">
                  <span className="text-green-500">✓</span>
                  Unsubscribe anytime
                </div>
              </div>
            </>
          )}
        </div>
      </section>

      {/* Featured Posts */}
      <section className="py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center justify-between mb-12">
            <div>
              <h2 className="text-4xl font-bold mb-4">Featured Articles</h2>
              <p className="text-gray-600">Handpicked stories from our latest publications</p>
            </div>
            <Link href="/blog">
              <Button variant="outline" className="hidden sm:flex">
                View All <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredPosts.map((post) => (
              <Card key={post.id} className="group hover:shadow-xl transition-all duration-300 border-0 shadow-md">
                <div className="relative overflow-hidden rounded-t-lg">
                  <div className="w-full h-48 bg-gradient-to-br from-purple-400 to-blue-500 flex items-center justify-center">
                    <BookOpen className="h-16 w-16 text-white opacity-50" />
                  </div>
                  <Badge className="absolute top-4 left-4 bg-purple-600 hover:bg-purple-700">{post.category}</Badge>
                </div>
                <CardHeader>
                  <CardTitle className="group-hover:text-purple-600 transition-colors line-clamp-2">
                    {post.title}
                  </CardTitle>
                  <CardDescription className="line-clamp-3">{post.excerpt}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center justify-between text-sm text-gray-500">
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
                    <span className="text-purple-600 font-medium">{post.readTime}</span>
                  </div>
                  <Link href={`/blog/${post.id}`}>
                    <Button
                      variant="ghost"
                      className="w-full mt-4 group-hover:bg-purple-50 group-hover:text-purple-600"
                    >
                      Read More <ArrowRight className="ml-2 h-4 w-4" />
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-16 px-4 bg-gradient-to-r from-gray-50 to-blue-50">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-4">What Our Readers Say</h2>
          <p className="text-xl text-gray-600 text-center mb-12">Trusted by developers worldwide</p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                name: "Sarah Chen",
                role: "Senior Developer at Google",
                content:
                  "TechInsights has become my go-to resource for staying updated with the latest web development trends. The quality of content is exceptional.",
                rating: 5,
              },
              {
                name: "Mike Rodriguez",
                role: "CTO at StartupXYZ",
                content:
                  "The in-depth tutorials and practical examples have helped our entire development team level up their skills. Highly recommended!",
                rating: 5,
              },
              {
                name: "Emily Johnson",
                role: "Full Stack Developer",
                content:
                  "I love how complex topics are broken down into digestible, actionable insights. This blog has accelerated my learning journey significantly.",
                rating: 5,
              },
            ].map((testimonial, index) => (
              <Card key={index} className="border-0 shadow-lg hover:shadow-xl transition-all duration-300 bg-white">
                <CardContent className="p-6">
                  <div className="flex mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <span key={i} className="text-yellow-400 text-lg">
                        ★
                      </span>
                    ))}
                  </div>
                  <p className="text-gray-700 mb-4 italic">"{testimonial.content}"</p>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-gradient-to-r from-purple-600 to-blue-600 rounded-full flex items-center justify-center text-white font-semibold">
                      {testimonial.name
                        .split(" ")
                        .map((n) => n[0])
                        .join("")}
                    </div>
                    <div>
                      <div className="font-semibold text-gray-900">{testimonial.name}</div>
                      <div className="text-sm text-gray-600">{testimonial.role}</div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 px-4 bg-gradient-to-r from-purple-600 to-blue-600 text-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Ready to Start Your Journey?</h2>
          <p className="text-xl mb-8 opacity-90">Explore our articles and stay updated with the latest in tech.</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/blog">
              <Button size="lg" variant="secondary" className="px-8 py-3">
                Browse Articles
              </Button>
            </Link>
            <Link href="/contact">
              <Button
                size="lg"
                variant="outline"
                className="border-white text-white hover:bg-white hover:text-purple-600 px-8 py-3"
              >
                Get in Touch
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white">
        <div className="max-w-6xl mx-auto px-4 py-12">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="md:col-span-2">
              <Link href="/" className="flex items-center space-x-2 mb-4">
                <div className="bg-gradient-to-r from-purple-600 to-blue-600 text-white p-2 rounded-lg">
                  <BookOpen className="h-6 w-6" />
                </div>
                <span className="font-bold text-xl">TechInsights</span>
              </Link>
              <p className="text-gray-400 mb-6 max-w-md">
                Empowering developers with in-depth articles, tutorials, and insights on the latest technologies.
              </p>
              <p className="text-gray-400 text-sm">Contact: uwasek21@gmail.com</p>
            </div>

            <div>
              <h4 className="font-semibold mb-4">Content</h4>
              <ul className="space-y-2">
                <li>
                  <Link href="/blog" className="text-gray-400 hover:text-white">
                    Blog
                  </Link>
                </li>
                <li>
                  <Link href="/blog" className="text-gray-400 hover:text-white">
                    Categories
                  </Link>
                </li>
                <li>
                  <Link href="/blog" className="text-gray-400 hover:text-white">
                    Featured
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold mb-4">Company</h4>
              <ul className="space-y-2">
                <li>
                  <Link href="/about" className="text-gray-400 hover:text-white">
                    About
                  </Link>
                </li>
                <li>
                  <Link href="/contact" className="text-gray-400 hover:text-white">
                    Contact
                  </Link>
                </li>
                <li>
                  <Link href="/contact" className="text-gray-400 hover:text-white">
                    Careers
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          <div className="border-t border-gray-800 mt-8 pt-8 text-center">
            <p className="text-gray-400 text-sm">© 2024 TechInsights. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
