import React, { useState } from 'react'
import { Check } from "lucide-react";
import { Copy } from 'lucide-react';

const QuestionCard = ({questNO, question}) => {
const [copied, setCopied] = useState(false)

const handleCopy = async (question) => {
  try {
    await navigator.clipboard.writeText(question);
    setCopied(true);

    setTimeout(() => {
      setCopied(false)
    }, 400);
  }
  catch(error){
    console.error(
      "Failed to copy:",
      error
    )
  }
}

  return (
    <div className='bg-card p-6 rounded-lg flex items-center mt-4 shadow-sm gap-4 '>
      <div className="flex flex-col gap-2">
        <p className="text-secondary">Question {questNO}</p>
        <h3 className='text-primary font-medium text-lg'>{question}</h3>
      </div>

<button
  type="button"
  onClick={() => handleCopy(question)}
  className=" ml-auto border border-border p-2 rounded-xl cursor-pointer transition-all duration-300  hover:bg-slate-100 hover:shadow-s" >
{ copied ? <Check className=" w-4 h-4 text-green-600 " /> : 
<Copy className=" w- h-4 text-secondary " /> }
</button>
    </div>
  )
}

export default QuestionCard
