import React from "react"
import { useNavigate } from "react-router-dom"
import { Button } from "@/components/ui/button"

const CallToAction = () => {
  const navigate = useNavigate()

  const handleGetStarted = () => {
    navigate("/dashboard")
  }

  return (
  <section className="bg-linear-to-r from-blue-500 via-indigo-500 to-purple-600 py-20 text-center text-white">
      <h2 className="mb-4 text-3xl font-semibold">
        Ready to transform your workflow?
      </h2>
      <p className="mb-8 text-lg">
        Join thousands of teams already using TaskFlow
      </p>
      <Button size="lg" variant="secondary" onClick={handleGetStarted}>
        Get Started Free
      </Button>
    </section>
  )
}

export default CallToAction
