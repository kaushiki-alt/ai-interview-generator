'use client'
import InputForm from "@/components/InputForm";
import QuestionCard from "@/components/QuestionCard";
import { useState } from "react";

export default function Home() {
  const [questionDetails, setQuestionDetails] = useState({
    role: "",
    difficulty: "easy",
    level: "",
    noOfQuest: 5,
  })

  const [questions, setQuestions] = useState([]);
  const [message, setMessage] = useState("")
  const [loading, setLoading] = useState(false)

  const suggestedRoles = [
    "Frontend Developer",
    "Backend Developer",
    "Data Analyst"
  ]


  const handleChange = (e) => {

    setQuestionDetails({
      ...questionDetails,
      [e.target.name]: e.target.value,
    })
  }

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (questionDetails.role.trim() === "") {
      setMessage("Please enter a role");
      return
    }

    setLoading(true);
    setMessage("")
    setQuestions([]);

    const response = await fetch('/api/generate', {
      method: 'POST',
      headers: {
        "Content-type": "application/json",
      },

      body: JSON.stringify(questionDetails)
    })



    const { result } = await response.json()

    try {
      if (result === "INVALID_ROLE") {
        setMessage("Invalid role entered. Please enter an IT-related role.")
      } else {
        const parsedQuestions =
          JSON.parse(result);
        setQuestions(parsedQuestions);
      }
    } catch (error) {
      console.log(error)
    }
    finally {
      setLoading(false)
    }
  }

  const handleRoleClick = (role) => {
    setQuestionDetails((prev) => ({
      ...prev,
      role
    }));
    setMessage("")
  }


  return (
    <main className="min-h-screen p-10 overflow-hidden">

      <h1 className="text-4xl font-bold text-center">
        AI Interview Question Generator
      </h1>

      <p className="mt-3 text-secondary text-center">
        Generate interview questions using AI
      </p>

      <div className="grid mt-8 gap-10 grid-cols-1 lg:grid-cols-[360px_1fr] items-center">

        <InputForm onChange={handleChange} onSubmit={handleSubmit} formData={questionDetails} loading={loading} />

        <div className="space-y-4 h-[75vh] overflow-y-scroll pr-2">

          {
            loading ?

              <div
                className="h-[75vh] flex flex-col justify-center items-center gap-4"
              >

                <div className="text-5xl animate-pulse">
                  🧠
                </div>

                <h2 className="text-2xl font-semibold">
                  Generating Questions...
                </h2>

                <p className="text-secondary text-center max-w-sm">
                  AI is preparing personalized interview
                  questions based on your selected role.
                </p>

              </div>
              :
              message ? <div
                className="h-[75vh] flex flex-col justify-center items-center gap-4 text-center px-8"
              >
                <div className="text-5xl">
                  ⚠
                </div>

                <p className="text-secondary max-w-sm">
                  {message}
                </p>
                <div>Try:
                  <div className=" mt-3 flex gap-2 flex-wrap justify-center ">
                    {suggestedRoles.map((role) => (
                      <button key={role} className=" px-3 py-1 rounded-full  bg-slate-100 text-sm cursor-pointer  hover:bg-slate-200 hover:scale-105 transition-all duration-300" onClick={() => handleRoleClick(role)}>
                        {role}
                      </button>
                    ))}
                  </div>
                </div>

              </div> :
                questions.length === 0 ?

                  <div
                    className="h-[75vh] flex flex-col justify-center items-center gap-4 text-center px-8"
                  >
                    <div className="text-5xl">
                      ✨
                    </div>

                    <h2 className="text-2xl font-semibold">
                      Ready to Generate
                    </h2>

                    <p className="text-secondary max-w-sm">
                      Choose a role, difficulty and level
                      to generate AI-powered interview
                      questions.
                    </p>
                    <div className=" mt-3 flex gap-2 flex-wrap justify-center ">
                      {suggestedRoles.map((role) => (
                        <button key={role} className=" px-3 py-1 rounded-full  bg-slate-100 text-sm cursor-pointer  hover:bg-slate-200 hover:scale-105 transition-all duration-300" onClick={() => handleRoleClick(role)}>
                          {role}
                        </button>
                      ))}
                    </div>
                  </div>
                  :
                  questions.map((question, index) => (

                    <QuestionCard
                      key={index}
                      question={question}
                      questNO={index + 1}
                    />

                  ))
          }

        </div>

      </div>
    </main>
  )
}

// role empty state ------------ done
// role buttons

// const sampleQuestions = [
//   "Explain event bubbling in JavaScript.",
//   "What is the difference between state and props in React?",
//   "Why do we use keys in React lists?",
//   "What is debouncing and where would you use it?",
//   "Explain event bubbling in JavaScript.",
//   "What is the difference between state and props in React?",
//   "Why do we use keys in React lists?",
//   "What is debouncing and where would you use it?",
// ];