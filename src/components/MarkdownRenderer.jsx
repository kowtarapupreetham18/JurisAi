import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import rehypeRaw from 'rehype-raw';
import { motion } from 'framer-motion';
import { ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';
import ContractCreation from '../pages/ContractCreation';
import RedactionModule from '../pages/RedactionModule';

const YouTube = ({ id }) => (
    <div className="aspect-video w-full rounded-2xl overflow-hidden shadow-lg my-8 border border-slate-200">
        <iframe
            className="w-full h-full"
            src={`https://www.youtube.com/embed/${id}`}
            title="YouTube video player"
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
        ></iframe>
    </div>
);

const components = {
    h1: ({ children }) => (
        <h1 className="text-3xl md:text-4xl font-bold text-slate-900 mb-6 mt-2">{children}</h1>
    ),
    h2: ({ children }) => (
        <h2 className="text-2xl md:text-3xl font-semibold text-primary-700 mb-4 mt-8 flex items-center gap-2">
            {children}
        </h2>
    ),
    h3: ({ children }) => (
        <h3 className="text-xl md:text-2xl font-medium text-slate-800 mb-3 mt-6">{children}</h3>
    ),
    p: ({ children }) => (
        <p className="text-slate-700 leading-relaxed text-lg mb-4 whitespace-pre-line">{children}</p>
    ),
    ul: ({ children }) => (
        <ul className="space-y-2 mb-6 list-disc pl-5 text-slate-700 text-lg">{children}</ul>
    ),
    ol: ({ children }) => (
        <ol className="space-y-2 mb-6 list-decimal pl-5 text-slate-700 text-lg">{children}</ol>
    ),
    li: ({ children }) => <li className="pl-1">{children}</li>,
    img: ({ src, alt, width, height }) => {
        const hasSize = width || height;

        return (
            <motion.span
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4 }}
                className="my-8 overflow-hidden rounded-2xl shadow-md border border-slate-100 block mx-auto"
                style={{
                    width: width ? (isNaN(width) ? width : `${width}px`) : (hasSize ? "auto" : "fit-content"),
                    height: height ? (isNaN(height) ? height : `${height}px`) : "auto",
                    maxWidth: "100%",
                }}
            >
                <img
                    src={src}
                    alt={alt}
                    className="block w-full h-auto"
                />
                {alt && (
                    <span className="text-center text-sm text-slate-500 mt-2 py-2 bg-slate-50 border-t border-slate-100 block">
                        {alt}
                    </span>
                )}
            </motion.span>
        );
    },
    blockquote: ({ children }) => (
        <blockquote className="border-l-4 border-primary-500 pl-4 py-2 my-6 bg-primary-50 rounded-r-xl italic text-slate-700">
            {children}
        </blockquote>
    ),
    table: ({ children }) => (
        <div className="overflow-x-auto my-8 rounded-2xl border border-slate-200 shadow-sm">
            <table className="w-full text-left border-collapse">{children}</table>
        </div>
    ),
    thead: ({ children }) => <thead className="bg-slate-50 border-b-2 border-primary-200">{children}</thead>,
    th: ({ children }) => <th className="py-4 px-6 font-bold text-slate-700">{children}</th>,
    td: ({ children }) => <td className="py-4 px-6 text-slate-600 border-b border-slate-100">{children}</td>,
    hr: () => <hr className="my-12 border-slate-200" />,
    // Custom components
    youtube: ({ id, children }) => (
        <>
            <YouTube id={id} />
            {children}
        </>
    ),
    a: ({ href, children }) => {
        const getYouTubeId = (url) => {
            if (!url) return null;
            const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|&v=)([^#&?]*).*/;
            const match = url.match(regExp);
            // Support shorts as well
            if (!match && url.includes('youtube.com/shorts/')) {
                const shortsMatch = url.match(/youtube\.com\/shorts\/([^#&?]*)/);
                return (shortsMatch && shortsMatch[1].length === 11) ? shortsMatch[1] : null;
            }
            return (match && match[2].length === 11) ? match[2] : null;
        };

        const videoId = getYouTubeId(href);

        if (videoId) {
            return <YouTube id={videoId} />;
        }

        return (
            <a
                href={href}
                className="text-primary-600 hover:text-primary-800 underline transition-colors"
                target="_blank"
                rel="noopener noreferrer"
            >
                {children}
            </a>
        );
    },
    u: ({ children }) => <u className="decoration-primary-400 underline-offset-4 decoration-2">{children}</u>,
    mark: ({ children }) => <mark className="bg-primary-100 text-primary-900 px-1 rounded">{children}</mark>,
    contractcreation: () => <ContractCreation />,
    redactionmodule: () => <RedactionModule />,
};

export default function MarkdownRenderer({ content, title }) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="max-w-3xl mx-auto px-4 py-8 pb-24"
        >
            <div className="mb-8">
                <Link to="/" className="inline-flex items-center gap-2 text-slate-500 hover:text-primary-600 transition-colors mb-6 font-medium group">
                    <ArrowLeft size={20} className="group-hover:-translate-x-1 transition-transform" />
                    Back to Home
                </Link>
                <h1 className="text-3xl md:text-5xl font-extrabold text-slate-900 mb-3 tracking-tight">{title}</h1>
                <div className="h-2 w-32 bg-gradient-to-r from-primary-500 to-primary-300 rounded-full"></div>
            </div>

            <div className="prose prose-slate prose-lg max-w-none">
                <ReactMarkdown
                    remarkPlugins={[remarkGfm]}
                    rehypePlugins={[rehypeRaw]}
                    components={components}
                >
                    {content}
                </ReactMarkdown>
            </div>
        </motion.div>
    );
}
