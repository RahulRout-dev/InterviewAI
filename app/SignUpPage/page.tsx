"use client";

import { useCallback, useContext, useEffect, useMemo, useReducer, useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Checkbox } from '@/components/ui/checkbox';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Sparkles, Bot, Zap, Code, Database, Palette, Brain, Globe, Shield, Cpu } from 'lucide-react';
import { useMyContext } from '../myContext'
import { useRouter } from 'next/navigation';

const skillsOptions = [
    { id: 'javascript', label: 'JavaScript', icon: Code },
    { id: 'python', label: 'Python', icon: Code },
    { id: 'react', label: 'React', icon: Code },
    { id: 'nodejs', label: 'Node.js', icon: Database },
    { id: 'machine-learning', label: 'Machine Learning', icon: Brain },
    { id: 'ui-design', label: 'UI/UX Design', icon: Palette },
    { id: 'web-development', label: 'Web Development', icon: Globe },
    { id: 'cybersecurity', label: 'Cybersecurity', icon: Shield },
    { id: 'ai-development', label: 'AI Development', icon: Cpu },
    { id: 'data-science', label: 'Data Science', icon: Database }
];

const yearsOptions = [
    { value: '0-1', label: '0-1 years' },
    { value: '2-3', label: '2-3 years' },
    { value: '4-5', label: '4-5 years' },
    { value: '6-10', label: '6-10 years' },
    { value: '10+', label: '10+ years' }
];

export default function SignUp() {
    const [formData, setFormData] = useState({
        firstName: '',
        lastName: '',
        experience: '',
        skills:''
    });

    const [isSubmitting, setIsSubmitting] = useState(false);
    const [errors, setErrors] = useState<{ [key: string]: string }>({});
    const data: any = useMyContext()
    const router= useRouter();

    useEffect(() => {
        const controller = new AbortController();
        const timeout = setTimeout(() => {
            controller.abort()
        }, 1000)

        fetch('https://fake-json-api.mock.beeceptor.com/users', {
            signal: controller.signal
        }).then((response) => response.json()).then((res) => {
            console.log(res)
        }).catch(() => {
            clearTimeout(timeout)
        })
    }, [])

    const validateForm = () => {
        const newErrors: { [key: string]: string } = {};

        if (!formData.firstName.trim()) newErrors.firstName = 'First name is required';
        if (!formData.lastName.trim()) newErrors.lastName = 'Last name is required';
        if (!formData.experience) newErrors.experience = 'Experience level is required';

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        if (!validateForm()) return;

        setIsSubmitting(true);

        // Simulate API call
        await new Promise(resolve => setTimeout(resolve, 2000));

        console.log('Form submitted:', formData);
        setIsSubmitting(false);

        const userData = formData
        data.updateData(userData)
        console.log(data)
        router.push('/SkillSelector')

        // Reset form
        setFormData({
            firstName: '',
            lastName: '',
            experience: '',
            skills:''
        });
    };

    return (
        <div className="min-h-screen relative overflow-hidden bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
            {/* Animated Background */}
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

            {/* Grid Pattern Overlay */}
            <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAiIGhlaWdodD0iNDAiIHZpZXdCb3g9IjAgMCA0MCA0MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZGVmcz48cGF0dGVybiBpZD0iZ3JpZCIgd2lkdGg9IjQwIiBoZWlnaHQ9IjQwIiBwYXR0ZXJuVW5pdHM9InVzZXJTcGFjZU9uVXNlIj48cGF0aCBkPSJNIDQwIDAgTCAwIDAgMCA0MCIgZmlsbD0ibm9uZSIgc3Ryb2tlPSJyZ2JhKDI1NSwgMjU1LCAyNTUsIDAuMDUpIiBzdHJva2Utd2lkdGg9IjEiLz48L3BhdHRlcm4+PC9kZWZzPjxyZWN0IHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiIGZpbGw9InVybCgjZ3JpZCkiLz48L3N2Zz4=')] opacity-30"></div>

            {/* Content */}
            <div className="relative z-10 container mx-auto px-4 py-8 min-h-screen flex items-center justify-center">
                <div className="w-full max-w-2xl">
                    {/* Header */}
                    <div className="text-center mb-8">
                        <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full mb-4 shadow-lg animate-pulse">
                            <Bot className="w-8 h-8 text-white" />
                        </div>
                        <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-400 bg-clip-text text-transparent mb-6 animate-fade-in">
                            Interview AI
                        </h1>
                        <p className="text-gray-300 text-lg">
                            Enter your details to access the next generation AI platform
                        </p>
                    </div>

                    {/* Form Card */}
                    <Card className="backdrop-blur-xl bg-white/10 border-white/20 shadow-2xl">
                        <CardHeader className="text-center">
                            <CardTitle className="text-2xl text-white flex items-center justify-center gap-2">
                                <Sparkles className="w-5 h-5 text-yellow-400" />
                                Personal Information
                            </CardTitle>
                            <CardDescription className="text-gray-300">
                                Help us customize your AI experience
                            </CardDescription>
                        </CardHeader>

                        <CardContent className="space-y-6">
                            <form onSubmit={handleSubmit} className="space-y-6">
                                {/* Name Fields */}
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <div className="space-y-2">
                                        <Label htmlFor="firstName" className="text-white font-medium">
                                            First Name
                                        </Label>
                                        <Input
                                            id="firstName"
                                            placeholder="Enter your first name"
                                            value={formData.firstName}
                                            onChange={(e) => setFormData(prev => ({ ...prev, firstName: e.target.value }))}
                                            className="bg-white/5 border-white/20 text-white placeholder:text-gray-400 focus:border-blue-400 focus:ring-blue-400/20 transition-all duration-200"
                                        />
                                        {errors.firstName && (
                                            <p className="text-red-400 text-sm">{errors.firstName}</p>
                                        )}
                                    </div>

                                    <div className="space-y-2">
                                        <Label htmlFor="lastName" className="text-white font-medium">
                                            Last Name
                                        </Label>
                                        <Input
                                            id="lastName"
                                            placeholder="Enter your last name"
                                            value={formData.lastName}
                                            onChange={(e) => setFormData(prev => ({ ...prev, lastName: e.target.value }))}
                                            className="bg-white/5 border-white/20 text-white placeholder:text-gray-400 focus:border-blue-400 focus:ring-blue-400/20 transition-all duration-200"
                                        />
                                        {errors.lastName && (
                                            <p className="text-red-400 text-sm">{errors.lastName}</p>
                                        )}
                                    </div>
                                </div>

                                {/* Experience Dropdown */}
                                <div className="space-y-2">
                                    <Label className="text-white font-medium">Years of Experience</Label>
                                    <Select value={formData.experience} onValueChange={(value) => setFormData(prev => ({ ...prev, experience: value }))}>
                                        <SelectTrigger className="bg-white/5 border-white/20 text-white focus:border-blue-400 focus:ring-blue-400/20">
                                            <SelectValue placeholder="Select your experience level" />
                                        </SelectTrigger>
                                        <SelectContent className="bg-slate-800 border-white/20">
                                            {yearsOptions.map((option) => (
                                                <SelectItem key={option.value} value={option.value} className="text-white hover:bg-white/10">
                                                    {option.label}
                                                </SelectItem>
                                            ))}
                                        </SelectContent>
                                    </Select>
                                    {errors.experience && (
                                        <p className="text-red-400 text-sm">{errors.experience}</p>
                                    )}
                                </div>

                                {/* Submit Button */}
                                <Button
                                    type="submit"
                                    disabled={isSubmitting}
                                    //onClick={() => handleClick()}
                                    className="w-full bg-gradient-to-r from-cyan-500 to-blue-600 rounded-full hover:from-cyan-400 hover:to-blue-500 text-white font-semibold py-3 px-6 rounded-lg shadow-lg transform transition-all duration-200 hover:scale-105 hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed"
                                >
                                    {isSubmitting ? (
                                        <div className="flex items-center justify-center">
                                            <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
                                            
                                            Access AI Portal
                                        </div>
                                    ) : (
                                        <div className="flex items-center justify-center">
                                            <Zap className="w-5 h-5 mr-2" />
                                            Access AI Portal
                                        </div>
                                    )}
                                </Button>
                            </form>
                        </CardContent>
                    </Card>
                </div>
            </div>

            {/* Custom Styles */}
            <style jsx>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          33% { transform: translateY(-10px) rotate(1deg); }
          66% { transform: translateY(5px) rotate(-1deg); }
        }
        
        .absolute:nth-child(odd) {
          animation: float 6s ease-in-out infinite;
        }
        
        .absolute:nth-child(even) {
          animation: float 8s ease-in-out infinite reverse;
        }
      `}</style>
        </div>
    );
}