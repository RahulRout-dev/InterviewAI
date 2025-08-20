import React, { useState } from 'react';
import { ChevronRight, Zap, Brain, Code, Database, Globe, Smartphone, Cloud, Shield } from 'lucide-react';
import { useRouter } from 'next/navigation';

const LandingPage = () => {
    const router= useRouter()
    return(
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 flex items-center justify-center p-4 relative overflow-hidden">
        {/* Animated background elements */}
        <div className="absolute inset-0">
                {/* Gradient Orbs */}
                <div className="absolute top-1/4 -left-1/4 w-96 h-96 bg-blue-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse"></div>
                <div className="absolute top-1/3 -right-1/4 w-96 h-96 bg-purple-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse delay-1000"></div>
                <div className="absolute -bottom-1/4 left-1/3 w-96 h-96 bg-teal-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse delay-2000"></div>

                {/* Floating Particles */}
                {Array.from({ length: 50 }).map((_, i) => (
                    <div
                        key={i}
                        className="absolute w-1 h-1 bg-white rounded-full opacity-20"
                        style={{
                            left: `${Math.random() * 100}%`,
                            top: `${Math.random() * 100}%`,
                            animationDelay: `${Math.random() * 3}s`,
                            animationDuration: `${3 + Math.random() * 4}s`
                        }}
                    />
                ))}
            </div>
        
        <div className="absolute inset-0">
            <div className="absolute top-20 left-10 w-72 h-72 bg-blue-500/10 rounded-full blur-3xl animate-pulse"></div>
            <div className="absolute bottom-20 right-10 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl animate-pulse delay-1000"></div>
            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-cyan-500/5 rounded-full blur-3xl animate-pulse delay-2000"></div>
        </div>

        <div className="text-center z-10 max-w-4xl mx-auto">
            <div className="mb-8 flex justify-center">
                <div className="relative">
                    <Brain className="w-24 h-24 text-cyan-400 animate-pulse" />
                    <div className="absolute -inset-4 bg-cyan-400/20 rounded-full blur-xl animate-ping"></div>
                </div>
            </div>

            <h1 className="text-6xl md:text-8xl font-bold bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-400 bg-clip-text text-transparent mb-6 animate-fade-in">
                AI Interview Pro
            </h1>

            <p className="text-xl md:text-2xl text-slate-300 mb-4 max-w-2xl mx-auto leading-relaxed">
                Unleash the power of artificial intelligence
            </p>

            <p className="text-lg text-slate-400 mb-12 max-w-xl mx-auto">
                Join thousands of developers building the future with cutting-edge AI technology
            </p>

            <button
                onClick={() => router.push('/SignUpPage')}
                className="group relative inline-flex items-center px-12 py-4 text-lg font-semibold text-white bg-gradient-to-r from-cyan-500 to-blue-600 rounded-full hover:from-cyan-400 hover:to-blue-500 transition-all duration-300 transform hover:scale-105 hover:shadow-2xl hover:shadow-cyan-500/25"
            >
                <span className="absolute -inset-0.5 bg-gradient-to-r from-cyan-400 to-blue-500 rounded-full blur opacity-60 group-hover:opacity-100 transition duration-300"></span>
                <span className="relative flex items-center">
                    Get Started
                    <ChevronRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
                    <Zap className="ml-1 w-4 h-4 group-hover:rotate-12 transition-transform duration-300" />
                </span>
            </button>
        </div>
    </div>
    )
};

export default LandingPage