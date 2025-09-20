import { Train, Brain, Target, Users, Award, Globe, Zap, Shield } from "lucide-react";

export function AboutSection() {
  return (
    <section id="about" className="py-16 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="flex items-center justify-center mb-6">
            <Train className="h-12 w-12 text-blue-600 mr-4" />
            <h2 className="text-4xl font-bold text-slate-900">About Niyantrak One</h2>
          </div>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed">
            Revolutionizing railway transportation through cutting-edge AI technology, 
            real-time optimization, and intelligent traffic management systems.
          </p>
        </div>

        {/* Mission & Vision */}
        <div className="grid lg:grid-cols-2 gap-12 mb-16">
          <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-2xl p-8">
            <div className="flex items-center mb-6">
              <Target className="h-8 w-8 text-blue-600 mr-3" />
              <h3 className="text-2xl font-bold text-slate-900">Our Mission</h3>
            </div>
            <p className="text-slate-700 leading-relaxed">
              To transform railway transportation by implementing intelligent traffic optimization 
              systems that reduce delays, increase efficiency, and enhance passenger experience 
              through advanced AI algorithms and real-time data analysis.
            </p>
          </div>

          <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-2xl p-8">
            <div className="flex items-center mb-6">
              <Globe className="h-8 w-8 text-green-600 mr-3" />
              <h3 className="text-2xl font-bold text-slate-900">Our Vision</h3>
            </div>
            <p className="text-slate-700 leading-relaxed">
              To become the global leader in railway traffic optimization, creating a world 
              where trains run seamlessly, passengers reach their destinations on time, 
              and railway networks operate at maximum efficiency with minimal environmental impact.
            </p>
          </div>
        </div>

        {/* What We Do */}
        <div className="mb-16">
          <h3 className="text-3xl font-bold text-center text-slate-900 mb-12">
            What We Do
          </h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="text-center p-6">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Brain className="h-8 w-8 text-blue-600" />
              </div>
              <h4 className="text-xl font-semibold text-slate-900 mb-3">AI-Powered Optimization</h4>
              <p className="text-slate-600">
                Advanced machine learning algorithms analyze traffic patterns and optimize 
                train schedules in real-time for maximum efficiency.
              </p>
            </div>

            <div className="text-center p-6">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Zap className="h-8 w-8 text-green-600" />
              </div>
              <h4 className="text-xl font-semibold text-slate-900 mb-3">Real-Time Monitoring</h4>
              <p className="text-slate-600">
                Live tracking and monitoring of railway networks with instant alerts 
                and predictive analytics for proactive management.
              </p>
            </div>

            <div className="text-center p-6">
              <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Shield className="h-8 w-8 text-purple-600" />
              </div>
              <h4 className="text-xl font-semibold text-slate-900 mb-3">Safety Enhancement</h4>
              <p className="text-slate-600">
                Comprehensive safety protocols and collision avoidance systems 
                to ensure passenger and cargo security.
              </p>
            </div>
          </div>
        </div>

        {/* Technology Stack */}
        <div className="mb-16">
          <h3 className="text-3xl font-bold text-center text-slate-900 mb-12">
            Our Technology
          </h3>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-slate-50 rounded-xl p-8">
              <h4 className="text-xl font-semibold text-slate-900 mb-4">Frontend Technologies</h4>
              <ul className="space-y-2 text-slate-600">
                <li>• React.js with TypeScript for robust user interfaces</li>
                <li>• Tailwind CSS for modern, responsive design</li>
                <li>• Leaflet.js for interactive railway network mapping</li>
                <li>• Real-time data visualization with ECharts</li>
              </ul>
            </div>
            <div className="bg-slate-50 rounded-xl p-8">
              <h4 className="text-xl font-semibold text-slate-900 mb-4">Backend & AI</h4>
              <ul className="space-y-2 text-slate-600">
                <li>• Python with FastAPI for high-performance APIs</li>
                <li>• Machine Learning algorithms for traffic optimization</li>
                <li>• Real-time data processing and analysis</li>
                <li>• Advanced simulation engines for testing scenarios</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Key Features */}
        <div className="mb-16">
          <h3 className="text-3xl font-bold text-center text-slate-900 mb-12">
            Key Features
          </h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-white border border-slate-200 rounded-lg p-6 text-center hover:shadow-lg transition-shadow">
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mx-auto mb-4">
                <Train className="h-6 w-6 text-blue-600" />
              </div>
              <h4 className="font-semibold text-slate-900 mb-2">Route Optimization</h4>
              <p className="text-sm text-slate-600">Intelligent path planning for maximum efficiency</p>
            </div>

            <div className="bg-white border border-slate-200 rounded-lg p-6 text-center hover:shadow-lg transition-shadow">
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mx-auto mb-4">
                <Users className="h-6 w-6 text-green-600" />
              </div>
              <h4 className="font-semibold text-slate-900 mb-2">Passenger Experience</h4>
              <p className="text-sm text-slate-600">Enhanced comfort and on-time arrivals</p>
            </div>

            <div className="bg-white border border-slate-200 rounded-lg p-6 text-center hover:shadow-lg transition-shadow">
              <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mx-auto mb-4">
                <Award className="h-6 w-6 text-purple-600" />
              </div>
              <h4 className="font-semibold text-slate-900 mb-2">Performance Analytics</h4>
              <p className="text-sm text-slate-600">Comprehensive reporting and insights</p>
            </div>

            <div className="bg-white border border-slate-200 rounded-lg p-6 text-center hover:shadow-lg transition-shadow">
              <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center mx-auto mb-4">
                <Brain className="h-6 w-6 text-orange-600" />
              </div>
              <h4 className="font-semibold text-slate-900 mb-2">Predictive Analytics</h4>
              <p className="text-sm text-slate-600">AI-powered forecasting and planning</p>
            </div>
          </div>
        </div>

        {/* Impact & Benefits */}
        <div className="bg-gradient-to-r from-blue-600 to-indigo-700 rounded-2xl p-12 text-white text-center">
          <h3 className="text-3xl font-bold mb-8">Our Impact</h3>
          <div className="grid md:grid-cols-3 gap-8">
            <div>
              <div className="text-4xl font-bold mb-2">30%</div>
              <div className="text-blue-100">Reduction in Delays</div>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">25%</div>
              <div className="text-blue-100">Increase in Efficiency</div>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">99.9%</div>
              <div className="text-blue-100">System Reliability</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
