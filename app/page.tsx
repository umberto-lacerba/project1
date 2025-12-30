"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { ArrowRight, Sparkles, Hand, Code2, Menu, X } from "lucide-react"

export default function HumanTrinityPage() {
  const [activeSection, setActiveSection] = useState("hero")
  const [contactModalOpen, setContactModalOpen] = useState(false)
  const [selectedInterests, setSelectedInterests] = useState<string[]>([])
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [selectedCombination, setSelectedCombination] = useState<string[]>([])

  useEffect(() => {
    const handleScroll = () => {
      const sections = ["hero", "philosophy", "numerology", "tattoo", "digital", "combinations"]
      const scrollPosition = window.scrollY + 100

      for (const section of sections) {
        const element = document.getElementById(section)
        if (element) {
          const { offsetTop, offsetHeight } = element
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveSection(section)
            break
          }
        }
      }
    }

    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
    }
    setMobileMenuOpen(false)
  }

  const toggleInterest = (interest: string) => {
    setSelectedInterests((prev) => (prev.includes(interest) ? prev.filter((i) => i !== interest) : [...prev, interest]))
  }

  const getCombinationDescription = (combo: string[]) => {
    const sorted = combo.sort().join("+")
    const descriptions: Record<string, string> = {
      numerology:
        "Deep dive into your personal architecture through the holographic system. Discover the patterns that define your essence and potential.",
      tattoo:
        "Create a permanent embodiment of your unique energy through handpoked artistry designed with ritual intention.",
      digital:
        "Build functional tools and experiences that reflect your vision and help you engage with reality in new ways.",
      "numerology+tattoo":
        "A personal sigil designed directly from your numerical blueprint. Your essence decoded and permanently embodied on your skin through meditative handpoke technique.",
      "digital+numerology":
        "A custom digital dashboard that tracks your personal cycles, calculates your patterns, and provides real-time numerological insights tailored to your life.",
      "digital+tattoo":
        "An augmented reality experience that brings your tattoo to life digitally, creating an interactive bridge between physical embodiment and digital expression.",
      "digital+numerology+tattoo":
        "The complete trinity: numerical insight decoded into permanent art, with a digital ecosystem to track your patterns and interact with your sigil in expanded dimensions.",
    }
    return descriptions[sorted] || "Select practices to see what becomes possible in combination."
  }

  const toggleCombination = (practice: string) => {
    setSelectedCombination((prev) =>
      prev.includes(practice) ? prev.filter((p) => p !== practice) : [...prev, practice],
    )
  }

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <button
            onClick={() => scrollToSection("hero")}
            className="text-lg font-serif font-semibold hover:text-numerology transition-colors"
          >
            Human Trinity
          </button>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-6">
            {["Numerology", "Tattoo", "Digital", "Combinations"].map((item) => (
              <button
                key={item}
                onClick={() => scrollToSection(item.toLowerCase())}
                className={`text-sm transition-colors ${
                  activeSection === item.toLowerCase()
                    ? "text-foreground font-medium"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {item}
              </button>
            ))}
            <Button onClick={() => setContactModalOpen(true)} size="sm">
              Connect
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="md:hidden">
            {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t border-border bg-background">
            <div className="container mx-auto px-4 py-4 flex flex-col gap-4">
              {["Numerology", "Tattoo", "Digital", "Combinations"].map((item) => (
                <button
                  key={item}
                  onClick={() => scrollToSection(item.toLowerCase())}
                  className="text-left text-sm text-muted-foreground hover:text-foreground transition-colors"
                >
                  {item}
                </button>
              ))}
              <Button
                onClick={() => {
                  setContactModalOpen(true)
                  setMobileMenuOpen(false)
                }}
                size="sm"
                className="w-full"
              >
                Connect
              </Button>
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section id="hero" className="min-h-screen flex items-center pt-16">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-5 gap-8 lg:gap-12 items-center">
            {/* Portrait */}
            <div className="lg:col-span-2">
              <div className="relative aspect-[3/4] max-w-md mx-auto">
                <div className="absolute inset-0 bg-numerology/10 rounded-2xl animate-pulse-slow" />
                <img
                  src="/portrait-of-holistic-practitioner-in-warm-natural-.jpg"
                  alt="Portrait"
                  className="relative rounded-2xl object-cover w-full h-full shadow-2xl"
                />
              </div>
            </div>

            {/* Hero Text */}
            <div className="lg:col-span-3 space-y-8">
              <div className="space-y-4">
                <h1 className="text-5xl md:text-6xl lg:text-7xl font-serif font-bold text-balance leading-tight">
                  Your Name Here
                </h1>
                <p className="text-lg md:text-xl text-muted-foreground">
                  Holographic Numerologist | Handpoked Tattoo Artist | Digital Builder
                </p>
              </div>

              <div className="prose prose-lg max-w-none">
                <p className="text-balance leading-relaxed">
                  Welcome. In this shared realm we call the world, we often feel fragmented. Here, you'll find three
                  languages for wholeness: the numbers that map your essence, the art that embodies it, and the code
                  that builds its container. This is a space for humans seeking to{" "}
                  <strong>ink, feel, look, work, and live better</strong>—together.
                </p>
              </div>

              <div className="flex flex-wrap gap-4">
                <Button size="lg" onClick={() => scrollToSection("numerology")} className="group">
                  Explore the Trinity
                  <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                </Button>
                <Button size="lg" variant="outline" onClick={() => setContactModalOpen(true)}>
                  Begin Your Journey
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Philosophy Bridge Section */}
      <section id="philosophy" className="py-24 border-t border-border">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center space-y-8">
            <div className="flex justify-center gap-8 mb-12">
              <div className="flex flex-col items-center gap-3 animate-fade-up">
                <div className="w-16 h-16 rounded-full bg-numerology/10 flex items-center justify-center">
                  <Sparkles className="h-8 w-8 text-numerology" />
                </div>
              </div>
              <div className="flex flex-col items-center gap-3 animate-fade-up" style={{ animationDelay: "0.1s" }}>
                <div className="w-16 h-16 rounded-full bg-tattoo/10 flex items-center justify-center">
                  <Hand className="h-8 w-8 text-tattoo" />
                </div>
              </div>
              <div className="flex flex-col items-center gap-3 animate-fade-up" style={{ animationDelay: "0.2s" }}>
                <div className="w-16 h-16 rounded-full bg-digital/10 flex items-center justify-center">
                  <Code2 className="h-8 w-8 text-digital" />
                </div>
              </div>
            </div>

            <h2 className="text-3xl md:text-4xl font-serif font-bold text-balance">
              More possibilities mean more power
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed text-balance">
              These are not separate services but combinable tools—each a different modality for engaging with the same
              fundamental truth: your relationship with Life is your masterpiece. Below, explore three doors to the same
              workshop.
            </p>
          </div>
        </div>
      </section>

      {/* Numerology Section */}
      <section id="numerology" className="py-24 relative overflow-hidden border-t border-border">
        <div className="absolute inset-0 bg-numerology/5" />
        <div className="absolute inset-0">
          <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-numerology/10 rounded-full blur-3xl animate-pulse-slow" />
          <div
            className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-numerology/5 rounded-full blur-3xl animate-pulse-slow"
            style={{ animationDelay: "1s" }}
          />
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl mx-auto">
            <div className="flex items-start gap-6 mb-8">
              <div className="w-20 h-20 rounded-2xl bg-numerology/20 flex items-center justify-center flex-shrink-0">
                <Sparkles className="h-10 w-10 text-numerology" />
              </div>
              <div className="space-y-2">
                <h2 className="text-4xl md:text-5xl font-serif font-bold text-balance">Holographic Numerology</h2>
                <p className="text-xl text-numerology font-medium">Decoding Your Universe</p>
              </div>
            </div>

            <div className="space-y-6">
              <p className="text-lg leading-relaxed">
                Holographic Numerology reveals the intrinsic patterns in your birth date, name, and life path. Unlike
                traditional systems, this approach shows how each number reflects in every layer of your being—creating
                a complete hologram of your potential. Through individual readings and group seminars, we translate your
                personal numbers into actionable insight.
              </p>

              <Card className="bg-card/50 backdrop-blur border-numerology/20">
                <CardContent className="p-8">
                  <h3 className="text-xl font-semibold mb-6">Key Offerings</h3>
                  <ul className="grid md:grid-cols-2 gap-4">
                    {[
                      "Personal Numerology Readings (60/90-minute sessions)",
                      "Group Seminars & Workshops",
                      "Business/Relationship Compatibility Maps",
                      "Annual Cycle Forecasting",
                    ].map((item, idx) => (
                      <li key={idx} className="flex items-start gap-3">
                        <div className="w-2 h-2 rounded-full bg-numerology mt-2 flex-shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>

              <Button size="lg" className="bg-numerology hover:bg-numerology/90 text-white">
                Map Your Numerical Blueprint
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Tattoo Section */}
      <section id="tattoo" className="py-24 relative overflow-hidden border-t border-border">
        <div className="absolute inset-0 bg-tattoo/5" />
        <div className="absolute inset-0">
          <div className="absolute top-1/3 right-1/4 w-64 h-64 bg-tattoo/10 rounded-full blur-3xl animate-pulse-slow" />
          <div
            className="absolute bottom-1/3 left-1/4 w-96 h-96 bg-tattoo/5 rounded-full blur-3xl animate-pulse-slow"
            style={{ animationDelay: "1.5s" }}
          />
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl mx-auto">
            <div className="flex items-start gap-6 mb-8">
              <div className="w-20 h-20 rounded-2xl bg-tattoo/20 flex items-center justify-center flex-shrink-0">
                <Hand className="h-10 w-10 text-tattoo" />
              </div>
              <div className="space-y-2">
                <h2 className="text-4xl md:text-5xl font-serif font-bold text-balance">Handpoked Tattoo Artistry</h2>
                <p className="text-xl text-tattoo font-medium">Embodying Your Code</p>
              </div>
            </div>

            <div className="space-y-6">
              <p className="text-lg leading-relaxed">
                Each tattoo begins in the holographic system. Your personal numbers become the architectural blueprint
                for original artwork. Through the meditative, handpoked technique—where each dot is placed with
                conscious breath—we transform numerical signatures into living sigils on your skin. This is permanent
                embodiment of your essence.
              </p>

              <Card className="bg-card/50 backdrop-blur border-tattoo/20">
                <CardContent className="p-8">
                  <h3 className="text-xl font-semibold mb-6">Key Offerings</h3>
                  <ul className="grid md:grid-cols-2 gap-4">
                    {[
                      "Custom Numerology-Based Designs",
                      "Handpoked Technique Only (No machines)",
                      "Collaborative Design Process",
                      "Sacred Space Ritual Environment",
                    ].map((item, idx) => (
                      <li key={idx} className="flex items-start gap-3">
                        <div className="w-2 h-2 rounded-full bg-tattoo mt-2 flex-shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>

              {/* Gallery */}
              <div className="space-y-4">
                <h3 className="text-xl font-semibold">Recent Work</h3>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  {[1, 2, 3, 4].map((i) => (
                    <div key={i} className="aspect-square rounded-lg overflow-hidden">
                      <img
                        src={`/handpoked-tattoo-design-.jpg?height=400&width=400&query=handpoked+tattoo+design+${i}+geometric+sacred`}
                        alt={`Tattoo work ${i}`}
                        className="w-full h-full object-cover hover:scale-110 transition-transform duration-300"
                      />
                    </div>
                  ))}
                </div>
              </div>

              <Button size="lg" className="bg-tattoo hover:bg-tattoo/90 text-white">
                Commission a Personal Sigil
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Digital Builder Section */}
      <section id="digital" className="py-24 relative overflow-hidden border-t border-border">
        <div className="absolute inset-0 bg-digital/5" />
        <div className="absolute inset-0">
          <div className="absolute top-1/4 left-1/3 w-64 h-64 bg-digital/10 rounded-full blur-3xl animate-pulse-slow" />
          <div
            className="absolute bottom-1/4 right-1/3 w-96 h-96 bg-digital/5 rounded-full blur-3xl animate-pulse-slow"
            style={{ animationDelay: "2s" }}
          />
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl mx-auto">
            <div className="flex items-start gap-6 mb-8">
              <div className="w-20 h-20 rounded-2xl bg-digital/20 flex items-center justify-center flex-shrink-0">
                <Code2 className="h-10 w-10 text-digital" />
              </div>
              <div className="space-y-2">
                <h2 className="text-4xl md:text-5xl font-serif font-bold text-balance">Digital Building</h2>
                <p className="text-xl text-digital font-medium">Architecting New Realms</p>
              </div>
            </div>

            <div className="space-y-6">
              <p className="text-lg leading-relaxed">
                As I begin my journey as a digital builder, I apply the same principles of pattern, structure, and
                intentional design to the digital landscape. Whether creating tools for numerological calculation,
                portfolio sites for artists, or interactive experiences, I build with the understanding that code shapes
                how we interact with reality.
              </p>

              <Card className="bg-card/50 backdrop-blur border-digital/20">
                <CardContent className="p-8">
                  <h3 className="text-xl font-semibold mb-6">Key Offerings</h3>
                  <ul className="grid md:grid-cols-2 gap-4">
                    {[
                      "Custom Web Development",
                      "Numerological Calculation Tools",
                      "Artist Portfolio Sites",
                      "Interactive Data Visualization",
                    ].map((item, idx) => (
                      <li key={idx} className="flex items-start gap-3">
                        <div className="w-2 h-2 rounded-full bg-digital mt-2 flex-shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>

              <div className="bg-muted/50 rounded-lg p-6 border border-digital/20">
                <p className="text-sm text-muted-foreground">
                  <strong>Portfolio Launching:</strong> First projects coming soon. This site itself is the first
                  demonstration—impeccably crafted, functional, and beautiful.
                </p>
              </div>

              <Button size="lg" className="bg-digital hover:bg-digital/90 text-white">
                Build Something Together
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Combinations Section */}
      <section id="combinations" className="py-24 border-t border-border">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto space-y-12">
            <div className="text-center space-y-4">
              <h2 className="text-4xl md:text-5xl font-serif font-bold text-balance">Combinatorial Possibilities</h2>
              <p className="text-xl text-muted-foreground text-balance">
                True transformation lives in the combinations
              </p>
            </div>

            {/* Combination Cards */}
            <div className="grid md:grid-cols-2 gap-6">
              <Card className="border-numerology/30 hover:border-numerology transition-colors">
                <CardContent className="p-6 space-y-3">
                  <div className="flex items-center gap-3">
                    <Sparkles className="h-6 w-6 text-numerology" />
                    <span className="text-2xl">+</span>
                    <Hand className="h-6 w-6 text-tattoo" />
                  </div>
                  <h3 className="text-xl font-semibold">Numerology + Tattoo</h3>
                  <p className="text-muted-foreground">
                    A personal sigil designed from your numbers—your essence decoded and permanently embodied on your
                    skin.
                  </p>
                </CardContent>
              </Card>

              <Card className="border-numerology/30 hover:border-numerology transition-colors">
                <CardContent className="p-6 space-y-3">
                  <div className="flex items-center gap-3">
                    <Sparkles className="h-6 w-6 text-numerology" />
                    <span className="text-2xl">+</span>
                    <Code2 className="h-6 w-6 text-digital" />
                  </div>
                  <h3 className="text-xl font-semibold">Numerology + Code</h3>
                  <p className="text-muted-foreground">
                    A custom dashboard for tracking your cycles, calculating your patterns, and receiving real-time
                    insights.
                  </p>
                </CardContent>
              </Card>

              <Card className="border-tattoo/30 hover:border-tattoo transition-colors">
                <CardContent className="p-6 space-y-3">
                  <div className="flex items-center gap-3">
                    <Hand className="h-6 w-6 text-tattoo" />
                    <span className="text-2xl">+</span>
                    <Code2 className="h-6 w-6 text-digital" />
                  </div>
                  <h3 className="text-xl font-semibold">Tattoo + Code</h3>
                  <p className="text-muted-foreground">
                    An AR filter that brings your tattoo to life digitally—bridging physical embodiment and digital
                    expression.
                  </p>
                </CardContent>
              </Card>

              <Card className="border-2 border-primary hover:border-primary/70 transition-colors bg-primary/5">
                <CardContent className="p-6 space-y-3">
                  <div className="flex items-center gap-2">
                    <Sparkles className="h-5 w-5 text-numerology" />
                    <span className="text-xl">+</span>
                    <Hand className="h-5 w-5 text-tattoo" />
                    <span className="text-xl">+</span>
                    <Code2 className="h-5 w-5 text-digital" />
                  </div>
                  <h3 className="text-xl font-semibold">All Three: The Complete Trinity</h3>
                  <p className="text-muted-foreground">
                    A complete ecosystem of insight, embodiment, and tooling—numerical wisdom, permanent art, and
                    digital interaction.
                  </p>
                </CardContent>
              </Card>
            </div>

            {/* Interactive Combinator */}
            <Card className="border-2">
              <CardContent className="p-8 space-y-6">
                <h3 className="text-2xl font-semibold text-center">Explore Your Combination</h3>
                <p className="text-center text-muted-foreground">Select practices to see what becomes possible</p>

                <div className="flex flex-wrap justify-center gap-4">
                  {[
                    { id: "numerology", label: "Numerology", icon: Sparkles, color: "numerology" },
                    { id: "tattoo", label: "Tattoo", icon: Hand, color: "tattoo" },
                    { id: "digital", label: "Digital", icon: Code2, color: "digital" },
                  ].map((practice) => {
                    const Icon = practice.icon
                    const isSelected = selectedCombination.includes(practice.id)
                    return (
                      <button
                        key={practice.id}
                        onClick={() => toggleCombination(practice.id)}
                        className={`px-6 py-3 rounded-lg border-2 transition-all flex items-center gap-2 ${
                          isSelected
                            ? `border-${practice.color} bg-${practice.color}/10 text-${practice.color}`
                            : "border-border hover:border-muted-foreground"
                        }`}
                      >
                        <Icon className="h-5 w-5" />
                        {practice.label}
                      </button>
                    )
                  })}
                </div>

                <div className="bg-muted/50 rounded-lg p-6 min-h-[100px] flex items-center justify-center">
                  <p className="text-center text-balance leading-relaxed">
                    {getCombinationDescription(selectedCombination)}
                  </p>
                </div>

                <div className="flex justify-center">
                  <Button
                    size="lg"
                    onClick={() => {
                      setSelectedInterests(selectedCombination)
                      setContactModalOpen(true)
                    }}
                    disabled={selectedCombination.length === 0}
                  >
                    Begin Your Integration
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border py-12">
        <div className="container mx-auto px-4">
          <div className="text-center space-y-6">
            <p className="text-2xl font-serif font-semibold">Your relationship with Life is your masterpiece</p>
            <p className="text-muted-foreground">Three tools. Infinite combinations. One workshop.</p>
            <div className="flex justify-center gap-4">
              <Button variant="outline" size="sm">
                Instagram
              </Button>
              <Button variant="outline" size="sm">
                Email
              </Button>
            </div>
            <p className="text-sm text-muted-foreground">
              © {new Date().getFullYear()} All rights reserved. Crafted with intention.
            </p>
          </div>
        </div>
      </footer>

      {/* Contact Modal */}
      <Dialog open={contactModalOpen} onOpenChange={setContactModalOpen}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="text-2xl font-serif">Begin Your Journey</DialogTitle>
            <DialogDescription>
              Select the practices that call to you. I'll be in touch to explore the possibilities.
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-6">
            <div className="space-y-3">
              <label className="text-sm font-medium">I'm interested in:</label>
              <div className="space-y-2">
                {[
                  { id: "numerology", label: "Holographic Numerology", icon: Sparkles },
                  { id: "tattoo", label: "Handpoked Tattoo Artistry", icon: Hand },
                  { id: "digital", label: "Digital Building", icon: Code2 },
                ].map((interest) => {
                  const Icon = interest.icon
                  const isSelected = selectedInterests.includes(interest.id)
                  return (
                    <button
                      key={interest.id}
                      onClick={() => toggleInterest(interest.id)}
                      className={`w-full px-4 py-3 rounded-lg border-2 transition-all flex items-center gap-3 text-left ${
                        isSelected ? "border-primary bg-primary/10" : "border-border hover:border-muted-foreground"
                      }`}
                    >
                      <Icon className="h-5 w-5 flex-shrink-0" />
                      <span>{interest.label}</span>
                    </button>
                  )
                })}
              </div>
            </div>

            <div className="space-y-3">
              <input
                type="text"
                placeholder="Your Name"
                className="w-full px-4 py-2 rounded-lg border border-border bg-background focus:outline-none focus:ring-2 focus:ring-ring"
              />
              <input
                type="email"
                placeholder="Your Email"
                className="w-full px-4 py-2 rounded-lg border border-border bg-background focus:outline-none focus:ring-2 focus:ring-ring"
              />
              <textarea
                placeholder="Tell me about what you're seeking..."
                rows={4}
                className="w-full px-4 py-2 rounded-lg border border-border bg-background focus:outline-none focus:ring-2 focus:ring-ring resize-none"
              />
            </div>

            <Button className="w-full" size="lg">
              Send Message
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  )
}
