"use client";

import { useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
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

export default function SkillSelector() {
    const [formData, setFormData] = useState({
        skills: [] as string[]
    });

    const [isSubmitting, setIsSubmitting] = useState(false);
    const [errors, setErrors] = useState<{ [key: string]: string }>({});
    const data: any = useMyContext();
    const router= useRouter()

    const handleSkillToggle = (skillId: string) => {
        setFormData(prev => ({
            ...prev,
            skills: formData.skills.includes(skillId) ? formData.skills.filter(id => id !== skillId) : [...formData.skills, skillId]
        }));
    };

    const handleClick = () => {
        const userData = {
            firstname: data.data.firstName,
            lastname:data.data.lastName,
            experience:data.data.experience,
            skills:formData.skills
        }
        data.updateData(userData)
        console.log(data)
        router.push('/InterviewScreen')
    }

    const validateForm = () => {
        const newErrors: { [key: string]: string } = {};
        if (formData.skills.length === 0) newErrors.skills = 'Please select at least one skill';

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

        // Reset form
        setFormData({
            skills: []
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

                                {/* Skills Multiselect */}
                                <div className="space-y-3">
                                    <Label className="text-white font-medium">Skills & Expertise</Label>
                                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                        {skillsOptions.map((skill) => {
                                            const Icon = skill.icon;
                                            const isSelected = formData.skills.includes(skill.id);

                                            return (
                                                <div
                                                    key={skill.id}
                                                    className={`flex items-center space-x-3 p-3 rounded-lg border transition-all duration-200 cursor-pointer hover:scale-105 ${isSelected
                                                        ? 'bg-blue-500/20 border-blue-400 shadow-lg shadow-blue-500/20'
                                                        : 'bg-white/5 border-white/20 hover:bg-white/10'
                                                        }`}
                                                >
                                                    <Checkbox
                                                        id={skill.id}
                                                        checked={isSelected}
                                                        onCheckedChange={() => handleSkillToggle(skill.id)}
                                                        className="border-white/40 data-[state=checked]:bg-blue-500 data-[state=checked]:border-blue-500"
                                                    />
                                                    <Icon className={`w-4 h-4 ${isSelected ? 'text-blue-400' : 'text-gray-400'}`} />
                                                    <label htmlFor={skill.id} className={`text-sm font-medium cursor-pointer ${isSelected ? 'text-blue-400' : 'text-white'}`}>
                                                        {skill.label}
                                                    </label>
                                                </div>
                                            );
                                        })}
                                    </div>
                                    {errors.skills && (
                                        <p className="text-red-400 text-sm">{errors.skills}</p>
                                    )}
                                </div>

                                {/* Selected Skills Display */}
                                {formData.skills.length > 0 && (
                                    <div className="space-y-2">
                                        <Label className="text-white font-medium">Selected Skills:</Label>
                                        <div className="flex flex-wrap gap-2">
                                            {formData.skills.map((skillId) => {
                                                const skill = skillsOptions.find(s => s.id === skillId);
                                                return skill ? (
                                                    <Badge
                                                        key={skillId}
                                                        variant="secondary"
                                                        className="bg-blue-500/20 text-blue-400 border-blue-400/20 hover:bg-blue-500/30 transition-colors"
                                                    >
                                                        {skill.label}
                                                    </Badge>
                                                ) : null;
                                            })}
                                        </div>
                                    </div>
                                )}

                                {/* Submit Button */}
                                <Button
                                    type="submit"
                                    //disabled={isSubmitting}
                                    onClick={() => handleClick()}
                                    className="w-full bg-gradient-to-r from-cyan-500 to-blue-600 rounded-full hover:from-cyan-400 hover:to-blue-500 text-white font-semibold py-3 px-6 rounded-lg shadow-lg transform transition-all duration-200 hover:scale-105 hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed"
                                >
                                    {isSubmitting ? (
                                        <div className="flex items-center justify-center">
                                            <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
                                            Accessing Portal...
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