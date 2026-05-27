'use client'
import React from 'react'

const InputForm = ({onChange, onSubmit, formData, loading}) => {
    // const [noOfQuest, setNoOfQuest] = useState(5);

    return (
        <form className="flex flex-col bg-card gap-4 p-8 w-full mx-auto lg:w-90 rounded-3xl shadow-sm h-fit">
            <h1 className='text-text-primary font-semibold text-xl mb-2'> Generate Questions</h1>
            <input type="text" name="role" id="role" value={formData.role} onChange={onChange} placeholder='Frontend Developer' className='border border-input rounded-lg p-3' />
            <select type="text" name="level" id="level" value={formData.level} onChange={onChange} className='border border-input rounded-lg p-3'>
                <option>Intern</option>
                <option>junior</option>
                <option>Senior</option>
            </select>
            <select type="text" name="difficulty" id="difficulty" value={formData.difficulty} onChange={onChange} className='border border-input rounded-lg p-3'>
                <option>easy</option>
                <option>medium</option>
                <option>difficult</option>
            </select>

            <input type="number" name="noOfQuest" id="noOfQuest" value={formData.noOfQuest} onChange={onChange} className='border border-input rounded-lg p-3'/>

            <button type="submit" disabled={loading} onClick={onSubmit} className={`bg-btn-bg text-btn-text p-2 py-3 ${loading? "" : "cursor-pointer"} rounded-lg  hover:shadow-md transition-all duration-300`}>{
                loading ? "Generating..." : "Generate Questions"
                }</button>
        </form>
    )
}

export default InputForm
