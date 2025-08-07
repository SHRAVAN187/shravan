import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { Mail, MapPin, LinkedinIcon as LinkedIn, Download, ExternalLink, Award, Star, Twitter } from 'lucide-react'
import Link from "next/link"
import Image from "next/image"

export default function Portfolio() {
  const handleFormSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const formData = new FormData(e.currentTarget)
    const name = formData.get('name') as string
    const email = formData.get('email') as string
    const message = formData.get('message') as string
    
    const subject = `Portfolio Contact from ${name}`
    const body = `Name: ${name}%0D%0AEmail: ${email}%0D%0A%0D%0AMessage:%0D%0A${message}`
    
    window.location.href = `mailto:helloshravan@gmail.com?subject=${encodeURIComponent(subject)}&body=${body}`
  }

  return (
    <>
      <style jsx global>{`
        html {
          scroll-behavior: smooth;
        }
      `}</style>
      <div className="min-h-screen bg-gray-50 text-gray-900">
        {/* Navigation */}
        <nav className="fixed top-0 w-full bg-white/95 backdrop-blur-sm border-b border-gray-200 z-50 shadow-sm">
          <div className="container mx-auto px-4 py-4">
            <div className="flex justify-between items-center">
              <h1 className="text-xl font-bold" style={{ color: "#1A237E" }}>
                Shravan Palankar
              </h1>
              <div className="hidden lg:flex space-x-4 text-sm">
                <a 
                  href="#bio" 
                  className="hover:text-yellow-600 transition-colors text-gray-700 cursor-pointer px-3 py-2 rounded-md hover:bg-yellow-50"
                  onClick={(e) => {
                    e.preventDefault()
                    document.getElementById('bio')?.scrollIntoView({ behavior: 'smooth' })
                  }}
                >
                  Bio
                </a>
                <a 
                  href="#skills" 
                  className="hover:text-yellow-600 transition-colors text-gray-700 cursor-pointer px-3 py-2 rounded-md hover:bg-yellow-50"
                  onClick={(e) => {
                    e.preventDefault()
                    document.getElementById('skills')?.scrollIntoView({ behavior: 'smooth' })
                  }}
                >
                  Skills
                </a>
                <a 
                  href="#education" 
                  className="hover:text-yellow-600 transition-colors text-gray-700 cursor-pointer px-3 py-2 rounded-md hover:bg-yellow-50"
                  onClick={(e) => {
                    e.preventDefault()
                    document.getElementById('education')?.scrollIntoView({ behavior: 'smooth' })
                  }}
                >
                  Education
                </a>
                <a 
                  href="#internships" 
                  className="hover:text-yellow-600 transition-colors text-gray-700 cursor-pointer px-3 py-2 rounded-md hover:bg-yellow-50"
                  onClick={(e) => {
                    e.preventDefault()
                    document.getElementById('internships')?.scrollIntoView({ behavior: 'smooth' })
                  }}
                >
                  Experience
                </a>
                <a 
                  href="#certifications" 
                  className="hover:text-yellow-600 transition-colors text-gray-700 cursor-pointer px-3 py-2 rounded-md hover:bg-yellow-50"
                  onClick={(e) => {
                    e.preventDefault()
                    document.getElementById('certifications')?.scrollIntoView({ behavior: 'smooth' })
                  }}
                >
                  Certifications
                </a>
                <a 
                  href="#achievements" 
                  className="hover:text-yellow-600 transition-colors text-gray-700 cursor-pointer px-3 py-2 rounded-md hover:bg-yellow-50"
                  onClick={(e) => {
                    e.preventDefault()
                    document.getElementById('achievements')?.scrollIntoView({ behavior: 'smooth' })
                  }}
                >
                  Achievements
                </a>
                <a 
                  href="#tools" 
                  className="hover:text-yellow-600 transition-colors text-gray-700 cursor-pointer px-3 py-2 rounded-md hover:bg-yellow-50"
                  onClick={(e) => {
                    e.preventDefault()
                    document.getElementById('tools')?.scrollIntoView({ behavior: 'smooth' })
                  }}
                >
                  Tools
                </a>
                <a 
                  href="#contact" 
                  className="hover:text-yellow-600 transition-colors text-gray-700 cursor-pointer px-3 py-2 rounded-md hover:bg-yellow-50"
                  onClick={(e) => {
                    e.preventDefault()
                    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })
                  }}
                >
                  Contact
                </a>
              </div>
            </div>
          </div>
        </nav>

        {/* Hero Section */}
        <section className="pt-24 pb-16 px-4" style={{ backgroundColor: "#1A237E" }}>
          <div className="container mx-auto text-center">
            <div className="mb-8">
              <Image
                src="/placeholder.svg?height=200&width=200"
                alt="Shravan Palankar Profile Picture"
                width={200}
                height={200}
                className="rounded-full mx-auto mb-6 border-4 border-yellow-400"
              />
              <h1 className="text-4xl md:text-6xl font-bold text-white mb-4">Shravan Palankar</h1>
              <p className="text-lg text-gray-200 max-w-2xl mx-auto mb-8">
                Final Year BBA Student | Business Enthusiast | Aspiring Strategy Consultant
              </p>
              <div className="flex justify-center space-x-4">
                <Button className="bg-yellow-500 hover:bg-yellow-600 text-gray-900 font-semibold">
                  <Download className="w-4 h-4 mr-2" />
                  Download Resume
                </Button>
                <Button
                  variant="outline"
                  className="border-white text-white hover:bg-white hover:text-gray-900 bg-transparent"
                  onClick={() => {
                    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })
                  }}
                >
                  Get In Touch
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Bio Section */}
        <section id="bio" className="py-16 px-4 bg-white">
          <div className="container mx-auto max-w-4xl">
            <h2 className="text-3xl font-bold mb-8 text-center" style={{ color: "#1A237E" }}>
              About Me
            </h2>
            <Card className="bg-white border-gray-200 shadow-lg">
              <CardContent className="p-8">
                <p className="text-gray-700 text-lg leading-relaxed mb-6">
                  I'm a senior undergraduate student at KLE CBALC, Belagavi, pursuing a Bachelor of Business
                  Administration. Alongside academics, I'm continuously developing practical skills in business analysis,
                  market research, and digital marketing by working with real companies through internships and projects.
                </p>
                <p className="text-gray-700 text-lg leading-relaxed mb-6">
                  I've also sharpening my communication, leadership, and teamwork skills by actively participating in
                  college events, competitions, and group activities. I'm passionate about understanding business problems
                  and helping solve them through strategic thinking.
                </p>
                <p className="text-gray-700 text-lg leading-relaxed mb-6">
                  I aim to build a career in management consulting where I can contribute to meaningful solutions and grow
                  alongside industry leaders. I'm passionate about business growth, and I'm actively seeking challenging
                  roles as a Business Analyst or within a Founder's/CEO's Office, where I can contribute to high-impact
                  projects and learn directly from leaders.
                </p>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* Skills Section */}
        <section id="skills" className="py-16 px-4 bg-gray-50">
          <div className="container mx-auto max-w-6xl">
            <h2 className="text-3xl font-bold mb-12 text-center" style={{ color: "#1A237E" }}>
              Skills & Expertise
            </h2>
            <div className="grid md:grid-cols-3 gap-8">
              <Card className="bg-white border-gray-200 shadow-lg transition-all duration-300 hover:scale-105 hover:shadow-xl hover:border-yellow-400">
                <CardHeader>
                  <CardTitle style={{ color: "#1A237E" }}>Marketing & Digital Skills</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-wrap gap-2">
                    <Badge variant="secondary" className="bg-yellow-500 text-gray-900 hover:bg-yellow-600">
                      Digital Marketing
                    </Badge>
                    <Badge variant="secondary" className="bg-yellow-500 text-gray-900 hover:bg-yellow-600">
                      Social Media Marketing
                    </Badge>
                    <Badge variant="secondary" className="bg-yellow-500 text-gray-900 hover:bg-yellow-600">
                      SEO/SEM
                    </Badge>
                    <Badge variant="secondary" className="bg-yellow-500 text-gray-900 hover:bg-yellow-600">
                      Content Strategy
                    </Badge>
                    <Badge variant="secondary" className="bg-yellow-500 text-gray-900 hover:bg-yellow-600">
                      Campaigns
                    </Badge>
                    <Badge variant="secondary" className="bg-yellow-500 text-gray-900 hover:bg-yellow-600">
                      Video Editing
                    </Badge>
                    <Badge variant="secondary" className="bg-yellow-500 text-gray-900 hover:bg-yellow-600">
                      Canva Design
                    </Badge>
                    <Badge variant="secondary" className="bg-yellow-500 text-gray-900 hover:bg-yellow-600">
                      Analytics
                    </Badge>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-white border-gray-200 shadow-lg transition-all duration-300 hover:scale-105 hover:shadow-xl hover:border-yellow-400">
                <CardHeader>
                  <CardTitle style={{ color: "#1A237E" }}>Tools & Software</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-wrap gap-2">
                    <Badge
                      variant="secondary"
                      style={{ backgroundColor: "#1A237E" }}
                      className="text-white hover:opacity-90"
                    >
                      Excel
                    </Badge>
                    <Badge
                      variant="secondary"
                      style={{ backgroundColor: "#1A237E" }}
                      className="text-white hover:opacity-90"
                    >
                      Word
                    </Badge>
                    <Badge
                      variant="secondary"
                      style={{ backgroundColor: "#1A237E" }}
                      className="text-white hover:opacity-90"
                    >
                      Google Workspace
                    </Badge>
                    <Badge
                      variant="secondary"
                      style={{ backgroundColor: "#1A237E" }}
                      className="text-white hover:opacity-90"
                    >
                      Canva
                    </Badge>
                    <Badge
                      variant="secondary"
                      style={{ backgroundColor: "#1A237E" }}
                      className="text-white hover:opacity-90"
                    >
                      Meta Business Suite
                    </Badge>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-white border-gray-200 shadow-lg transition-all duration-300 hover:scale-105 hover:shadow-xl hover:border-yellow-400">
                <CardHeader>
                  <CardTitle style={{ color: "#1A237E" }}>Soft Skills</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-wrap gap-2">
                    <Badge variant="secondary" className="bg-yellow-600 text-white hover:bg-yellow-700">
                      Leadership
                    </Badge>
                    <Badge variant="secondary" className="bg-yellow-600 text-white hover:bg-yellow-700">
                      Communication
                    </Badge>
                    <Badge variant="secondary" className="bg-yellow-600 text-white hover:bg-yellow-700">
                      Public Speaking
                    </Badge>
                    <Badge variant="secondary" className="bg-yellow-600 text-white hover:bg-yellow-700">
                      Time Management
                    </Badge>
                    <Badge variant="secondary" className="bg-yellow-600 text-white hover:bg-yellow-700">
                      Adaptability
                    </Badge>
                    <Badge variant="secondary" className="bg-yellow-600 text-white hover:bg-yellow-700">
                      Presentation
                    </Badge>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Education Section */}
        <section id="education" className="py-16 px-4 bg-white">
          <div className="container mx-auto max-w-4xl">
            <h2 className="text-3xl font-bold mb-12 text-center" style={{ color: "#1A237E" }}>
              Education
            </h2>
            <div className="space-y-6">
              <Card className="bg-white border-gray-200 shadow-lg">
                <CardHeader>
                  <div className="flex justify-between items-start">
                    <div>
                      <CardTitle style={{ color: "#1A237E" }}>Bachelor of Business Administration (BBA)</CardTitle>
                      <CardDescription className="text-gray-600">KLE CBALC, Belagavi</CardDescription>
                    </div>
                    <Badge variant="outline" className="border-yellow-500 text-yellow-700 bg-yellow-50">
                      2023-2026
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-700">
                    Final Year student with Specialization in Business Analytics. Developing expertise in data-driven
                    decision making, statistical analysis, and business intelligence. Relevant coursework includes
                    Strategic Management, Marketing Management, Financial Management, Operations Research, and Advanced
                    Business Analytics.
                  </p>
                  <p className="text-gray-500 mt-2">Currently Pursuing • Expected Graduation: 2026</p>
                </CardContent>
              </Card>

              <Card className="bg-white border-gray-200 shadow-lg">
                <CardHeader>
                  <div className="flex justify-between items-start">
                    <div>
                      <CardTitle style={{ color: "#1A237E" }}>Pre-University Course (PUC) - Commerce</CardTitle>
                      <CardDescription className="text-gray-600">Jain College, Belagavi</CardDescription>
                    </div>
                    <Badge variant="outline" className="border-yellow-500 text-yellow-700 bg-yellow-50">
                      2021-2023
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-700">
                    Completed Pre-University education with Commerce stream, building strong foundation in Accountancy,
                    Business Studies, Economics, and Mathematics. This background provided essential knowledge for
                    pursuing business administration.
                  </p>
                  <p className="text-gray-500 mt-2">Successfully Completed</p>
                </CardContent>
              </Card>

              <Card className="bg-white border-gray-200 shadow-lg">
                <CardHeader>
                  <div className="flex justify-between items-start">
                    <div>
                      <CardTitle style={{ color: "#1A237E" }}>Secondary School Certificate (10th Standard)</CardTitle>
                      <CardDescription className="text-gray-600">Gomatesh Vidyapeeth, Belagavi</CardDescription>
                    </div>
                    <Badge variant="outline" className="border-yellow-500 text-yellow-700 bg-yellow-50">
                      Completed 2021
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-700">
                    Completed secondary education with strong academic performance, establishing a solid foundation in
                    core subjects including Mathematics, Science, Social Studies, and Languages.
                  </p>
                  <p className="text-gray-500 mt-2">Successfully Completed</p>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Internships & Work Experience */}
        <section id="internships" className="py-16 px-4 bg-gray-50">
          <div className="container mx-auto max-w-4xl">
            <h2 className="text-3xl font-bold mb-12 text-center" style={{ color: "#1A237E" }}>
              Internships & Work Experience
            </h2>
            <div className="space-y-8">
              <Card className="bg-white border-gray-200 shadow-lg">
                <CardHeader>
                  <div className="flex justify-between items-start">
                    <div>
                      <CardTitle style={{ color: "#1A237E" }}>Research Intern (Academic Project)</CardTitle>
                      <CardDescription className="text-gray-600">FAAST Network – Belagavi</CardDescription>
                    </div>
                    <Badge variant="outline" className="border-yellow-500 text-yellow-700 bg-yellow-50">
                      Aug 2025 – Present
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent>
                  <ul className="text-gray-700 space-y-2">
                    <li>
                      • Conducting comprehensive research on service expansion and user needs for an internet provider as
                      part of college project
                    </li>
                    <li>• Focused on market surveys and competitor analysis to identify growth opportunities</li>
                    <li>• Gathering customer insights through structured interviews and data analysis</li>
                    <li>• Developing strategic recommendations for service enhancement and market penetration</li>
                  </ul>
                </CardContent>
              </Card>

              <Card className="bg-white border-gray-200 shadow-lg">
                <CardHeader>
                  <div className="flex justify-between items-start">
                    <div>
                      <CardTitle style={{ color: "#1A237E" }}>Social Media & Content Marketer</CardTitle>
                      <CardDescription className="text-gray-600">Outofbox Cloud – Belagavi</CardDescription>
                    </div>
                    <Badge variant="outline" className="border-yellow-500 text-yellow-700 bg-yellow-50">
                      Mar 2025 – Jun 2025
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent>
                  <ul className="text-gray-700 space-y-2">
                    <li>
                      • Developed tutorial videos and digital content to explain product features during launch phase
                    </li>
                    <li>• Contributed to company's social media growth by creating engaging and educational content</li>
                    <li>• Tailored content strategy to target specific user segments and improve engagement rates</li>
                    <li>• Collaborated with product team to ensure accurate representation of features and benefits</li>
                  </ul>
                </CardContent>
              </Card>

              <Card className="bg-white border-gray-200 shadow-lg">
                <CardHeader>
                  <div className="flex justify-between items-start">
                    <div>
                      <CardTitle style={{ color: "#1A237E" }}>Founder's Office Intern</CardTitle>
                      <CardDescription className="text-gray-600">Rivot Motors – Belagavi</CardDescription>
                    </div>
                    <Badge variant="outline" className="border-yellow-500 text-yellow-700 bg-yellow-50">
                      Nov 2024 – Feb 2025
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent>
                  <ul className="text-gray-700 space-y-2">
                    <li>
                      • Worked closely with CEO and communication team to coordinate cross-functional tasks during product
                      development
                    </li>
                    <li>
                      • Supported internal communications and ensured alignment across teams during key project phases
                    </li>
                    <li>• Facilitated communication between different departments to streamline workflow processes</li>
                    <li>• Assisted in strategic planning sessions and documented key decisions and action items</li>
                  </ul>
                </CardContent>
              </Card>

              <Card className="bg-white border-gray-200 shadow-lg">
                <CardHeader>
                  <div className="flex justify-between items-start">
                    <div>
                      <CardTitle style={{ color: "#1A237E" }}>Digital Content Designer</CardTitle>
                      <CardDescription className="text-gray-600">
                        Architecture UK (Remote – UK-based Client)
                      </CardDescription>
                    </div>
                    <Badge variant="outline" className="border-yellow-500 text-yellow-700 bg-yellow-50">
                      Freelance Project
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent>
                  <ul className="text-gray-700 space-y-2">
                    <li>• Created visual and social media content for architecture studio to showcase design concepts</li>
                    <li>• Developed professional creatives tailored for brand identity and online presence</li>
                    <li>• Delivered project highlights through engaging visual storytelling and design elements</li>
                    <li>
                      • Managed remote collaboration with international client, ensuring timely delivery and quality
                      standards
                    </li>
                  </ul>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Certifications Section */}
        <section id="certifications" className="py-16 px-4 bg-white">
          <div className="container mx-auto max-w-4xl">
            <h2 className="text-3xl font-bold mb-12 text-center" style={{ color: "#1A237E" }}>
              Certifications & Courses
            </h2>
            <div className="grid md:grid-cols-2 gap-6">
              <Card className="bg-white border-gray-200 shadow-lg">
                <CardHeader>
                  <CardTitle className="text-lg" style={{ color: "#1A237E" }}>
                    EY CAFTA - Applied Finance, Treasury and Analytics
                  </CardTitle>
                  <CardDescription className="text-gray-600">EY • 2025</CardDescription>
                </CardHeader>
                <CardContent>
                  <Image
                    src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-pFw5OhXdBGHMTtexXOCooHcRbqRElM.png"
                    alt="EY CAFTA Certificate"
                    width={300}
                    height={200}
                    className="rounded-lg mb-4 w-full h-48 object-cover"
                  />
                  <p className="text-gray-700">
                    Certificate of completion for CAFTA's Case Championship 2025, specializing in Blockchain for Treasury
                    and Trade Finance
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Achievements & Events */}
        <section id="achievements" className="py-16 px-4 bg-gray-50">
          <div className="container mx-auto max-w-6xl">
            <h2 className="text-3xl font-bold mb-12 text-center" style={{ color: "#1A237E" }}>
              Achievements & Events
            </h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              <Card className="bg-white border-gray-200 shadow-lg">
                <CardHeader>
                  <Image
                    src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-NVpdGpk7INTeiZrhoQeVc4dtWkNIGW.png"
                    alt="Entrepreneur Hackathon Runner-up"
                    width={300}
                    height={200}
                    className="rounded-lg mb-4 w-full h-48 object-cover"
                  />
                  <CardTitle className="flex items-center" style={{ color: "#1A237E" }}>
                    <Award className="w-5 h-5 mr-2 text-yellow-600" />
                    Entrepreneur Hackathon Runner-up
                  </CardTitle>
                  <CardDescription className="text-gray-600">
                    2nd Place • KLE Tech University, Hubli • 2024
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-700">
                    Secured runner-up position at the Entrepreneur Hackathon with innovative business solution, winning
                    ₹7,000 prize money
                  </p>
                </CardContent>
              </Card>

              <Card className="bg-white border-gray-200 shadow-lg">
                <CardHeader>
                  <Image
                    src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-WfiMitDE60mE4Z5jIyuMFJSzKTq4eR.png"
                    alt="Magnovite Christ Bangalore Event"
                    width={300}
                    height={200}
                    className="rounded-lg mb-4 w-full h-48 object-cover"
                  />
                  <CardTitle className="flex items-center" style={{ color: "#1A237E" }}>
                    <Star className="w-5 h-5 mr-2 text-yellow-600" />
                    Magnovite Christ Bangalore
                  </CardTitle>
                  <CardDescription className="text-gray-600">
                    Participant • Christ University, Bangalore • 2024
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-700">
                    Participated in Entrepreneurship competitions at Magnovite, Christ University's premier tech and management
                    fest
                  </p>
                </CardContent>
              </Card>

              <Card className="bg-white border-gray-200 shadow-lg">
                <CardHeader>
                  <Image
                    src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-A9eb12BuJEeGi8pOwwTRL7i83c5quK.png"
                    alt="Business Pitch Presentation"
                    width={300}
                    height={200}
                    className="rounded-lg mb-4 w-full h-48 object-cover"
                  />
                  <CardTitle className="flex items-center" style={{ color: "#1A237E" }}>
                    <Award className="w-5 h-5 mr-2 text-yellow-600" />
                    Cubex Capital Pitch Event
                  </CardTitle>
                  <CardDescription className="text-gray-600">Presenter • Business Pitch • 2024</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-700">
                    Successfully pitched "The ProCare Company" business idea at Cubex Capital event, showcasing innovative
                    service platform
                  </p>
                </CardContent>
              </Card>

              <Card className="bg-white border-gray-200 shadow-lg">
                <CardHeader>
                  <Image
                    src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-FjapvowPwxFk8MHxGJsJhlJPI3N1ae.png"
                    alt="JJWS Fest by Rotary Club"
                    width={300}
                    height={200}
                    className="rounded-lg mb-4 w-full h-48 object-cover"
                  />
                  <CardTitle className="flex items-center" style={{ color: "#1A237E" }}>
                    <Star className="w-5 h-5 mr-2 text-yellow-600" />
                    JJWS Fest Runner-up
                  </CardTitle>
                  <CardDescription className="text-gray-600">2nd Place 🥈 • Rotary Club Event • 2025</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-700">
                    Secured 2nd place at JJWS Fest organized by Rotary Club for outstanding performance in competitions
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Tools & Platforms */}
        <section id="tools" className="py-16 px-4 bg-white">
          <div className="container mx-auto max-w-6xl">
            <h2 className="text-3xl font-bold mb-12 text-center" style={{ color: "#1A237E" }}>
              Tools & Platforms Familiar With
            </h2>
            <div className="grid md:grid-cols-4 gap-6">
              <Card className="bg-white border-gray-200 shadow-lg text-center p-6">
                <CardHeader>
                  <CardTitle className="text-lg" style={{ color: "#1A237E" }}>
                    Design & Content
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    <Badge variant="outline" className="border-yellow-500 text-yellow-700 bg-yellow-50 w-full">
                      Canva
                    </Badge>
                    <Badge variant="outline" className="border-yellow-500 text-yellow-700 bg-yellow-50 w-full">
                      Video Editing
                    </Badge>
                    <Badge variant="outline" className="border-yellow-500 text-yellow-700 bg-yellow-50 w-full">
                      Content Creation
                    </Badge>
                    <Badge variant="outline" className="border-yellow-500 text-yellow-700 bg-yellow-50 w-full">
                      Visual Design
                    </Badge>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-white border-gray-200 shadow-lg text-center p-6">
                <CardHeader>
                  <CardTitle className="text-lg" style={{ color: "#1A237E" }}>
                    Office & Productivity
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    <Badge
                      variant="outline"
                      style={{ borderColor: "#1A237E", color: "#1A237E", backgroundColor: "#f8f9ff" }}
                      className="w-full"
                    >
                      Microsoft Excel
                    </Badge>
                    <Badge
                      variant="outline"
                      style={{ borderColor: "#1A237E", color: "#1A237E", backgroundColor: "#f8f9ff" }}
                      className="w-full"
                    >
                      Microsoft Word
                    </Badge>
                    <Badge
                      variant="outline"
                      style={{ borderColor: "#1A237E", color: "#1A237E", backgroundColor: "#f8f9ff" }}
                      className="w-full"
                    >
                      Google Workspace
                    </Badge>
                    <Badge
                      variant="outline"
                      style={{ borderColor: "#1A237E", color: "#1A237E", backgroundColor: "#f8f9ff" }}
                      className="w-full"
                    >
                      Google Sheets
                    </Badge>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-white border-gray-200 shadow-lg text-center p-6">
                <CardHeader>
                  <CardTitle className="text-lg" style={{ color: "#1A237E" }}>
                    Marketing & Social
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    <Badge variant="outline" className="border-yellow-600 text-yellow-800 bg-yellow-50 w-full">
                      Meta Business Suite
                    </Badge>
                    <Badge variant="outline" className="border-yellow-600 text-yellow-800 bg-yellow-50 w-full">
                      Social Media Management
                    </Badge>
                    <Badge variant="outline" className="border-yellow-600 text-yellow-800 bg-yellow-50 w-full">
                      Content Strategy
                    </Badge>
                    <Badge variant="outline" className="border-yellow-600 text-yellow-800 bg-yellow-50 w-full">
                      Campaign Management
                    </Badge>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-white border-gray-200 shadow-lg text-center p-6">
                <CardHeader>
                  <CardTitle className="text-lg" style={{ color: "#1A237E" }}>
                    Analytics & Research
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    <Badge variant="outline" className="border-yellow-500 text-yellow-700 bg-yellow-50 w-full">
                      Market Research
                    </Badge>
                    <Badge variant="outline" className="border-yellow-500 text-yellow-700 bg-yellow-50 w-full">
                      Data Analysis
                    </Badge>
                    <Badge variant="outline" className="border-yellow-500 text-yellow-700 bg-yellow-50 w-full">
                      Survey Design
                    </Badge>
                    <Badge variant="outline" className="border-yellow-500 text-yellow-700 bg-yellow-50 w-full">
                      Competitor Analysis
                    </Badge>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section id="contact" className="py-16 px-4 bg-gray-50">
          <div className="container mx-auto max-w-4xl">
            <h2 className="text-3xl font-bold mb-12 text-center" style={{ color: "#1A237E" }}>
              Get In Touch
            </h2>
            <div className="grid md:grid-cols-2 gap-8">
              <Card className="bg-white border-gray-200 shadow-lg">
                <CardHeader>
                  <CardTitle style={{ color: "#1A237E" }}>Contact Information</CardTitle>
                  <CardDescription className="text-gray-600">
                    I'm actively seeking opportunities in management consulting. Let's connect!
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center space-x-3">
                    <Mail className="w-5 h-5 text-yellow-600" />
                    <a 
                      href="mailto:helloshravan@gmail.com" 
                      className="text-gray-700 hover:text-yellow-600 transition-colors"
                    >
                      helloshravan@gmail.com
                    </a>
                  </div>
                  <div className="flex items-center space-x-3">
                    <Mail className="w-5 h-5 text-yellow-600" />
                    <a 
                      href="mailto:Shravanpalankar@klecbalc.edu.in" 
                      className="text-gray-700 hover:text-yellow-600 transition-colors"
                    >
                      Shravanpalankar@klecbalc.edu.in
                    </a>
                    <Badge variant="outline" className="border-yellow-500 text-yellow-700 bg-yellow-50 text-xs">
                      College
                    </Badge>
                  </div>
                  <div className="flex items-center space-x-3">
                    <MapPin className="w-5 h-5 text-yellow-600" />
                    <span className="text-gray-700">Belagavi, Karnataka, India</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <span className="w-5 h-5 text-yellow-600 flex items-center justify-center text-sm">🎂</span>
                    <span className="text-gray-700">Born: 26th May 2005</span>
                  </div>
                  <div className="flex space-x-4 pt-4">
                    <Link
                      href="https://www.linkedin.com/in/shravan-palankar-3a3a48256/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-yellow-600 hover:text-yellow-700 transition-colors"
                    >
                      <LinkedIn className="w-6 h-6" />
                    </Link>
                    <Link 
                      href="https://x.com/home" 
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-yellow-600 hover:text-yellow-700 transition-colors"
                    >
                      <Twitter className="w-6 h-6" />
                    </Link>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-white border-gray-200 shadow-lg">
                <CardHeader>
                  <CardTitle style={{ color: "#1A237E" }}>Send a Message</CardTitle>
                  <CardDescription className="text-gray-600">
                    Interested in discussing management consulting opportunities? Drop me a line.
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <form className="space-y-4" onSubmit={handleFormSubmit}>
                    <div>
                      <Label htmlFor="name" className="text-gray-700">
                        Name
                      </Label>
                      <Input
                        id="name"
                        name="name"
                        placeholder="Your name"
                        required
                        className="bg-white border-gray-300 text-gray-900 placeholder-gray-500 focus:border-yellow-500 focus:ring-yellow-500"
                      />
                    </div>
                    <div>
                      <Label htmlFor="email" className="text-gray-700">
                        Email
                      </Label>
                      <Input
                        id="email"
                        name="email"
                        type="email"
                        placeholder="your.email@example.com"
                        required
                        className="bg-white border-gray-300 text-gray-900 placeholder-gray-500 focus:border-yellow-500 focus:ring-yellow-500"
                      />
                    </div>
                    <div>
                      <Label htmlFor="message" className="text-gray-700">
                        Message
                      </Label>
                      <Textarea
                        id="message"
                        name="message"
                        placeholder="Tell me about the opportunity..."
                        required
                        className="bg-white border-gray-300 text-gray-900 placeholder-gray-500 min-h-[120px] focus:border-yellow-500 focus:ring-yellow-500"
                      />
                    </div>
                    <Button type="submit" className="w-full bg-yellow-500 hover:bg-yellow-600 text-gray-900 font-semibold">
                      Send Message
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="py-8 px-4 border-t border-gray-200 bg-white">
          <div className="container mx-auto text-center">
            <p className="text-gray-600">© {new Date().getFullYear()} Shravan Palankar. All rights reserved.</p>
          </div>
        </footer>
      </div>
    </>
  )
}
