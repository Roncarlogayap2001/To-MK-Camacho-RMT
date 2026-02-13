"use client"

import { useState, useRef, useEffect } from "react"
import { Heart, Sparkles, MapPin, Check, Zap } from "lucide-react"
import { Button } from "@/components/ui/button"
import Image from "next/image"

type Stage = "question" | "selection" | "clothes" | "quiz" | "datetime" | "reveal" | "email"

const destinations = [
  {
    id: 1,
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-LkXXZMGuYryxBeVCfCr8DxcZVeah9P.png",
    revealImage: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-H2MYjN1kp3lFoCeKb2PCc6ZYEMlNJC.png",
    name: "Indoor Dining",
    revealName: "Indoor Dining",
    travelMethod: "via commute",
    description: "Cozy indoor dining",
  },
  {
    id: 2,
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Pg%20selection-FOKDsV7gGjty54dvV052XVpfB1yvrS.jpeg",
    revealImage: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/pg%20reveal-reAGYqAZhOaaWGElyhSo9kiWF6htZX.jpg",
    name: "Photograph Cafe",
    revealName: "Photograph Cafe",
    travelMethod: "via motorcycle",
    description: "Beautiful outdoor views",
  },
]

const clothingOptions = [
  {
    name: "Black",
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Black%5B1%5D-gK4HpjCTMQesA8qernGzBMhorBIAwX.jpg",
  },
  {
    name: "Red",
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Red%5B1%5D-68a7SKqWGpOL81ONIxbPc61PgbrMaC.jpg",
  },
  {
    name: "Blue",
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Blue%5B1%5D-CgmkxFctEtFrHwXM3AQ1rJjsjzuYAN.jpg",
  },
  {
    name: "White",
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/White%5B1%5D-SikQjc3WDxYEHqMnt1uqeb4U4SNQ8t.jpg",
  },
  {
    name: "Cream",
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Cream%5B1%5D-0LTIMwRooNc5mRXzzX6GallqQSLD1W.jpg",
  },
]

const puzzleImage = "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Puzzle%5B1%5D-OJy0WCSxfqnX7BjJMUbQUcSVfxWUpd.jpg"

const quizQuestions = [
  {
    id: 1,
    question: "What's my favorite thing about you?",
    options: ["Your smile", "Your kindness", "Your sense of humor", "Your loyalty"],
    correctAnswer: 1, // Index of correct answer
  },
  {
    id: 2,
    question: "What was our first date like?",
    options: ["Movie night", "Coffee date", "Dinner at a restaurant", "Adventure in nature"],
    correctAnswer: 0,
  },
  {
    id: 3,
    question: "What's our song?",
    options: ["A romantic ballad", "An upbeat pop song", "A classic love song", "Something special to us"],
    correctAnswer: 3,
  },
  {
    id: 4,
    question: "Which of these best describes our relationship?",
    options: ["Fun and adventurous", "Sweet and romantic", "Comfortable and safe", "All of the above"],
    correctAnswer: 3,
  },
  {
    id: 5,
    question: "What's the one place you'd love to visit together?",
    options: ["Beach paradise", "Mountain adventure", "City exploration", "Somewhere that makes you happy"],
    correctAnswer: 3,
  },
  {
    id: 6,
    question: "How would you describe our love?",
    options: ["Like fireworks", "Like a warm hug", "Like a fairytale", "Uniquely ours"],
    correctAnswer: 3,
  },
]

// Email Confirmation Component
function EmailConfirmationScreen({
  selectedDestination,
  selectedClothing,
  selectedDate,
  selectedTime,
  quizScore,
}: {
  selectedDestination: typeof destinations[0] | null
  selectedClothing: string | null
  selectedDate: string | null
  selectedTime: string | null
  quizScore: number
}) {
  const [emailSent, setEmailSent] = useState(false)
  const [isSending, setIsSending] = useState(false)

  const handleSendEmail = async () => {
    setIsSending(true)
    try {
      // Create email content
      const emailContent = `
        💕 Valentine's Day Date - Confirmed! 💕
        
        Quiz Score: ${quizScore} / 60 points
        
        Date Location: ${selectedDestination?.revealName}
        Travel Method: ${selectedDestination?.travelMethod}
        Selected Outfit: ${selectedClothing}
        Date & Time: ${selectedDate} at ${selectedTime}
        
        Date confirmed! Looking forward to this amazing date together!
      `

      // Send email via API
      const response = await fetch("/api/send-email", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          to: "carlogayap2001@gmail.com",
          subject: "Valentine's Day Date - Confirmed! (Quiz Score: " + quizScore + "/60)",
          message: emailContent,
          destination: selectedDestination?.revealName,
          outfit: selectedClothing,
          travelMethod: selectedDestination?.travelMethod,
          dateTime: `${selectedDate} at ${selectedTime}`,
          quizScore: quizScore,
        }),
      })

      if (response.ok) {
        setEmailSent(true)
      }
    } catch (error) {
      console.error("Error sending email:", error)
    } finally {
      setIsSending(false)
    }
  }

  if (emailSent) {
    return (
      <div className="min-h-screen bg-background flex flex-col items-center justify-center p-4 relative overflow-hidden">
        <div className="fixed inset-0 bg-gradient-to-br from-primary/20 via-background to-accent/10 animate-gradient" />

        <div className="fixed inset-0 pointer-events-none">
          {[...Array(50)].map((_, i) => (
            <div
              key={i}
              className="absolute animate-confetti"
              style={{
                left: `${Math.random() * 100}%`,
                top: `-30px`,
                animationDelay: `${Math.random() * 4}s`,
                animationDuration: `${4 + Math.random() * 3}s`,
              }}
            >
              <Heart
                className="text-primary fill-primary"
                style={{
                  width: `${16 + Math.random() * 20}px`,
                  height: `${16 + Math.random() * 20}px`,
                  opacity: 0.8,
                }}
              />
            </div>
          ))}
        </div>

        <div className="max-w-md w-full text-center space-y-6 animate-fade-in relative z-10">
          <div className="space-y-4">
            <div className="flex justify-center">
              <div className="relative">
                <Check className="w-24 h-24 text-primary stroke-[1.5]" />
                <Heart className="absolute top-2 right-0 w-8 h-8 text-primary fill-primary animate-pulse" />
              </div>
            </div>
            <h1 className="text-4xl font-bold text-foreground">Done!</h1>
            <p className="text-xl text-primary font-semibold">Email sent successfully!</p>
            <p className="text-muted-foreground">
              I{"'"}ve received confirmation of our amazing date plans. See you soon! 💕
            </p>
          </div>

          <div className="bg-card/80 backdrop-blur-md rounded-xl p-6 border border-primary/20 shadow-xl space-y-3">
            <div className="text-left space-y-2">
              <p className="text-sm text-muted-foreground">
                <span className="font-semibold text-foreground">Location:</span> {selectedDestination?.revealName}
              </p>
              <p className="text-sm text-muted-foreground">
                <span className="font-semibold text-foreground">Outfit:</span> {selectedClothing}
              </p>
              <p className="text-sm text-muted-foreground">
                <span className="font-semibold text-foreground">Transport:</span> {selectedDestination?.travelMethod}
              </p>
            </div>
          </div>

          <div className="flex justify-center gap-2">
            {[...Array(5)].map((_, i) => (
              <Heart
                key={i}
                className="text-primary fill-primary animate-bounce"
                style={{
                  animationDelay: `${i * 0.12}s`,
                  width: `${14 + Math.abs(2 - i) * 3}px`,
                  height: `${14 + Math.abs(2 - i) * 3}px`,
                }}
              />
            ))}
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background flex flex-col items-center justify-center p-4 relative overflow-hidden">
      <div className="fixed inset-0 bg-gradient-to-br from-primary/10 via-background to-accent/10 animate-gradient" />

      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        {[...Array(20)].map((_, i) => (
          <Heart
            key={i}
            className="absolute text-primary/15 fill-primary/10 animate-float"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              width: `${20 + Math.random() * 30}px`,
              height: `${20 + Math.random() * 30}px`,
              animationDelay: `${Math.random() * 5}s`,
              animationDuration: `${6 + Math.random() * 6}s`,
            }}
          />
        ))}
      </div>

        <div className="max-w-md w-full mx-auto text-center space-y-6 animate-fade-in relative z-10">
        <div className="space-y-4">
          <h1 className="text-4xl font-bold text-foreground">Almost Done!</h1>
          <p className="text-muted-foreground text-lg">
            Let{"'"}s send the confirmation of our special date to my email
          </p>
        </div>

        <div className="bg-card/80 backdrop-blur-md rounded-xl p-6 border border-primary/20 shadow-xl space-y-4">
          <div className="space-y-3">
            <div className="text-left">
              <p className="text-sm font-semibold text-muted-foreground mb-1">Quiz Score</p>
              <p className="text-foreground font-bold text-lg text-primary">{quizScore} / 60 points</p>
            </div>
            <div className="text-left">
              <p className="text-sm font-semibold text-muted-foreground mb-1">Location</p>
              <p className="text-foreground font-bold">{selectedDestination?.revealName}</p>
            </div>
            <div className="text-left">
              <p className="text-sm font-semibold text-muted-foreground mb-1">Your Outfit</p>
              <p className="text-foreground font-bold">{selectedClothing}</p>
            </div>
            <div className="text-left">
              <p className="text-sm font-semibold text-muted-foreground mb-1">How We{"'"}ll Get There</p>
              <p className="text-foreground font-bold">{selectedDestination?.travelMethod}</p>
            </div>
            <div className="text-left">
              <p className="text-sm font-semibold text-muted-foreground mb-1">Date & Time</p>
              <p className="text-foreground font-bold">
                {selectedDate && selectedTime
                  ? `${new Date(selectedDate).toLocaleDateString("en-US", {
                      weekday: "short",
                      month: "short",
                      day: "numeric",
                    })} at ${selectedTime}`
                  : "TBD"}
              </p>
            </div>
            <div className="text-left">
              <p className="text-sm font-semibold text-muted-foreground mb-1">Sending To</p>
              <p className="text-foreground font-bold">carlogayap2001@gmail.com</p>
            </div>
          </div>
        </div>

        <Button
          onClick={handleSendEmail}
          disabled={isSending}
          size="lg"
          className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-bold px-12 py-7 text-lg rounded-full shadow-lg hover:shadow-primary/25 transition-all duration-300 hover:scale-105 active:scale-95 disabled:opacity-50"
        >
          {isSending ? "Sending..." : "Send Email & Confirm"}
        </Button>

        <p className="text-sm text-muted-foreground">
          This will send all the details of our amazing date!
        </p>
      </div>
    </div>
  )
}

export default function ValentinePage() {
  const [stage, setStage] = useState<Stage>("question")
  const [selectedDestination, setSelectedDestination] = useState<typeof destinations[0] | null>(null)
  const [selectedClothing, setSelectedClothing] = useState<string | null>(null)
  const [selectedDate, setSelectedDate] = useState<string | null>(null)
  const [selectedTime, setSelectedTime] = useState<string | null>(null)
  const [noButtonPosition, setNoButtonPosition] = useState({ x: 0, y: 0 })
  const [isNoButtonMoved, setIsNoButtonMoved] = useState(false)
  const [noClickCount, setNoClickCount] = useState(0)
  const [accepted, setAccepted] = useState(false)
  const [isMounted, setIsMounted] = useState(false)
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0)
  const [quizScore, setQuizScore] = useState(0)
  const [answeredQuestions, setAnsweredQuestions] = useState<number[]>([])
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    setIsMounted(true)
  }, [])

  const funnyMessages = [
    "Are you sure?",
    "Think again...",
    "Really?!",
    "Pretty please?",
    "Last chance!",
    "Come on!",
  ]

  const moveNoButton = () => {
    if (containerRef.current) {
      const container = containerRef.current.getBoundingClientRect()
      const buttonWidth = 100
      const buttonHeight = 50
      const padding = 20

      const maxX = container.width - buttonWidth - padding
      const maxY = container.height - buttonHeight - padding

      const newX = Math.max(padding, Math.random() * maxX)
      const newY = Math.max(padding, Math.random() * maxY)

      setNoButtonPosition({ x: newX, y: newY })
      setIsNoButtonMoved(true)
      setNoClickCount((prev) => Math.min(prev + 1, funnyMessages.length - 1))
    }
  }

  const handleYes = () => {
    setStage("selection")
  }

  const handleSelectDestination = (destination: typeof destinations[0]) => {
    setSelectedDestination(destination)
    setStage("clothes")
  }

  const handleSelectClothing = (clothingName: string) => {
    setSelectedClothing(clothingName)
    setStage("quiz")
    setCurrentQuestionIndex(0)
    setQuizScore(0)
    setAnsweredQuestions([])
  }

  const handleAnswerQuestion = (selectedAnswerIndex: number) => {
    const currentQuestion = quizQuestions[currentQuestionIndex]
    const isCorrect = selectedAnswerIndex === currentQuestion.correctAnswer
    
    if (isCorrect) {
      setQuizScore(quizScore + 10)
    }
    
    setAnsweredQuestions([...answeredQuestions, selectedAnswerIndex])
    
    // Move to next question or complete quiz
    if (currentQuestionIndex < quizQuestions.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1)
    } else {
      // Quiz complete, move to datetime
      setStage("datetime")
    }
  }

  const handleSelectDateTime = () => {
    if (selectedDate && selectedTime) {
      setStage("reveal")
    }
  }

  const handleGoToEmail = () => {
    setStage("email")
  }

  // Clothes selection screen
  if (stage === "clothes") {
    return (
      <div className="min-h-screen bg-background flex flex-col items-center justify-center p-4 relative overflow-hidden">
        {/* Animated background gradient */}
        <div className="fixed inset-0 bg-gradient-to-br from-primary/10 via-background to-accent/10 animate-gradient" />

        {/* Floating hearts */}
        <div className="fixed inset-0 pointer-events-none overflow-hidden">
          {[...Array(20)].map((_, i) => (
            <Heart
              key={i}
              className="absolute text-primary/15 fill-primary/10 animate-float"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                width: `${20 + Math.random() * 30}px`,
                height: `${20 + Math.random() * 30}px`,
                animationDelay: `${Math.random() * 5}s`,
                animationDuration: `${6 + Math.random() * 6}s`,
              }}
            />
          ))}
        </div>

        <div className="max-w-6xl w-full text-center space-y-8 animate-fade-in relative z-10 px-4">
          {/* Header */}
          <div className="space-y-4">
            <div className="flex justify-center items-center gap-3">
              <Sparkles className="w-8 h-8 text-accent" />
            </div>
            <h1 className="text-3xl md:text-4xl font-bold text-foreground tracking-tight">
              What outfit will you wear?
            </h1>
            <p className="text-muted-foreground text-lg">
              Choose your favorite color to look amazing!
            </p>
          </div>

          {/* Clothing grid */}
          <div className="grid md:grid-cols-3 lg:grid-cols-5 gap-4">
            {clothingOptions.map((clothing) => (
              <button
                key={clothing.name}
                onClick={() => handleSelectClothing(clothing.name)}
                className={`group relative rounded-2xl overflow-hidden border-2 transition-all duration-300 hover:scale-[1.05] active:scale-[0.95] shadow-xl ${selectedClothing === clothing.name
                    ? "border-primary bg-primary/10"
                    : "border-border bg-card/80 backdrop-blur-md hover:border-primary/50"
                  }`}
              >
                {/* Glow on hover */}
                <div className="absolute -inset-1 bg-gradient-to-r from-primary/30 via-accent/20 to-primary/30 rounded-2xl blur-lg opacity-0 group-hover:opacity-60 transition-opacity" />

                <div className="relative">
                  {/* Image */}
                  <div className="relative h-64 overflow-hidden bg-muted">
                    <Image
                      src={clothing.image}
                      alt={clothing.name}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-card via-card/20 to-transparent" />
                  </div>

                  {/* Content */}
                  <div className="p-4 space-y-2">
                    <h3 className="text-lg font-bold text-foreground">
                      {clothing.name}
                    </h3>

                    {/* Select indicator */}
                    {selectedClothing === clothing.name && (
                      <div className="flex justify-center gap-2 text-primary font-medium">
                        <Check className="w-5 h-5" />
                        <span>Selected</span>
                      </div>
                    )}
                  </div>
                </div>
              </button>
            ))}
          </div>

          {/* Confirm button */}
          {selectedClothing && (
            <Button
              onClick={() => setStage("reveal")}
              size="lg"
              className="bg-primary hover:bg-primary/90 text-primary-foreground font-bold px-12 py-7 text-lg rounded-full shadow-lg hover:shadow-primary/25 transition-all duration-300 hover:scale-105 active:scale-95"
            >
              Continue with {selectedClothing}
            </Button>
          )}
        </div>
      </div>
    )
  }

  // Selection screen - Choose a destination
  if (stage === "selection") {
    return (
      <div className="min-h-screen bg-background flex flex-col items-center justify-center p-4 relative overflow-hidden">
        {/* Animated background gradient */}
        <div className="fixed inset-0 bg-gradient-to-br from-primary/10 via-background to-accent/10 animate-gradient" />

        {/* Floating hearts */}
        <div className="fixed inset-0 pointer-events-none overflow-hidden">
          {[...Array(20)].map((_, i) => (
            <Heart
              key={i}
              className="absolute text-primary/15 fill-primary/10 animate-float"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                width: `${20 + Math.random() * 30}px`,
                height: `${20 + Math.random() * 30}px`,
                animationDelay: `${Math.random() * 5}s`,
                animationDuration: `${6 + Math.random() * 6}s`,
              }}
            />
          ))}
        </div>

        {/* Glowing orbs */}
        <div className="fixed inset-0 pointer-events-none overflow-hidden">
          <div className="absolute top-1/4 left-1/4 w-72 h-72 bg-primary/20 rounded-full blur-3xl animate-pulse" />
          <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-accent/15 rounded-full blur-3xl animate-pulse" style={{ animationDelay: "1s" }} />
        </div>

        <div className="max-w-4xl w-full text-center space-y-8 animate-fade-in relative z-10 px-4">
          {/* Header */}
          <div className="space-y-4">
            <div className="flex justify-center items-center gap-3">
              <Heart className="w-10 h-10 text-primary fill-primary animate-heartbeat" />
            </div>
            <h1 className="text-3xl md:text-4xl font-bold text-foreground tracking-tight">
              Where should we go?
            </h1>
            <p className="text-muted-foreground text-lg">
              Pick your favorite spot for our date!
            </p>
          </div>

          {/* Destination cards */}
          <div className="grid md:grid-cols-2 gap-6">
            {destinations.map((destination) => (
              <button
                key={destination.id}
                onClick={() => handleSelectDestination(destination)}
                className="group relative bg-card/80 backdrop-blur-md rounded-2xl overflow-hidden border-2 border-border hover:border-primary/50 transition-all duration-300 hover:scale-[1.02] active:scale-[0.98] text-left shadow-xl"
              >
                {/* Glow on hover */}
                <div className="absolute -inset-1 bg-gradient-to-r from-primary/30 via-accent/20 to-primary/30 rounded-2xl blur-lg opacity-0 group-hover:opacity-60 transition-opacity" />

                <div className="relative">
                  {/* Image */}
                  <div className="relative h-48 md:h-56 overflow-hidden">
                    <Image
                      src={destination.image || "/placeholder.svg"}
                      alt={destination.name}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-card via-card/20 to-transparent" />
                  </div>

                  {/* Content */}
                  <div className="p-5 space-y-2">
                    <div className="flex items-center gap-2">
                      <MapPin className="w-5 h-5 text-primary" />
                      <h3 className="text-xl font-bold text-foreground">
                        {destination.name}
                      </h3>
                    </div>
                    <p className="text-muted-foreground">
                      {destination.description}
                    </p>

                    {/* Select indicator */}
                    <div className="pt-2">
                      <span className="inline-flex items-center gap-2 text-primary font-medium opacity-0 group-hover:opacity-100 transition-opacity">
                        <Heart className="w-4 h-4 fill-primary" />
                        Select this place
                      </span>
                    </div>
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>
    )
  }

  // DateTime selection screen
  if (stage === "datetime" && selectedDestination) {
    return (
      <div className="min-h-screen bg-background flex flex-col items-center justify-center p-4 relative overflow-hidden">
        {/* Animated background gradient */}
        <div className="fixed inset-0 bg-gradient-to-br from-primary/10 via-background to-accent/10 animate-gradient" />

        {/* Floating hearts */}
        <div className="fixed inset-0 pointer-events-none overflow-hidden">
          {[...Array(20)].map((_, i) => (
            <Heart
              key={i}
              className="absolute text-primary/15 fill-primary/10 animate-float"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                width: `${20 + Math.random() * 30}px`,
                height: `${20 + Math.random() * 30}px`,
                animationDelay: `${Math.random() * 5}s`,
                animationDuration: `${6 + Math.random() * 6}s`,
              }}
            />
          ))}
        </div>

        <div className="max-w-2xl w-full text-center space-y-8 animate-fade-in relative z-10 px-4">
          {/* Header */}
          <div className="space-y-4">
            <div className="flex justify-center items-center gap-3">
              <Heart className="w-10 h-10 text-primary fill-primary animate-heartbeat" />
            </div>
            <h1 className="text-3xl md:text-4xl font-bold text-foreground tracking-tight">
              When should we go?
            </h1>
            <p className="text-muted-foreground text-lg">
              Pick the perfect date and time!
            </p>
          </div>

          {/* DateTime Form */}
          <div className="bg-card/80 backdrop-blur-md rounded-2xl p-8 border border-primary/20 shadow-xl space-y-6">
            {/* Date Selection */}
            <div className="space-y-3">
              <label className="block text-sm font-semibold text-foreground text-left">
                Select Date
              </label>
              <input
                type="date"
                value={selectedDate || ""}
                onChange={(e) => setSelectedDate(e.target.value)}
                className="w-full px-4 py-3 rounded-lg border border-border bg-background text-foreground focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all"
              />
            </div>

            {/* Time Selection */}
            <div className="space-y-3">
              <label className="block text-sm font-semibold text-foreground text-left">
                Select Time
              </label>
              <input
                type="time"
                value={selectedTime || ""}
                onChange={(e) => setSelectedTime(e.target.value)}
                className="w-full px-4 py-3 rounded-lg border border-border bg-background text-foreground focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all"
              />
            </div>

            {/* Summary */}
            {selectedDate && selectedTime && (
              <div className="bg-primary/10 rounded-lg p-4 text-left border border-primary/20">
                <p className="text-sm text-muted-foreground mb-1">Your chosen date and time:</p>
                <p className="text-lg font-bold text-primary">
                  {new Date(selectedDate).toLocaleDateString("en-US", {
                    weekday: "long",
                    month: "long",
                    day: "numeric",
                  })}{" "}
                  at {selectedTime}
                </p>
              </div>
            )}
          </div>

          {/* Continue Button */}
          <Button
            onClick={handleSelectDateTime}
            disabled={!selectedDate || !selectedTime}
            size="lg"
            className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-bold px-12 py-7 text-lg rounded-full shadow-lg hover:shadow-primary/25 transition-all duration-300 hover:scale-105 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Continue
          </Button>
        </div>
      </div>
    )
  }

  // Quiz screen - Love quiz game
  if (stage === "quiz" && isMounted) {
    const currentQuestion = quizQuestions[currentQuestionIndex]
    const progressPercentage = ((currentQuestionIndex + 1) / quizQuestions.length) * 100

    return (
      <div className="min-h-screen bg-background flex flex-col items-center justify-center p-4 relative overflow-hidden">
        {/* Animated background gradient */}
        <div className="fixed inset-0 bg-gradient-to-br from-primary/10 via-background to-accent/10 animate-gradient" />

        {/* Floating hearts */}
        <div className="fixed inset-0 pointer-events-none overflow-hidden">
          {[...Array(15)].map((_, i) => {
            const seed = i * 12.9898 + Math.sin(i) * 78.233
            const random1 = (Math.sin(seed) * 10000) % 1
            const random2 = (Math.sin(seed + 1) * 10000) % 1
            const random3 = (Math.sin(seed + 2) * 10000) % 1
            const random4 = (Math.sin(seed + 3) * 10000) % 1
            const random5 = (Math.sin(seed + 4) * 10000) % 1

            return (
              <Heart
                key={i}
                className="absolute text-primary/10 fill-primary/5 animate-float"
                style={{
                  left: `${random1 * 100}%`,
                  top: `${random2 * 100}%`,
                  width: `${24 + random3 * 40}px`,
                  height: `${24 + random4 * 40}px`,
                  animationDelay: `${random5 * 5}s`,
                  animationDuration: `${6 + (Math.sin(seed + 5) * 10000 % 1) * 6}s`,
                }}
              />
            )
          })}
        </div>

        <div className="max-w-2xl w-full text-center space-y-8 animate-fade-in relative z-10 px-4">
          {/* Header */}
          <div className="space-y-4">
            <div className="flex justify-center items-center gap-3">
              <Heart className="w-10 h-10 text-primary fill-primary animate-heartbeat" />
            </div>
            <h1 className="text-3xl md:text-4xl font-bold text-foreground tracking-tight">
              Love Quiz
            </h1>
            <p className="text-muted-foreground text-lg">
              Let's see how well you know our love story!
            </p>
          </div>

          {/* Progress Bar */}
          <div className="space-y-2">
            <div className="flex justify-between items-center mb-2">
              <p className="text-sm font-semibold text-foreground">
                Question {currentQuestionIndex + 1} of {quizQuestions.length}
              </p>
              <p className="text-sm font-bold text-primary">Score: {quizScore}</p>
            </div>
            <div className="w-full bg-border rounded-full h-2 overflow-hidden">
              <div
                className="bg-primary h-full transition-all duration-500 ease-out"
                style={{ width: `${progressPercentage}%` }}
              />
            </div>
          </div>

          {/* Quiz Card */}
          <div className="bg-card/80 backdrop-blur-md rounded-2xl p-8 border border-primary/20 shadow-xl space-y-6 animate-fade-in">
            {/* Question */}
            <div className="space-y-4">
              <p className="text-xl md:text-2xl font-bold text-foreground text-center">
                {currentQuestion.question}
              </p>
            </div>

            {/* Answer Options */}
            <div className="space-y-3">
              {currentQuestion.options.map((option, index) => (
                <button
                  key={index}
                  onClick={() => handleAnswerQuestion(index)}
                  className="w-full px-6 py-4 text-left rounded-lg border-2 border-primary/30 bg-background hover:border-primary hover:bg-primary/5 text-foreground font-semibold transition-all duration-200 hover:scale-105 active:scale-95 focus:outline-none focus:ring-2 focus:ring-primary/50"
                >
                  <div className="flex items-center gap-3">
                    <span className="flex-shrink-0 w-6 h-6 rounded-full border-2 border-primary/50 flex items-center justify-center text-sm font-bold">
                      {String.fromCharCode(65 + index)}
                    </span>
                    <span>{option}</span>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Encouragement Message */}
          <p className="text-sm text-muted-foreground italic">
            {quizScore > 20
              ? "You're on fire! 🔥"
              : quizScore > 10
              ? "You're doing great! ✨"
              : "Take your time, you'll get the next one!"}
          </p>
        </div>
      </div>
    )
  }

  // Reveal screen - Show selected destination and clothing
  if (stage === "reveal" && selectedDestination) {
    return (
      <div className="min-h-screen bg-background flex flex-col items-center justify-center p-4 relative overflow-hidden pb-20">
        {/* Animated background gradient */}
        <div className="fixed inset-0 bg-gradient-to-br from-primary/20 via-background to-accent/10 animate-gradient" />

        {/* Confetti hearts */}
        <div className="fixed inset-0 pointer-events-none">
          {[...Array(30)].map((_, i) => (
            <div
              key={i}
              className="absolute animate-confetti"
              style={{
                left: `${Math.random() * 100}%`,
                top: `-30px`,
                animationDelay: `${Math.random() * 4}s`,
                animationDuration: `${4 + Math.random() * 3}s`,
              }}
            >
              <Heart
                className="text-primary fill-primary"
                style={{
                  width: `${12 + Math.random() * 16}px`,
                  height: `${12 + Math.random() * 16}px`,
                  opacity: 0.5 + Math.random() * 0.4,
                }}
              />
            </div>
          ))}
        </div>

        <div className="max-w-6xl w-full mx-auto text-center space-y-6 animate-fade-in relative z-10">
          {/* Header */}
          <div className="flex items-center justify-center gap-3">
            <Sparkles className="w-5 h-5 text-accent animate-pulse" />
            <Heart className="w-8 h-8 text-primary fill-primary animate-heartbeat" />
            <span className="text-xl md:text-2xl font-bold text-foreground">
              This is going to be
              <span className="text-primary"> amazing!</span>
            </span>
            <Heart className="w-8 h-8 text-primary fill-primary animate-heartbeat" />
            <Sparkles className="w-5 h-5 text-accent animate-pulse" />
          </div>

          {/* Large Image Display */}
          <div className="grid md:grid-cols-2 gap-6">
            {/* Clothing Image */}
            <div className="relative group">
              <div className="absolute -inset-1 bg-gradient-to-r from-primary/30 via-accent/20 to-primary/30 rounded-2xl blur-lg opacity-50 group-hover:opacity-70 transition-opacity" />
              <div className="relative rounded-xl overflow-hidden border-2 border-primary/30 bg-card shadow-2xl flex flex-col h-full">
                <div className="relative w-full flex-1 bg-muted" style={{ minHeight: "400px" }}>
                  <Image
                    src={clothingOptions.find(c => c.name === selectedClothing)?.image || ""}
                    alt={selectedClothing || "outfit"}
                    fill
                    className="object-cover"
                    priority
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-card/90 via-transparent to-transparent" />
                </div>
                <div className="p-6 space-y-2">
                  <p className="text-sm text-muted-foreground font-medium">YOUR OUTFIT</p>
                  <h3 className="text-2xl font-bold text-foreground">{selectedClothing} Look</h3>
                </div>
              </div>
            </div>

            {/* Destination Image */}
            <div className="relative group">
              <div className="absolute -inset-1 bg-gradient-to-r from-primary/30 via-accent/20 to-primary/30 rounded-2xl blur-lg opacity-50 group-hover:opacity-70 transition-opacity" />
              <div className="relative rounded-xl overflow-hidden border-2 border-primary/30 bg-card shadow-2xl flex flex-col h-full">
                <div className="relative w-full flex-1 bg-muted" style={{ minHeight: "400px" }}>
                  <Image
                    src={selectedDestination.revealImage || ""}
                    alt={selectedDestination.name}
                    fill
                    className="object-cover"
                    priority
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-card/90 via-transparent to-transparent" />
                </div>
                <div className="p-6 space-y-2">
                  <p className="text-sm text-muted-foreground font-medium">YOUR DESTINATION</p>
                  <p className="text-2xl font-bold text-foreground">
                    {selectedDestination.revealName}
                  </p>
                  <div className="space-y-1 pt-2">
                    <p className="text-sm text-primary font-semibold">
                      {selectedDestination.travelMethod}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Summary */}
          <div className="bg-card/80 backdrop-blur-md rounded-xl p-6 border border-primary/20 shadow-xl space-y-4">
            <p className="text-foreground text-center text-lg">
              You{"'"}ll be wearing your beautiful <span className="font-bold text-primary">{selectedClothing}</span> outfit to <span className="font-bold text-primary">{selectedDestination.revealName}</span>!
            </p>
            {selectedDate && selectedTime && (
              <div className="pt-4 border-t border-primary/20 text-center">
                <p className="text-sm text-muted-foreground mb-2">Date & Time</p>
                <p className="text-primary font-semibold">
                  {new Date(selectedDate).toLocaleDateString("en-US", {
                    weekday: "long",
                    month: "long",
                    day: "numeric",
                  })}{" "}
                  at {selectedTime}
                </p>
              </div>
            )}
          </div>

          {/* Dancing hearts */}
          <div className="flex justify-center gap-2">
            {[...Array(5)].map((_, i) => (
              <Heart
                key={i}
                className="text-primary fill-primary animate-bounce"
                style={{
                  animationDelay: `${i * 0.12}s`,
                  width: `${14 + Math.abs(2 - i) * 3}px`,
                  height: `${14 + Math.abs(2 - i) * 3}px`,
                }}
              />
            ))}
          </div>

          {/* Action button */}
          <Button
            onClick={handleGoToEmail}
            size="lg"
            className="bg-primary hover:bg-primary/90 text-primary-foreground font-bold px-12 py-7 text-lg rounded-full shadow-lg hover:shadow-primary/25 transition-all duration-300 hover:scale-105 active:scale-95 w-full"
          >
            <Check className="w-5 h-5 mr-2" />
            Send Email & Confirm
          </Button>
        </div>
      </div>
    )
  }

  // Email screen
  if (stage === "email") {
    return (
      <EmailConfirmationScreen selectedDestination={selectedDestination} selectedClothing={selectedClothing} selectedDate={selectedDate} selectedTime={selectedTime} quizScore={quizScore} />
    )
  }

  return (
    <div className="min-h-screen bg-background flex flex-col items-center justify-center p-4 overflow-hidden relative">
      {/* Animated background hearts */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        {isMounted && [...Array(25)].map((_, i) => {
          // Use a seeded approach for consistent values per index
          const seed = i * 12.9898 + Math.sin(i) * 78.233;
          const random1 = (Math.sin(seed) * 10000) % 1;
          const random2 = (Math.sin(seed + 1) * 10000) % 1;
          const random3 = (Math.sin(seed + 2) * 10000) % 1;
          const random4 = (Math.sin(seed + 3) * 10000) % 1;
          const random5 = (Math.sin(seed + 4) * 10000) % 1;
          
          return (
            <Heart
              key={i}
              className="absolute text-primary/10 fill-primary/5 animate-float"
              style={{
                left: `${random1 * 100}%`,
                top: `${random2 * 100}%`,
                width: `${24 + random3 * 40}px`,
                height: `${24 + random4 * 40}px`,
                animationDelay: `${random5 * 5}s`,
                animationDuration: `${6 + (Math.sin(seed + 5) * 10000 % 1) * 6}s`,
              }}
            />
          )
        })}
      </div>

      {/* Glowing orbs */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-primary/20 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-accent/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: "1s" }} />
      </div>

      {/* Main card */}
      <div
        ref={containerRef}
        className="relative bg-card/90 backdrop-blur-xl rounded-3xl p-8 md:p-12 shadow-2xl border border-border max-w-md w-full min-h-[500px] overflow-hidden"
      >
        {/* Card glow effect */}
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-accent/5 rounded-3xl" />

        <div className="relative text-center space-y-8">
          {/* Animated heart icon */}
          <div className="flex justify-center">
            <div className="relative">
              <Heart className="w-24 h-24 text-primary fill-primary animate-heartbeat drop-shadow-glow" />
              <div className="absolute inset-0 flex items-center justify-center">
                <Heart className="w-24 h-24 text-primary fill-primary animate-ping opacity-30" />
              </div>
            </div>
          </div>

          {/* Title */}
          <div className="space-y-3">
            <p className="text-sm uppercase tracking-[0.3em] text-muted-foreground font-medium">
              A Special Question
            </p>
            <h1 className="text-3xl md:text-4xl font-bold text-foreground leading-tight">
              Will you be my
            </h1>
            <h2 className="text-5xl md:text-6xl font-bold text-primary tracking-tight">
              Valentine?
            </h2>
          </div>

          {/* Dynamic message */}
          <p className="text-muted-foreground text-lg min-h-[28px] transition-all duration-300">
            {isNoButtonMoved ? funnyMessages[noClickCount] : "I promise to make it special..."}
          </p>

          {/* Buttons */}
          <div className="flex justify-center gap-4 pt-4">
            <Button
              onClick={handleYes}
              size="lg"
              className="bg-primary hover:bg-primary/90 text-primary-foreground font-bold px-10 py-7 text-xl rounded-full shadow-lg hover:shadow-primary/25 transition-all duration-300 hover:scale-105 active:scale-95"
            >
              Yes!
            </Button>

            {!isNoButtonMoved && (
              <Button
                onClick={moveNoButton}
                variant="outline"
                size="lg"
                className="border-2 border-muted text-muted-foreground hover:bg-muted/10 font-bold px-10 py-7 text-xl rounded-full transition-all duration-300 bg-transparent"
              >
                No
              </Button>
            )}
          </div>
        </div>

        {/* Floating No button */}
        {isNoButtonMoved && (
          <Button
            onClick={moveNoButton}
            variant="outline"
            className="absolute border-2 border-muted text-muted-foreground hover:bg-muted/10 font-bold px-6 py-4 text-base rounded-full transition-all duration-300 ease-out bg-card/90 backdrop-blur-sm shadow-lg"
            style={{
              left: `${noButtonPosition.x}px`,
              top: `${noButtonPosition.y}px`,
            }}
          >
            No
          </Button>
        )}
      </div>

      {/* Bottom decorative element */}
      <div className="absolute bottom-8 flex gap-3 opacity-60">
        {[...Array(3)].map((_, i) => (
          <Heart
            key={i}
            className="w-4 h-4 text-primary fill-primary"
            style={{ opacity: 1 - i * 0.2 }}
          />
        ))}
      </div>
    </div>
  )
}
