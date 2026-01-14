import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";

export default function ScreenRenderer({ data }) {
  if (!data) return null;

  const renderSection = (sec, i) => {
    if (sec.type === 'table') {
      return (
        <motion.div
          key={i}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ delay: i * 0.1 }}
          className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100"
        >
          <h2 className="text-xl md:text-2xl font-semibold text-primary-700 mb-2">
            {sec.heading}
          </h2>

          {sec.description && (
            <p className="text-slate-600 mb-4 text-sm leading-relaxed">{sec.description}</p>
          )}

          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b-2 border border-primary-200">
                  {sec.table.headers.map((header, idx) => (
                    <th
                      key={idx}
                      className={`py-3 px-4 text-left font-bold text-slate-700 ${idx === 0 ? 'text-left' : 'text-right'}`}
                    >
                      {header}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {sec.table.rows.map((row, rowIdx) => (
                  <tr
                    key={rowIdx}
                    className="border-b border-slate-200 hover:bg-slate-50 transition-colors"
                  >
                    {row.map((cell, cellIdx) => (
                      <td
                        key={cellIdx}
                        className={`py-3 px-4 ${cellIdx === 0 ? 'text-slate-800 font-medium' : 'text-slate-600 text-right font-mono'}`}
                      >
                        {cell}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </motion.div>
      );
    }

    // Default text/image section
    return (
      <motion.div
        key={i}
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-50px" }}
        transition={{ delay: i * 0.1 }}
        className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100"
      >
        <h2 className="text-xl md:text-2xl font-semibold text-primary-700 mb-4 flex items-center gap-2">
          {sec.heading}
        </h2>

        <div className="prose prose-slate max-w-none text-slate-700 leading-relaxed text-lg">
          <p>{sec.text}</p>
        </div>

        {sec.images?.length > 0 && (
          <div className="mt-6 grid gap-4">
            {sec.images.map((url, idx) => (
              <div key={idx} className="overflow-hidden rounded-xl shadow-md">
                <img
                  src={url}
                  alt={sec.heading || "Illustration"}
                  className="w-full h-auto object-cover hover:scale-105 transition-transform duration-500"
                  loading="lazy"
                />
              </div>
            ))}
          </div>
        )}
      </motion.div>
    );
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="max-w-3xl mx-auto px-4 py-8 pb-24"
    >
      <div className="mb-8">
        <Link to="/" className="inline-flex items-center gap-2 text-slate-500 hover:text-primary-600 transition-colors mb-4 font-medium">
          <ArrowLeft size={20} />
          Back to Home
        </Link>
        <h1 className="text-3xl md:text-4xl font-bold text-slate-900 mb-2">{data.title}</h1>
        <div className="h-1.5 w-24 bg-primary-500 rounded-full"></div>
      </div>

      <div className="space-y-8">
        {data.sections.map((sec, i) => renderSection(sec, i))}
      </div>
    </motion.div>
  );
}
