import React from 'react'

const Title = ({ title, subTitle, align = 'center' }) => {
  return (
    <div className={`flex flex-col justify-center items-center text-center ${align === "left" ? " md:items-start md:text-left" : ""}`}>
      <h2 className='font-bold text-3xl sm:text-4xl md:text-[40px] text-slate-900 tracking-tight'>
        {title}
      </h2>
      {subTitle && (
        <p className='text-sm md:text-base text-slate-500 mt-2 max-w-156 leading-relaxed'>
          {subTitle}
        </p>
      )}
    </div>
  )
}

export default Title

