import React, { useState } from 'react'
import { motion } from 'motion/react'
import toast from 'react-hot-toast'

const MotionMain = motion.main
const MotionSection = motion.section
const MotionArticle = motion.article

const contactCards = [
  { icon: '⌖', title: 'Address', lines: ['1234 Luxury Drive', 'San Francisco, CA 94107'] },
  { icon: '✉', title: 'Email', lines: ['info@example.com', 'support@example.com'] },
  { icon: '☎', title: 'Phone', lines: ['+1 234 567890', '+1 987 654321'] },
  { icon: '◷', title: 'Working Hours', lines: ['Mon – Fri: 9 AM – 6 PM', 'Sat: 10 AM – 4 PM'] },
]

const initialForm = { firstName: '', lastName: '', email: '', subject: '', message: '' }

const Contact = () => {
  const [form, setForm] = useState(initialForm)

  const handleSubmit = (event) => {
    event.preventDefault()

    if (Object.values(form).some((value) => !value.trim())) {
      toast.error('Please complete all fields')
      return
    }

    if (!/^\S+@\S+\.\S+$/.test(form.email)) {
      toast.error('Please enter a valid email address')
      return
    }

    toast.success('Thanks for reaching out! We will get back to you soon.')
    setForm(initialForm)
  }

  const updateField = (event) => {
    const { name, value } = event.target
    setForm((currentForm) => ({ ...currentForm, [name]: value }))
  }

  return (
    <MotionMain className="bg-light/50 py-16 md:py-20">
      <div className="px-6 md:px-16 lg:px-24 xl:px-32 max-w-7xl mx-auto">
        <MotionSection
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center"
        >
          <p className="text-primary font-medium tracking-wide uppercase text-sm">Contact us</p>
          <h1 className="text-3xl md:text-4xl font-semibold text-gray-900 mt-2">Let us <span className="text-primary">help you</span></h1>
          <p className="text-gray-500 mt-4 max-w-2xl mx-auto">Have a question about a rental or need help with a booking? Our team is here for you.</p>
        </MotionSection>

        <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mt-12">
          {contactCards.map((card, index) => (
            <MotionArticle
              key={card.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: index * 0.1 }}
              className="bg-white border border-borderColor rounded-xl px-6 py-7 text-center shadow-sm"
            >
              <span className="w-13 h-13 mx-auto rounded-full bg-light text-primary text-3xl flex items-center justify-center" aria-hidden="true">{card.icon}</span>
              <h2 className="text-lg font-semibold text-gray-900 mt-5">{card.title}</h2>
              <div className="text-gray-500 text-sm leading-6 mt-3">
                {card.lines.map((line) => <p key={line}>{line}</p>)}
              </div>
            </MotionArticle>
          ))}
        </section>

        <MotionSection
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="max-w-4xl mx-auto mt-16 bg-white border border-borderColor rounded-xl p-6 md:p-10 shadow-sm"
        >
          <div className="text-center">
            <h2 className="text-3xl font-semibold text-gray-900">Get in <span className="text-primary">touch</span></h2>
            <p className="text-gray-500 mt-3">Fill out the form below and we will respond as soon as possible.</p>
          </div>

          <form onSubmit={handleSubmit} className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-5">
            <input name="firstName" value={form.firstName} onChange={updateField} placeholder="First Name" className="contact-input" aria-label="First Name" />
            <input name="lastName" value={form.lastName} onChange={updateField} placeholder="Last Name" className="contact-input" aria-label="Last Name" />
            <input name="email" type="email" value={form.email} onChange={updateField} placeholder="Email Address" className="contact-input md:col-span-2" aria-label="Email Address" />
            <input name="subject" value={form.subject} onChange={updateField} placeholder="Subject" className="contact-input md:col-span-2" aria-label="Subject" />
            <textarea name="message" value={form.message} onChange={updateField} placeholder="Your Message" rows="6" className="contact-input resize-y md:col-span-2" aria-label="Your Message" />
            <button type="submit" className="md:col-span-2 justify-self-center px-9 py-3 bg-primary hover:bg-primary-dull text-white rounded-lg font-medium transition cursor-pointer">Submit Form</button>
          </form>
        </MotionSection>
      </div>
    </MotionMain>
  )
}

export default Contact
