"use client"

import React from "react";
import { User, ShoppingCart } from "lucide-react";

export default function SignInComponent({ show, credits, fetchUserInfo }: any) {
    return (
        <div className="flex items-center space-x-2 md:space-x-4">
            <button className="hidden md:block px-6 py-2 bg-gradient-to-r from-squido-prime to-squido-pink rounded-full text-sm font-semibold text-white shadow-lg shadow-squido-prime/20 hover:shadow-squido-prime/40 hover:scale-105 transition-all duration-300">
                Start for Free
            </button>
            <button className="px-6 py-2 bg-black/40 hover:bg-black/60 backdrop-blur-md text-gray-300 hover:text-white rounded-full text-sm font-medium border border-white/5 hover:border-white/20 transition-all duration-300">
                <span className="hidden sm:inline">Sign In</span>
                <span className="sm:hidden">Login</span>
            </button>
        </div>
    );
}