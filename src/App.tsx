import { motion } from 'framer-motion'
import {
  ArrowUpRight,
  AtSign,
  Brain,
  CirclePlay,
  Code2,
  MessageCircle,
  Phone,
  PlayCircle,
  Send,
  ShieldCheck,
  Sparkles,
  TrendingUp,
  type LucideIcon,
} from 'lucide-react'

type LinkItem = {
  name: string
  url: string
  icon: LucideIcon
}

const socialLinks: LinkItem[] = [
  { name: 'YouTube', url: 'https://www.youtube.com/channel/UCLTwmYB0JL53k567AzWRlUw', icon: PlayCircle },
  { name: 'TikTok', url: 'https://www.tiktok.com/@fathey.kilaney', icon: CirclePlay },
  { name: 'Instagram', url: 'https://www.instagram.com/fathey_kilany?igsh=MXJoNXJ0YzN4NXB6ZQ==', icon: MessageCircle },
  { name: 'Threads', url: 'https://www.threads.com/@fathey_kilany', icon: AtSign },
  { name: 'Facebook Page', url: 'https://www.facebook.com/share/18oD63w9wP/', icon: Send },
  { name: 'Facebook Profile', url: 'https://www.facebook.com/fathey.waheed', icon: Send },
]

const communityLinks: LinkItem[] = [
  { name: 'Main Community', url: 'https://chat.whatsapp.com/GGScC8TxwOG1VnWTbmZ2vz', icon: Send },
  { name: 'AI Innovation Labs', url: 'https://chat.whatsapp.com/G5wa012Y9WO4WVKv7fv4Fb', icon: Brain },
  { name: 'Code Architecture Elite', url: 'https://chat.whatsapp.com/HGWDpASMn6zG60BK6dgTE2', icon: Code2 },
  { name: 'Cyber Shield Elite', url: 'https://chat.whatsapp.com/HeFpwjDA3I60IeaLaZGotI', icon: ShieldCheck },
  { name: 'Digital Growth Masters', url: 'https://chat.whatsapp.com/H1YSGRtGttyGSUvPYff4tN', icon: TrendingUp },
  { name: 'Gold Path Signals', url: 'https://chat.whatsapp.com/H4PyWcUJ36BJddvhnkN8Ex', icon: Sparkles },
]

function App() {
  return (
    <div className="min-h-screen bg-transparent text-zinc-100">
      <div className="mx-auto flex max-w-7xl flex-col gap-4 px-4 py-4 sm:px-6 lg:px-8 lg:py-8">
        <motion.header
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="flex items-center justify-between rounded-full border border-[#b68a2f]/30 bg-[#111111]/80 px-4 py-3 shadow-[0_8px_30px_rgba(0,0,0,0.3)] backdrop-blur"
        >
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-full border border-[#d4a93a]/40 bg-[#161616] text-sm font-semibold text-[#f3c96e]">
              FW
            </div>
            <div>
              <p className="text-sm font-semibold tracking-[0.3em] text-[#f3c96e]">FWK TECH NEXUS</p>
              <p className="text-xs text-zinc-400">Premium digital hub</p>
            </div>
          </div>
          <a
            href="https://wa.me/201095018521"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden rounded-full border border-[#c5972f]/30 bg-[#1e1e1e] px-4 py-2 text-sm text-zinc-200 transition hover:border-[#f3c96e] hover:text-[#f3c96e] sm:inline-flex"
          >
            Direct Contact
          </a>
        </motion.header>

        <main className="grid gap-4 lg:grid-cols-[1.25fr_0.75fr]">
          <motion.section
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.06 }}
            className="rounded-[2rem] border border-[#b68a2f]/25 bg-[#121212]/90 p-6 shadow-[0_20px_80px_rgba(0,0,0,0.35)] backdrop-blur sm:p-8"
          >
            <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
              <div className="max-w-2xl">
                <div className="mb-4 inline-flex rounded-full border border-[#c89a2f]/30 bg-[#1b1b1b] px-3 py-1 text-xs font-semibold uppercase tracking-[0.35em] text-[#f0c869]">
                  Brand • Focus • Growth
                </div>
                <h1 className="text-4xl font-semibold leading-tight text-white sm:text-5xl lg:text-6xl">
                  Fathy Wahid Nexus
                </h1>
                <p className="mt-4 max-w-xl text-base leading-8 text-zinc-300 sm:text-lg">
                  Code • AI • Security • Trading • Marketing
                </p>
                <p className="mt-5 max-w-xl text-sm leading-7 text-zinc-400 sm:text-base">
                  A polished hub for my content, communities, and digital presence — built with a premium matte black and gold feel.
                </p>
                <div className="mt-6 flex flex-wrap gap-3">
                  <a
                    href="https://wa.me/201095018521"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-[#d4a93a]/40 bg-[#1d1d1d] px-4 py-2 text-sm font-medium text-[#f8d57a] transition hover:border-[#f8d57a] hover:bg-[#242424]"
                  >
                    <Phone size={16} />
                    WhatsApp Direct Contact
                  </a>
                  <a
                    href="#links"
                    className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm font-medium text-zinc-200 transition hover:bg-white/10"
                  >
                    Explore Links
                    <ArrowUpRight size={16} />
                  </a>
                </div>
              </div>

              <div className="relative mx-auto flex h-40 w-40 items-center justify-center rounded-[2rem] border border-[#d7ad3d]/35 bg-gradient-to-br from-[#141414] to-[#0b0b0b] shadow-[0_20px_60px_rgba(0,0,0,0.4)] lg:mx-0">
                <div className="absolute inset-3 rounded-[1.5rem] border border-[#d7ad3d]/20" />
                <div className="absolute inset-6 rounded-[1.3rem] border border-[#d7ad3d]/20" />
                <span className="text-4xl font-semibold tracking-[0.25em] text-[#f2c86b]">FW</span>
              </div>
            </div>
          </motion.section>

          <motion.section
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.12 }}
            className="rounded-[2rem] border border-[#b68a2f]/25 bg-[#131313]/90 p-6 shadow-[0_20px_80px_rgba(0,0,0,0.35)] backdrop-blur"
          >
            <div className="flex items-center gap-2 text-[#f3c96e]">
              <Phone size={18} />
              <p className="text-sm font-semibold uppercase tracking-[0.25em]">Direct Contact</p>
            </div>
            <h2 className="mt-4 text-2xl font-semibold text-white">Reach me instantly</h2>
            <p className="mt-3 text-sm leading-7 text-zinc-400">
              For direct collaboration or quick conversations, open WhatsApp and connect right away.
            </p>
            <a
              href="https://wa.me/201095018521"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 flex items-center justify-between rounded-2xl border border-[#d4a93a]/30 bg-[#1b1b1b] px-4 py-4 transition hover:border-[#f2c86b] hover:bg-[#222222]"
            >
              <div>
                <p className="text-sm font-semibold text-white">WhatsApp</p>
                <p className="text-sm text-zinc-400">+20 109 501 8521</p>
              </div>
              <ArrowUpRight className="text-[#f3c96e]" size={18} />
            </a>
          </motion.section>
        </main>

        <section id="links" className="grid gap-4 xl:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.18 }}
            className="rounded-[2rem] border border-[#b68a2f]/25 bg-gradient-to-br from-[#141414] to-[#0c0c0c] p-6 shadow-[0_20px_80px_rgba(0,0,0,0.3)] backdrop-blur xl:col-span-2"
          >
            <div className="mb-4 flex items-center justify-between">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.3em] text-[#f3c96e]">About</p>
                <h2 className="mt-1 text-xl font-semibold text-white">Who I am</h2>
              </div>
              <div className="rounded-full border border-[#d4a93a]/30 bg-[#1a1a1a] p-2 text-[#f3c96e]">
                <Sparkles size={16} />
              </div>
            </div>

            <div className="flex flex-col gap-6 sm:flex-row sm:items-center">
              <div className="flex-1">
                <p className="max-w-3xl text-sm leading-8 text-zinc-300 sm:text-base">
                  I am Fathy Wahid, a 24-year-old Information Systems student at Menofia University. I specialize in building scalable AI-integrated web applications, professional software development, and digital growth strategies. My expertise spans across AI model training, Cybersecurity, and Financial Market Analysis.
                </p>
              </div>

              <div className="flex-shrink-0">
                <div className="w-36">
                  <img
                    src="/profile.png"
                    alt="Fathy Wahid"
                    className="h-36 w-36 rounded-2xl object-cover ring-2 ring-[#d4a93a]/30"
                  />
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.24 }}
            className="rounded-[2rem] border border-[#b68a2f]/25 bg-[#121212]/90 p-5 shadow-[0_20px_80px_rgba(0,0,0,0.3)] backdrop-blur"
          >
            <div className="mb-4 flex items-center justify-between">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.3em] text-[#f3c96e]">Social</p>
                <h2 className="mt-1 text-xl font-semibold text-white">Visual & social platforms</h2>
              </div>
              <div className="rounded-full border border-[#d4a93a]/30 bg-[#1a1a1a] p-2 text-[#f3c96e]">
                <Sparkles size={16} />
              </div>
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              {socialLinks.map((item, index) => {
                const Icon = item.icon
                return (
                  <motion.a
                    key={item.name}
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 + index * 0.04 }}
                    whileHover={{ y: -3, scale: 1.01 }}
                    className="flex items-center justify-between rounded-2xl border border-white/10 bg-[#1a1a1a] px-4 py-3 text-sm text-zinc-200 transition hover:border-[#d4a93a]/40 hover:bg-[#202020]"
                  >
                    <span className="flex items-center gap-3">
                      <span className="rounded-xl border border-[#d4a93a]/30 bg-[#232323] p-2 text-[#f3c96e]">
                        <Icon size={16} />
                      </span>
                      {item.name}
                    </span>
                    <ArrowUpRight size={16} className="text-zinc-500" />
                  </motion.a>
                )
              })}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.3 }}
            className="rounded-[2rem] border border-[#b68a2f]/25 bg-[#121212]/90 p-5 shadow-[0_20px_80px_rgba(0,0,0,0.3)] backdrop-blur"
          >
            <div className="mb-4 flex items-center justify-between">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.3em] text-[#f3c96e]">Communities</p>
                <h2 className="mt-1 text-xl font-semibold text-white">WhatsApp hubs</h2>
              </div>
              <div className="rounded-full border border-[#d4a93a]/30 bg-[#1a1a1a] p-2 text-[#f3c96e]">
                <Send size={16} />
              </div>
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              {communityLinks.map((item, index) => {
                const Icon = item.icon
                return (
                  <motion.a
                    key={item.name}
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.14 + index * 0.04 }}
                    whileHover={{ y: -3, scale: 1.01 }}
                    className="flex items-center justify-between rounded-2xl border border-white/10 bg-[#1a1a1a] px-4 py-3 text-sm text-zinc-200 transition hover:border-[#d4a93a]/40 hover:bg-[#202020]"
                  >
                    <span className="flex items-center gap-3">
                      <span className="rounded-xl border border-[#d4a93a]/30 bg-[#232323] p-2 text-[#f3c96e]">
                        <Icon size={16} />
                      </span>
                      {item.name}
                    </span>
                    <ArrowUpRight size={16} className="text-zinc-500" />
                  </motion.a>
                )
              })}
            </div>
          </motion.div>
        </section>
      </div>
    </div>
  )
}

export default App
