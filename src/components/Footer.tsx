
export default function Footer() {
    return (
        <footer className="bg-white/90 dark:bg-gray-900/90 backdrop-blur-md border-t border-gray-200 dark:border-gray-800 fixed bottom-0 w-full z-40">
            <div className="max-w-7xl mx-auto py-3 px-4 sm:px-6 lg:px-8">
                <p className="text-center text-sm text-gray-500 dark:text-gray-400">
                    Data provided by{" "}
                    <a
                        href="https://bitquery.io"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-medium text-zcash-600 hover:text-zcash-500 dark:text-zcash-400"
                    >
                        Bitquery.io
                    </a>
                </p>
            </div>
        </footer>
    );
}
