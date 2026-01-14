import { useParams } from "react-router-dom";
import { useState, useEffect } from "react";
import ScreenRenderer from "../components/ScreenRenderer";
import MarkdownRenderer from "../components/MarkdownRenderer";

const mdModules = import.meta.glob("../data/*.md", {
    query: "?raw",
    import: "default",
});

const parseFrontMatter = (text) => {
    const match = text.match(/^---[\r\n]+([\s\S]+?)[\r\n]+---[\r\n]+([\s\S]*)$/);
    if (!match) return { data: {}, content: text };
    const yaml = match[1];
    const content = match[2];
    const data = {};
    yaml.split("\n").forEach((line) => {
        const [key, ...val] = line.split(":");
        if (key && val.length) {
            data[key.trim()] = val
                .join(":")
                .trim()
                .replace(/^["']|["']$/g, "");
        }
    });
    return { data, content };
};

export default function Screen({ lang }) {
    const { id } = useParams();
    const [data, setData] = useState(null);

    useEffect(() => {
        const loadData = async () => {
            try {
                console.log("Loading data for ", id, lang);

                // Try Loading Markdown first
                const mdKey = `../data/${id}.${lang}.md`;
                const mdEnKey = `../data/${id}.en.md`;

                let rawContent = null;
                if (mdModules[mdKey]) {
                    rawContent = await mdModules[mdKey]();
                } else if (mdModules[mdEnKey]) {
                    rawContent = await mdModules[mdEnKey]();
                }

                if (rawContent) {
                    const { data: fmData, content } = parseFrontMatter(rawContent);
                    setData({ ...fmData, content, type: "markdown" });
                    return;
                }

                // Fallback to JSON
                try {
                    const module = await import(`../data/${id}.${lang}.json`);
                    setData({ ...module, type: "json" });
                } catch (err) {
                    console.log("Errored and coming back to en json", id);
                    const fallback = await import(`../data/${id}.en.json`);
                    setData({ ...fallback, type: "json" });
                }
            } catch (err) {
                console.error("Critical error loading screen data", err);
            }
        };
        loadData();
    }, [id, lang]);

    if (!data) {
        return (
            <div className="min-h-[60vh] flex items-center justify-center">
                <div className="w-12 h-12 border-4 border-primary-200 border-t-primary-600 rounded-full animate-spin"></div>
            </div>
        );
    }

    if (data.type === "markdown") {
        return <MarkdownRenderer content={data.content} title={data.title} />;
    }

    return <ScreenRenderer data={data} />;
}
