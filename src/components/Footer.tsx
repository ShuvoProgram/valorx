import React from 'react';
import Link from 'next/link';
import { Target } from 'lucide-react';

const Footer: React.FC = () => {
    return (
        <footer className="bg-[#111] py-12 border-t border-white/10 text-center text-gray-500 text-xs font-bold tracking-widest">
            <div className="flex justify-center gap-8 mb-8">
                <Target size={24} className="text-[#ff4655]" />
            </div>
            <div className="flex flex-col md:flex-row items-center justify-center gap-4 md:gap-6 mb-6">
                <Link href="/privacy-policy" className="hover:text-white cursor-pointer transition-colors">
                    PRIVACY POLICY
                </Link>
                <Link href="/terms-of-service" className="hover:text-white cursor-pointer transition-colors">
                    TERMS OF SERVICE
                </Link>
                <Link href="/cookie-preferences" className="hover:text-white cursor-pointer transition-colors">
                    COOKIE PREFERENCES
                </Link>
            </div>
            <p>© {new Date().getFullYear()} VALORX STUDIOS. ALL RIGHTS RESERVED.</p>
        </footer>
    );
};

export default Footer;
