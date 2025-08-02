"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Calendar, Clock, ArrowLeft, Share2, Heart, MessageCircle, BookOpen, ThumbsUp, Reply } from "lucide-react"
import Link from "next/link"

const blogPost = {
  id: 1,
  title: "The Future of Web Development: What's Coming in 2024",
  content: `
    <p>The web development landscape is constantly evolving, and 2024 promises to bring some exciting changes that will reshape how we build and interact with web applications. In this comprehensive guide, we'll explore the key trends and technologies that are set to define the future of web development.</p>

    <h2>AI-Powered Development Tools</h2>
    <p>Artificial Intelligence is revolutionizing the way we write code. From intelligent code completion to automated testing and bug detection, AI tools are becoming indispensable for modern developers. GitHub Copilot, ChatGPT, and other AI assistants are not just helping with code generation but also with documentation, code reviews, and architectural decisions.</p>

    <h2>The Rise of Edge Computing</h2>
    <p>Edge computing is moving processing closer to users, reducing latency and improving performance. Platforms like Vercel Edge Functions, Cloudflare Workers, and AWS Lambda@Edge are making it easier than ever to deploy code at the edge. This shift is particularly important for global applications that need to provide consistent performance worldwide.</p>

    <h2>WebAssembly (WASM) Goes Mainstream</h2>
    <p>WebAssembly is finally reaching mainstream adoption, allowing developers to run high-performance applications in the browser using languages like Rust, C++, and Go. This opens up new possibilities for web applications, from complex data processing to gaming and multimedia applications.</p>

    <h2>Server Components and Streaming</h2>
    <p>React Server Components are changing how we think about client-server boundaries. By allowing components to run on the server and stream to the client, we can build faster, more efficient applications with better SEO and user experience.</p>

    <h2>The Evolution of CSS</h2>
    <p>CSS continues to evolve with new features like container queries, cascade layers, and improved grid capabilities. These additions make it easier to create responsive, maintainable stylesheets without relying heavily on JavaScript frameworks.</p>

    <h2>Conclusion</h2>
    <p>The future of web development is bright, with new technologies and approaches that promise to make development more efficient and applications more powerful. As we move through 2024, staying updated with these trends will be crucial for any web developer looking to remain competitive in the field.</p>
  `,
  author: "Alex Chen",
  date: "2024-01-15",
  category: "Technology",
  readTime: "8 min read",
  tags: ["Web Development", "AI", "Edge Computing", "WebAssembly", "React"],
}

export default function BlogPostPage() {
  const [liked, setLiked] = useState(false)
  const [likeCount, setLikeCount] = useState(247)
  const [comments, setComments] = useState<any[]>([])
  const [newComment, setNewComment] = useState("")
  const [commentAuthor, setCommentAuthor] = useState("")
  const [commentEmail, setCommentEmail] = useState("")
  const [replyingTo, setReplyingTo] = useState<number | null>(null)
  const [replyContent, setReplyContent] = useState("")

  const handleLike = () => {
    setLiked(!liked)
    setLikeCount((prev) => (liked ? prev - 1 : prev + 1))
  }

  const handleCommentSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!newComment.trim() || !commentAuthor.trim()) return

    const comment = {
      id: Date.now(),
      author: commentAuthor,
      email: commentEmail,
      content: newComment,
      date: new Date().toISOString().split("T")[0],
      likes: 0,
      replies: [],
    }

    setComments([comment, ...comments])
    setNewComment("")
    setCommentAuthor("")
    setCommentEmail("")
  }

  const handleReplySubmit = (commentId: number) => {
    if (!replyContent.trim()) return

    const reply = {
      id: Date.now(),
      author: "Anonymous",
      content: replyContent,
      date: new Date().toISOString().split("T")[0],
      likes: 0,
    }

    setComments(
      comments.map((comment) =>
        comment.id === commentId ? { ...comment, replies: [...comment.replies, reply] } : comment,
      ),
    )
    setReplyContent("")
    setReplyingTo(null)
  }

  const handleCommentLike = (commentId: number) => {
    setComments(
      comments.map((comment) => (comment.id === commentId ? { ...comment, likes: comment.likes + 1 } : comment)),
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 w-full border-b bg-white/95 backdrop-blur shadow-sm">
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
              <Link href="/" className="text-sm font-medium text-gray-600 hover:text-purple-600 transition-colors">
                Home
              </Link>
              <Link href="/blog" className="text-sm font-medium text-purple-600">
                Blog
              </Link>
              <Link href="/about" className="text-sm font-medium text-gray-600 hover:text-purple-600 transition-colors">
                About
              </Link>
              <Link
                href="/contact"
                className="text-sm font-medium text-gray-600 hover:text-purple-600 transition-colors"
              >
                Contact
              </Link>
            </div>

            <Button size="sm" className="bg-purple-600 hover:bg-purple-700 transition-colors">
              Subscribe
            </Button>
          </div>
        </div>
      </nav>

      {/* Back Button */}
      <div className="max-w-4xl mx-auto px-4 py-6">
        <Link href="/blog">
          <Button variant="ghost" className="mb-6 hover:bg-purple-50 transition-colors">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Blog
          </Button>
        </Link>
      </div>

      {/* Hero Image */}
      <div className="relative h-96 mb-8 mx-4">
        <div className="w-full h-full bg-gradient-to-br from-purple-600 via-blue-600 to-indigo-700 rounded-2xl flex items-center justify-center shadow-2xl">
          <BookOpen className="h-32 w-32 text-white opacity-30" />
        </div>
        <div className="absolute inset-0 bg-black/20 rounded-2xl"></div>
      </div>

      {/* Article Content */}
      <article className="max-w-4xl mx-auto px-4 pb-12">
        {/* Header */}
        <header className="mb-8">
          <div className="flex flex-wrap gap-2 mb-6">
            <Badge className="bg-purple-600 hover:bg-purple-700 text-white px-3 py-1">{blogPost.category}</Badge>
            {blogPost.tags.map((tag) => (
              <Badge key={tag} variant="secondary" className="px-3 py-1">
                {tag}
              </Badge>
            ))}
          </div>

          <h1 className="text-4xl md:text-5xl font-bold mb-6 leading-tight text-gray-900">{blogPost.title}</h1>

          <div className="flex flex-wrap items-center gap-6 text-gray-600 mb-8">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 bg-purple-600 rounded-full flex items-center justify-center text-white font-semibold">
                {blogPost.author
                  .split(" ")
                  .map((n) => n[0])
                  .join("")}
              </div>
              <span className="font-medium">{blogPost.author}</span>
            </div>
            <div className="flex items-center gap-2">
              <Calendar className="h-5 w-5" />
              <span>
                {new Date(blogPost.date).toLocaleDateString("en-US", {
                  year: "numeric",
                  month: "long",
                  day: "numeric",
                })}
              </span>
            </div>
            <div className="flex items-center gap-2">
              <Clock className="h-5 w-5" />
              <span>{blogPost.readTime}</span>
            </div>
          </div>

          {/* Enhanced Social Actions */}
          <div className="flex items-center gap-4 mb-8 p-4 bg-white rounded-xl shadow-sm border">
            <Button
              variant={liked ? "default" : "outline"}
              size="sm"
              onClick={handleLike}
              className={`transition-all ${liked ? "bg-red-500 hover:bg-red-600 text-white" : "hover:bg-red-50 hover:text-red-600 hover:border-red-200"}`}
            >
              <Heart className={`h-4 w-4 mr-2 ${liked ? "fill-current" : ""}`} />
              {likeCount} Likes
            </Button>
            <Button
              variant="outline"
              size="sm"
              className="hover:bg-blue-50 hover:text-blue-600 hover:border-blue-200 transition-all"
            >
              <Share2 className="h-4 w-4 mr-2" />
              Share
            </Button>
            <Button
              variant="outline"
              size="sm"
              className="hover:bg-green-50 hover:text-green-600 hover:border-green-200 transition-all"
            >
              <MessageCircle className="h-4 w-4 mr-2" />
              {comments.length} Comments
            </Button>
          </div>
        </header>

        <div className="border-t border-gray-200 mb-8"></div>

        {/* Article Body */}
        <div
          className="prose prose-lg max-w-none bg-white p-8 rounded-xl shadow-sm"
          dangerouslySetInnerHTML={{ __html: blogPost.content }}
        />

        <div className="border-t border-gray-200 my-12"></div>

        {/* Enhanced Author Bio */}
        <div className="bg-gradient-to-r from-purple-50 to-blue-50 rounded-xl p-8 mb-12 border border-purple-100">
          <div className="flex items-start gap-6">
            <div className="w-20 h-20 bg-gradient-to-r from-purple-600 to-blue-600 rounded-full flex items-center justify-center text-white font-bold text-2xl shadow-lg">
              {blogPost.author
                .split(" ")
                .map((n) => n[0])
                .join("")}
            </div>
            <div className="flex-1">
              <h3 className="font-bold text-2xl mb-3 text-gray-900">{blogPost.author}</h3>
              <p className="text-gray-700 mb-4 leading-relaxed">
                Senior Full Stack Developer with 8+ years of experience in building scalable web applications.
                Passionate about emerging technologies and sharing knowledge with developers worldwide. Specializes in
                React, Node.js, and cloud architecture.
              </p>
              <div className="flex gap-3">
                <Button
                  variant="outline"
                  size="sm"
                  className="hover:bg-purple-50 hover:text-purple-600 transition-colors"
                >
                  Follow Author
                </Button>
                <Button variant="outline" size="sm" className="hover:bg-blue-50 hover:text-blue-600 transition-colors">
                  View Profile
                </Button>
              </div>
            </div>
          </div>
        </div>

        {/* Comments Section */}
        <div className="bg-white rounded-xl shadow-sm border p-8 mb-8">
          <h3 className="text-2xl font-bold mb-6 flex items-center gap-2">
            <MessageCircle className="h-6 w-6 text-purple-600" />
            Comments ({comments.length})
          </h3>

          {/* Add Comment Form */}
          <form onSubmit={handleCommentSubmit} className="mb-8 p-6 bg-gray-50 rounded-lg">
            <h4 className="font-semibold mb-4 text-gray-900">Leave a Comment</h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              <Input
                placeholder="Your name *"
                value={commentAuthor}
                onChange={(e) => setCommentAuthor(e.target.value)}
                className="bg-white"
                required
              />
              <Input
                placeholder="Your email (optional)"
                type="email"
                value={commentEmail}
                onChange={(e) => setCommentEmail(e.target.value)}
                className="bg-white"
              />
            </div>
            <Textarea
              placeholder="Share your thoughts..."
              value={newComment}
              onChange={(e) => setNewComment(e.target.value)}
              rows={4}
              className="mb-4 bg-white"
              required
            />
            <Button type="submit" className="bg-purple-600 hover:bg-purple-700">
              <MessageCircle className="h-4 w-4 mr-2" />
              Post Comment
            </Button>
          </form>

          {/* Comments List */}
          {comments.length === 0 ? (
            <div className="text-center py-8 text-gray-500">
              <MessageCircle className="h-12 w-12 mx-auto mb-4 opacity-50" />
              <p className="text-lg">No comments yet. Be the first to share your thoughts!</p>
            </div>
          ) : (
            <div className="space-y-6">
              {comments.map((comment) => (
                <div key={comment.id} className="border-l-4 border-purple-200 pl-6 py-4">
                  <div className="flex items-start gap-4">
                    <Avatar className="w-10 h-10">
                      <AvatarFallback className="bg-purple-100 text-purple-600 font-semibold">
                        {comment.author
                          .split(" ")
                          .map((n: string) => n[0])
                          .join("")}
                      </AvatarFallback>
                    </Avatar>
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <span className="font-semibold text-gray-900">{comment.author}</span>
                        <span className="text-sm text-gray-500">{new Date(comment.date).toLocaleDateString()}</span>
                      </div>
                      <p className="text-gray-700 mb-3 leading-relaxed">{comment.content}</p>
                      <div className="flex items-center gap-4">
                        <Button
                          variant="ghost"
                          size="sm"
                          className="text-gray-500 hover:text-purple-600 p-0"
                          onClick={() => handleCommentLike(comment.id)}
                        >
                          <ThumbsUp className="h-4 w-4 mr-1" />
                          {comment.likes}
                        </Button>
                        <Button
                          variant="ghost"
                          size="sm"
                          className="text-gray-500 hover:text-purple-600 p-0"
                          onClick={() => setReplyingTo(replyingTo === comment.id ? null : comment.id)}
                        >
                          <Reply className="h-4 w-4 mr-1" />
                          Reply
                        </Button>
                      </div>

                      {/* Reply Form */}
                      {replyingTo === comment.id && (
                        <div className="mt-4 p-4 bg-gray-50 rounded-lg">
                          <Textarea
                            placeholder="Write a reply..."
                            value={replyContent}
                            onChange={(e) => setReplyContent(e.target.value)}
                            rows={3}
                            className="mb-3 bg-white"
                          />
                          <div className="flex gap-2">
                            <Button
                              size="sm"
                              onClick={() => handleReplySubmit(comment.id)}
                              className="bg-purple-600 hover:bg-purple-700"
                            >
                              Reply
                            </Button>
                            <Button variant="outline" size="sm" onClick={() => setReplyingTo(null)}>
                              Cancel
                            </Button>
                          </div>
                        </div>
                      )}

                      {/* Replies */}
                      {comment.replies && comment.replies.length > 0 && (
                        <div className="mt-4 space-y-4">
                          {comment.replies.map((reply: any) => (
                            <div key={reply.id} className="flex items-start gap-3 ml-6 p-3 bg-gray-50 rounded-lg">
                              <Avatar className="w-8 h-8">
                                <AvatarFallback className="bg-blue-100 text-blue-600 font-semibold text-sm">
                                  {reply.author
                                    .split(" ")
                                    .map((n: string) => n[0])
                                    .join("")}
                                </AvatarFallback>
                              </Avatar>
                              <div className="flex-1">
                                <div className="flex items-center gap-2 mb-1">
                                  <span className="font-medium text-gray-900 text-sm">{reply.author}</span>
                                  <span className="text-xs text-gray-500">
                                    {new Date(reply.date).toLocaleDateString()}
                                  </span>
                                </div>
                                <p className="text-gray-700 text-sm leading-relaxed">{reply.content}</p>
                                <Button
                                  variant="ghost"
                                  size="sm"
                                  className="text-gray-500 hover:text-purple-600 p-0 mt-1"
                                >
                                  <ThumbsUp className="h-3 w-3 mr-1" />
                                  {reply.likes}
                                </Button>
                              </div>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Enhanced Newsletter CTA */}
        <NewsletterCTA />
      </article>
    </div>
  )
}

function NewsletterCTA() {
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

  if (isSubscribed) {
    return (
      <div className="bg-gradient-to-r from-green-500 to-emerald-600 text-white rounded-2xl p-8 text-center shadow-2xl">
        <div className="max-w-2xl mx-auto">
          <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4">
            <span className="text-2xl">✓</span>
          </div>
          <h3 className="text-3xl font-bold mb-4">Welcome Aboard!</h3>
          <p className="text-lg opacity-90">
            Thank you for subscribing! You'll receive our latest articles and insights directly in your inbox.
          </p>
        </div>
      </div>
    )
  }

  return (
    <div className="bg-gradient-to-r from-purple-600 via-blue-600 to-indigo-600 text-white rounded-2xl p-8 text-center shadow-2xl">
      <div className="max-w-2xl mx-auto">
        <h3 className="text-3xl font-bold mb-4">Never Miss an Update</h3>
        <p className="mb-6 opacity-90 text-lg">
          Get the latest articles, tutorials, and tech insights delivered to your inbox weekly.
        </p>
        <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
          <input
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="flex-1 px-4 py-3 rounded-lg text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-white/50"
            required
          />
          <Button type="submit" variant="secondary" size="lg" className="px-6 py-3 font-semibold" disabled={isLoading}>
            {isLoading ? "Subscribing..." : "Subscribe Now"}
          </Button>
        </form>
        <p className="text-sm opacity-75 mt-4">Join 50,000+ developers • No spam • Unsubscribe anytime</p>
      </div>
    </div>
  )
}
