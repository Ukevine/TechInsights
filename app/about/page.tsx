import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Mail, Calendar, Users, BookOpen, Award } from "lucide-react"
import Link from "next/link"

const teamMembers = [
  {
    name: "Alex Chen",
    role: "Founder & Lead Writer",
    bio: "Full-stack developer with 10+ years of experience. Passionate about sharing knowledge and building communities.",
    specialties: ["Web Development", "AI/ML", "System Architecture"],
  },
  {
    name: "Sarah Johnson",
    role: "Technical Editor",
    bio: "Former software architect turned technical writer. Specializes in making complex topics accessible.",
    specialties: ["Technical Writing", "DevOps", "Cloud Architecture"],
  },
  {
    name: "Mike Rodriguez",
    role: "Content Strategist",
    bio: "Content marketing expert with a background in software development. Focuses on developer experience.",
    specialties: ["Content Strategy", "Developer Relations", "Community Building"],
  },
]

const achievements = [
  { icon: Users, label: "Community Members", value: "50,000+" },
  { icon: BookOpen, label: "Articles Published", value: "150+" },
  { icon: Award, label: "Industry Awards", value: "5" },
  { icon: Calendar, label: "Years Active", value: "3+" },
]

export default function AboutPage() {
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
              <Link href="/blog" className="text-sm font-medium text-gray-600 hover:text-purple-600">
                Blog
              </Link>
              <Link href="/about" className="text-sm font-medium text-purple-600">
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
      <section className="bg-gradient-to-br from-purple-600 via-blue-600 to-indigo-700 text-white py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-6">About TechInsights</h1>
          <p className="text-xl md:text-2xl mb-8 opacity-90">
            We're on a mission to make technology accessible, understandable, and actionable for developers worldwide.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/contact">
              <Button size="lg" variant="secondary" className="px-8 py-3">
                Get in Touch
              </Button>
            </Link>
            <Link href="/blog">
              <Button
                size="lg"
                variant="outline"
                className="border-white text-white hover:bg-white hover:text-purple-600 px-8 py-3"
              >
                Read Our Blog
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-16 px-4">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-12">Our Story</h2>
          <div className="prose prose-lg max-w-none text-gray-700">
            <p className="text-xl leading-relaxed mb-6">
              TechInsights was born from a simple observation: the technology landscape moves incredibly fast, but
              quality, accessible content that helps developers navigate this complexity is often hard to find.
            </p>
            <p className="text-lg leading-relaxed mb-6">
              Founded in 2021 by a group of passionate developers and technical writers, we set out to create a platform
              that bridges the gap between cutting-edge technology and practical implementation. Our goal is to provide
              in-depth, well-researched content that not only explains what's new but also shows you how to use it
              effectively.
            </p>
            <p className="text-lg leading-relaxed">
              Today, we're proud to serve a community of over 50,000 developers, designers, and tech enthusiasts who
              rely on our content to stay ahead of the curve. From beginner tutorials to advanced architectural
              discussions, we cover the full spectrum of modern web development.
            </p>
          </div>
        </div>
      </section>

      {/* Achievements */}
      <section className="py-16 px-4 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-12">Our Impact</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {achievements.map((achievement, index) => (
              <div key={index} className="text-center">
                <div className="bg-purple-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <achievement.icon className="h-8 w-8 text-purple-600" />
                </div>
                <div className="text-3xl font-bold text-gray-900 mb-2">{achievement.value}</div>
                <div className="text-gray-600">{achievement.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-4">Meet Our Team</h2>
          <p className="text-xl text-gray-600 text-center mb-12 max-w-2xl mx-auto">
            The passionate individuals behind TechInsights, dedicated to bringing you the best content in tech.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {teamMembers.map((member, index) => (
              <Card key={index} className="text-center border-0 shadow-lg">
                <CardHeader>
                  <div className="w-32 h-32 mx-auto mb-4 rounded-full bg-gradient-to-br from-purple-400 to-blue-500 flex items-center justify-center text-white text-2xl font-bold">
                    {member.name
                      .split(" ")
                      .map((n) => n[0])
                      .join("")}
                  </div>
                  <CardTitle className="text-xl">{member.name}</CardTitle>
                  <CardDescription className="text-purple-600 font-medium">{member.role}</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600 mb-4">{member.bio}</p>
                  <div className="flex flex-wrap gap-2 justify-center">
                    {member.specialties.map((specialty) => (
                      <Badge key={specialty} variant="secondary">
                        {specialty}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Mission & Values */}
      <section className="py-16 px-4 bg-gray-50">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-12">Our Mission & Values</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <Card className="border-0 shadow-lg">
              <CardHeader>
                <CardTitle className="text-2xl text-purple-600">Our Mission</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-700">
                  To democratize access to high-quality technical knowledge and empower developers to build better
                  software through comprehensive, practical, and up-to-date content.
                </p>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-lg">
              <CardHeader>
                <CardTitle className="text-2xl text-purple-600">Our Values</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="text-gray-700 space-y-2">
                  <li>
                    • <strong>Quality:</strong> Every piece of content is thoroughly researched and tested
                  </li>
                  <li>
                    • <strong>Accessibility:</strong> Complex topics made simple and understandable
                  </li>
                  <li>
                    • <strong>Community:</strong> Building connections and fostering collaboration
                  </li>
                  <li>
                    • <strong>Innovation:</strong> Staying ahead of the technology curve
                  </li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Contact CTA */}
      <section className="py-16 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-4">Want to Get Involved?</h2>
          <p className="text-xl text-gray-600 mb-8">
            We're always looking for passionate writers, contributors, and community members.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/contact">
              <Button size="lg" className="bg-purple-600 hover:bg-purple-700 px-8 py-3">
                <Mail className="mr-2 h-5 w-5" />
                Contact Us
              </Button>
            </Link>
            <Button size="lg" variant="outline" className="px-8 py-3">
              <Users className="mr-2 h-5 w-5" />
              Join Community
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
}
