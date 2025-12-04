
"use client";

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { clsx } from 'clsx';
import { Search, LayoutDashboard, Wallet, Shield } from 'lucide-react';
import { ThemeToggle } from './ThemeToggle';

import Image from 'next/image';

export default function Navbar() {
    const pathname = usePathname();

    const navItems = [
        { name: 'Network Overview', href: '/', icon: LayoutDashboard },
        { name: 'Address Inspector', href: '/address', icon: Wallet },
        { name: 'Shielded Viewer', href: '/shielded', icon: Shield },
    ];

    return (
        <nav className="bg-white/80 dark:bg-gray-900/80 backdrop-blur-md border-b border-gray-200 dark:border-gray-800 sticky top-0 z-50 transition-colors duration-200">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between h-16">
                    <div className="flex">
                        <div className="flex-shrink-0 flex items-center gap-2">
                            <Image
                                src="/images/zcash_logo.png"
                                alt="Zcash Logo"
                                width={32}
                                height={32}
                                className="w-8 h-8"
                            />
                            <span className="text-xl font-bold text-zcash-600 dark:text-zcash-400">Zcash Explorer</span>
                        </div>
                        <div className="hidden sm:ml-6 sm:flex sm:space-x-4 sm:items-center">
                            {navItems.map((item) => {
                                const Icon = item.icon;
                                const isActive = pathname === item.href || (item.href !== '/' && pathname.startsWith(item.href));
                                return (
                                    <Link
                                        key={item.name}
                                        href={item.href}
                                        className={clsx(
                                            isActive
                                                ? 'bg-zcash-400 text-gray-900 shadow-md transform scale-105'
                                                : 'text-gray-600 dark:text-gray-300 hover:bg-zcash-50 dark:hover:bg-zcash-900/20 hover:text-zcash-700 dark:hover:text-zcash-300',
                                            'group inline-flex items-center px-3 py-1.5 rounded-lg text-sm font-medium transition-all duration-200 ease-in-out'
                                        )}
                                    >
                                        <Icon className={clsx("w-4 h-4 mr-2 transition-colors", isActive ? "text-gray-900" : "text-gray-400 group-hover:text-zcash-600 dark:group-hover:text-zcash-400")} />
                                        {item.name}
                                    </Link>
                                );
                            })}
                        </div>
                    </div>
                    <div className="flex items-center space-x-4">
                        <ThemeToggle />
                    </div>
                </div>
            </div>
        </nav>
    );
}
