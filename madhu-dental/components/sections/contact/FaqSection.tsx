'use client'

import { useState } from 'react'
import { ChevronDown } from 'lucide-react'
import { AnimatePresence, motion } from 'framer-motion'
import { FadeUp } from '@/components/animations/MotionWrapper'
import { FAQ_ITEMS } from '@/lib/constants/faq'

function FaqItem({ question, answer, isOpen, onToggle }: {
  question: string
  answer: string
  isOpen: boolean
  onToggle: () => void
}) {
  return (
    <div className="glass-card rounded-2xl overflow-hidden border border-white/40">
      <button
        className="w-full p-6 text-left flex justify-between items-center focus:outline-none focus-visible:ring-2 focus-visible:ring-primary/30"
        onClick={onToggle}
        aria-expanded={isOpen}
      >
        <span className="text-lg font-semibold text-on-background pr-4">{question}</span>
        <motion.div
          animate={{ rotate: isOpen ? 180 : 0 }}
          transition={{ duration: 0.3 }}
          className="shrink-0"
        >
          <ChevronDown className="w-5 h-5 text-primary" />
        </motion.div>
      </button>

      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            key="content"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.4, ease: [0.4, 0, 0.2, 1] }}
            style={{ overflow: 'hidden' }}
          >
            <p className="px-6 pb-6 text-body-md text-on-secondary-container leading-relaxed">
              {answer}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export function FaqSection() {
  const [openId, setOpenId] = useState<string | null>(null)

  const toggle = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id))
  }

  return (
    <section className="bg-surface-container-low py-24">
      <div className="max-w-container-max mx-auto px-5 md:px-16">
        <FadeUp className="text-center mb-16">
          <h2 className="text-headline-md font-semibold text-on-background mb-4">
            Patient Questions
          </h2>
          <p className="text-body-md text-on-secondary-container max-w-xl mx-auto leading-relaxed">
            Everything you need to know about your visit to Madhu Dental Care.
          </p>
        </FadeUp>

        <div className="max-w-3xl mx-auto flex flex-col gap-4">
          {FAQ_ITEMS.map((item) => (
            <FadeUp key={item.id}>
              <FaqItem
                question={item.question}
                answer={item.answer}
                isOpen={openId === item.id}
                onToggle={() => toggle(item.id)}
              />
            </FadeUp>
          ))}
        </div>
      </div>
    </section>
  )
}
