import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { BookOpen, Brain, Target, TrendingUp, Users, Award, Zap, GraduationCap } from 'lucide-react'

function App() {
  const [students, setStudents] = useState([
    { id: 1, name: 'Student A', progress: 75, strengths: ['Math', 'Science'], weaknesses: ['Writing'], engagement: 85 },
    { id: 2, name: 'Student B', progress: 60, strengths: ['Reading', 'History'], weaknesses: ['Math'], engagement: 72 },
    { id: 3, name: 'Student C', progress: 90, strengths: ['Science', 'Art'], weaknesses: [], engagement: 95 },
    { id: 4, name: 'Student D', progress: 45, strengths: ['PE'], weaknesses: ['Math', 'Science'], engagement: 55 },
  ])
  const [isAdapting, setIsAdapting] = useState(true)

  useEffect(() => {
    const interval = setInterval(() => {
      if (isAdapting) {
        setStudents(prev => prev.map(student => ({
          ...student,
          progress: Math.max(0, Math.min(100, student.progress + (Math.random() - 0.5) * 3)),
          engagement: Math.max(0, Math.min(100, student.engagement + (Math.random() - 0.5) * 2))
        })))
      }
    }, 3000)
    return () => clearInterval(interval)
  }, [isAdapting])

  const getProgressColor = (progress) => {
    if (progress > 70) return 'from-green-500 to-emerald-500'
    if (progress > 40) return 'from-yellow-500 to-amber-500'
    return 'from-red-500 to-orange-500'
  }

  const avgProgress = students.reduce((acc, s) => acc + s.progress, 0) / students.length
  const avgEngagement = students.reduce((acc, s) => acc + s.engagement, 0) / students.length

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900/20 to-slate-900 p-8">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-7xl mx-auto"
      >
        <header className="text-center mb-12">
          <motion.h1
            initial={{ scale: 0.9 }}
            animate={{ scale: 1 }}
            className="text-5xl font-bold bg-gradient-to-r from-blue-400 via-cyan-400 to-teal-400 bg-clip-text text-transparent mb-4"
          >
            SwiftLearn
          </motion.h1>
          <p className="text-gray-400 text-lg">Adaptive Curriculum Generator for School Systems</p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <motion.div
            initial={{ x: -50, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            className="lg:col-span-1 space-y-6"
          >
            <div className="bg-white/5 backdrop-blur-xl rounded-2xl p-6 border border-white/10 shadow-2xl">
              <h2 className="text-xl font-semibold mb-6 flex items-center gap-2">
                <Brain className="w-5 h-5 text-blue-400" />
                Class Overview
              </h2>
              
              <div className="text-center mb-6">
                <motion.div
                  animate={{ rotate: isAdapting ? 360 : 0 }}
                  transition={{ duration: 12, repeat: isAdapting ? Infinity : 0, ease: "linear" }}
                  className="w-24 h-24 mx-auto rounded-full bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center mb-4"
                >
                  <GraduationCap className="w-12 h-12 text-white" />
                </motion.div>
                <div className="text-5xl font-bold mb-2">{avgProgress.toFixed(0)}%</div>
                <div className="text-gray-400">Avg Progress</div>
              </div>

              <div className="space-y-3">
                <div className="flex items-center justify-between p-3 bg-white/5 rounded-xl">
                  <div className="flex items-center gap-2">
                    <Users className="w-4 h-4 text-blue-400" />
                    <span className="text-sm">Students</span>
                  </div>
                  <span className="text-blue-400 text-sm">{students.length}</span>
                </div>
                <div className="flex items-center justify-between p-3 bg-white/5 rounded-xl">
                  <div className="flex items-center gap-2">
                    <Target className="w-4 h-4 text-cyan-400" />
                    <span className="text-sm">Engagement</span>
                  </div>
                  <span className="text-cyan-400 text-sm">{avgEngagement.toFixed(0)}%</span>
                </div>
                <div className="flex items-center justify-between p-3 bg-white/5 rounded-xl">
                  <div className="flex items-center gap-2">
                    <Zap className="w-4 h-4 text-teal-400" />
                    <span className="text-sm">AI Adapting</span>
                  </div>
                  <span className={isAdapting ? 'text-green-400' : 'text-gray-400'} text-sm>
                    {isAdapting ? 'Active' : 'Paused'}
                  </span>
                </div>
              </div>
            </div>

            <div className="bg-white/5 backdrop-blur-xl rounded-2xl p-6 border border-white/10 shadow-2xl">
              <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
                <Award className="w-5 h-5 text-blue-400" />
                AI Recommendations
              </h2>
              
              <div className="space-y-2">
                <div className="p-3 bg-blue-500/10 rounded-lg border border-blue-500/20">
                  <div className="text-sm font-medium">Adjust Math difficulty</div>
                  <div className="text-xs text-gray-400">For struggling students</div>
                </div>
                <div className="p-3 bg-cyan-500/10 rounded-lg border border-cyan-500/20">
                  <div className="text-sm font-medium">Add visual content</div>
                  <div className="text-xs text-gray-400">Improve engagement</div>
                </div>
                <div className="p-3 bg-teal-500/10 rounded-lg border border-teal-500/20">
                  <div className="text-sm font-medium">Group project</div>
                  <div className="text-xs text-gray-400">Collaborative learning</div>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ x: 50, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            className="lg:col-span-2"
          >
            <div className="bg-white/5 backdrop-blur-xl rounded-2xl p-6 border border-white/10 shadow-2xl">
              <h2 className="text-xl font-semibold mb-6 flex items-center gap-2">
                <BookOpen className="w-5 h-5 text-blue-400" />
                Student Progress
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {students.map((student) => (
                  <motion.div
                    key={student.id}
                    whileHover={{ scale: 1.02 }}
                    className="p-4 bg-white/5 rounded-xl border border-white/10"
                  >
                    <div className="flex items-center justify-between mb-3">
                      <span className="font-medium">{student.name}</span>
                      <span className={`px-2 py-1 rounded-full text-xs font-medium bg-gradient-to-r ${getProgressColor(student.progress)}`}>
                        {student.progress.toFixed(0)}%
                      </span>
                    </div>

                    <div className="w-full bg-white/10 rounded-full h-2 mb-3">
                      <motion.div
                        className={`h-2 rounded-full bg-gradient-to-r ${getProgressColor(student.progress)}`}
                        initial={{ width: 0 }}
                        animate={{ width: `${student.progress}%` }}
                      />
                    </div>

                    <div className="space-y-2 mb-3">
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-400">Strengths</span>
                        <span className="text-green-400">{student.strengths.join(', ') || 'None'}</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-400">Weaknesses</span>
                        <span className="text-red-400">{student.weaknesses.join(', ') || 'None'}</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-400">Engagement</span>
                        <span className="text-blue-400">{student.engagement.toFixed(0)}%</span>
                      </div>
                    </div>

                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      className="w-full py-2 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-xl font-semibold hover:from-blue-600 hover:to-cyan-600 transition-all"
                    >
                      Generate Lesson
                    </motion.button>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="mt-8 grid grid-cols-1 md:grid-cols-4 gap-4"
        >
          <div className="bg-white/5 backdrop-blur-xl rounded-xl p-4 border border-white/10">
            <div className="text-2xl font-bold text-blue-400">{students.length}</div>
            <div className="text-gray-400 text-sm">Active Students</div>
          </div>
          <div className="bg-white/5 backdrop-blur-xl rounded-xl p-4 border border-white/10">
            <div className="text-2xl font-bold text-cyan-400">{avgProgress.toFixed(0)}%</div>
            <div className="text-gray-400 text-sm">Avg Progress</div>
          </div>
          <div className="bg-white/5 backdrop-blur-xl rounded-xl p-4 border border-white-10">
            <div className="text-2xl font-bold text-teal-400">AI</div>
            <div className="text-gray-400 text-sm">Adaptive Learning</div>
          </div>
          <div className="bg-white/5 backdrop-blur-xl rounded-xl p-4 border border-white-10">
            <div className="text-2xl font-bold text-green-400">{avgEngagement.toFixed(0)}%</div>
            <div className="text-gray-400 text-sm">Engagement</div>
          </div>
        </motion.div>
      </motion.div>
    </div>
  )
}

export default App
