import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'motion/react'
import { assets } from '../assets/assets'

const MotionMain = motion.main
const MotionSection = motion.section
const MotionDiv = motion.div

const faqGroups = [
  {
    title: 'Booking & Reservations',
    questions: [
      ['How do I book a car with CarRental?', 'Choose a vehicle, select your pickup location and rental dates, then complete your booking from the car details page.'],
      ['Can I modify or cancel my reservation?', 'Yes. Contact our support team with your booking details and we will help you review the available options.'],
      ['What are the age requirements for renting a car?', 'Drivers must meet the minimum age requirement shown during booking and hold a valid driving licence.'],
      ['Are there any hidden fees in the rental cost?', 'No. We aim to keep pricing clear. Your total is shown before you submit a booking request.'],
      ['How can I extend my rental period?', 'Please contact us before your return time so we can confirm whether an extension is available.'],
    ],
  },
  {
    title: 'Car Pickup & Return',
    questions: [
      ['Where can I pick up my rental car?', 'Pickup is arranged at the location displayed on the vehicle listing and confirmed with your booking.'],
      ['What do I need to bring for car pickup?', 'Bring your valid driving licence, booking confirmation, and any identification required for your rental.'],
      ['What is the process for returning the car?', 'Return the vehicle to the agreed location at the scheduled time and follow the handover instructions provided by our team.'],
      ['Can I return the car after business hours?', 'Availability varies by location. Contact us in advance so we can arrange the appropriate return option.'],
      ['Do you offer one-way rentals?', 'One-way rentals may be available depending on the vehicle and locations. Contact support to check your request.'],
    ],
  },
  {
    title: 'Payment & Billing',
    questions: [
      ['What payment methods are accepted?', 'Accepted payment options are shown during the booking process. Contact us if you need help with a payment method.'],
      ['Is a security deposit required?', 'A security deposit may be required depending on the vehicle and booking. Any requirement is communicated before confirmation.'],
      ['How is the rental cost calculated?', 'The total is based on the vehicle daily price and the selected rental period.'],
      ['Can I use my own insurance for the rental?', 'Insurance requirements can vary. Please contact us with your policy details before booking.'],
      ['What if I have a question about my billing statement?', 'Our support team can review your booking and help clarify charges on your statement.'],
    ],
  },
  {
    title: 'Additional Services',
    questions: [
      ['Do you offer child safety seats?', 'Availability depends on the location and vehicle. Contact us before booking to request one.'],
      ['Can I add an additional driver to the rental?', 'Additional drivers may be added when they meet the same driving and identification requirements.'],
      ['Do you offer GPS navigation systems?', 'Some vehicles include navigation features. Check the vehicle details or contact us for help choosing one.'],
      ['What should I do in case of an accident or breakdown?', 'Make sure everyone is safe, follow local emergency guidance, and contact our support team as soon as possible.'],
      ['Are pets allowed in the rental cars?', 'Pet policies depend on the vehicle. Contact us before booking so we can confirm the available options.'],
    ],
  },
]

const Faq = () => {
  const [openQuestion, setOpenQuestion] = useState('0-0')

  const toggleQuestion = (id) => setOpenQuestion((current) => current === id ? '' : id)

  return (
    <MotionMain initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.45 }}>
      <section className="relative overflow-hidden bg-light">
        <div className="absolute inset-0 bg-gradient-to-r from-light via-light/90 to-primary/10" />
        <div className="relative px-6 md:px-16 lg:px-24 xl:px-32 max-w-7xl mx-auto min-h-75 py-12 md:py-16 flex flex-col md:flex-row items-center justify-between gap-6">
          <MotionDiv initial={{ opacity: 0, x: -22 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.5 }}>
            <p className="text-sm text-gray-500">Home <span className="mx-2">/</span> FAQ</p>
            <h1 className="text-3xl md:text-4xl font-semibold text-gray-900 mt-3">Frequently Asked <span className="text-primary">Questions</span></h1>
            <p className="text-gray-600 mt-4 max-w-xl">Everything you need to know before you get on the road.</p>
          </MotionDiv>
          <MotionDiv initial={{ opacity: 0, x: 22 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.55, delay: 0.1 }} className="w-full max-w-sm md:max-w-md">
            <img src={assets.banner_car_image} alt="Car rental vehicle" className="w-full drop-shadow-lg" />
          </MotionDiv>
        </div>
      </section>

      <MotionSection initial={{ opacity: 0, y: 22 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.15 }} transition={{ duration: 0.5 }} className="px-6 md:px-16 lg:px-24 xl:px-32 max-w-7xl mx-auto py-16 md:py-22">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-x-10 gap-y-12">
          {faqGroups.map((group, groupIndex) => (
            <section key={group.title}>
              <h2 className="text-lg font-semibold text-gray-900 mb-5">{group.title}</h2>
              <div className="space-y-3">
                {group.questions.map(([question, answer], questionIndex) => {
                  const id = `${groupIndex}-${questionIndex}`
                  const isOpen = openQuestion === id
                  return (
                    <div key={question} className={`border rounded-lg transition ${isOpen ? 'border-primary/30 bg-primary/5' : 'border-borderColor bg-white'}`}>
                      <button type="button" onClick={() => toggleQuestion(id)} aria-expanded={isOpen} className="w-full flex items-center justify-between gap-4 px-4 py-3 text-left text-sm font-medium text-gray-800 cursor-pointer">
                        <span>{question}</span>
                        <span className={`text-primary text-xl leading-none transition-transform ${isOpen ? 'rotate-45' : ''}`} aria-hidden="true">+</span>
                      </button>
                      {isOpen && <div className="px-4 pb-4 text-sm leading-6 text-gray-600">{answer}</div>}
                    </div>
                  )
                })}
              </div>
            </section>
          ))}
        </div>
      </MotionSection>

      <MotionSection initial={{ opacity: 0, y: 22 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.5 }} className="px-6 md:px-16 lg:px-24 xl:px-32 max-w-7xl mx-auto pb-4">
        <div className="relative overflow-hidden rounded-2xl bg-primary px-7 py-9 md:px-12 md:py-11 flex flex-col md:flex-row items-center justify-between gap-7 text-white">
          <div className="absolute -right-20 -top-28 w-72 h-72 rounded-full bg-white/10" />
          <div className="relative">
            <p className="text-white/75 text-sm uppercase tracking-widest font-semibold">Still need help?</p>
            <h2 className="text-3xl font-semibold mt-2">We are here for your journey.</h2>
            <p className="text-white/80 mt-3">Our team is ready to help with any question about your rental.</p>
          </div>
          <Link to="/contact" className="relative shrink-0 px-7 py-3 rounded-lg bg-white text-primary hover:bg-gray-100 transition font-medium">Contact us</Link>
        </div>
      </MotionSection>
    </MotionMain>
  )
}

export default Faq
