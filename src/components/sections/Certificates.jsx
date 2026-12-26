import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  FaAward,
  FaCalendarAlt,
  FaExternalLinkAlt,
  FaFilePdf,
  FaSearch,
  FaTimes,
  FaExpandAlt,
  FaCode,
  FaNetworkWired,
  FaGlobe,
  FaLaptopCode,
  FaShieldAlt,
  FaGraduationCap,
  FaTrophy,
  FaCertificate,
  FaZoomIn,
  FaZoomOut,
} from 'react-icons/fa';
import { certificates } from '../../data/certificates';
import SectionTitle from '../common/SectionTitle';

const iconForCategory = (category = '') => {
  const value = category.toLowerCase();
  if (value.includes('network')) return FaNetworkWired;
  if (value.includes('communication')) return FaGlobe;
  if (value.includes('achievement')) return FaTrophy;
  if (value.includes('internship') || value.includes('web development')) return FaLaptopCode;
  if (value.includes('cyber')) return FaShieldAlt;
  if (value.includes('information technology')) return FaCode;
  if (value.includes('training') || value.includes('diploma')) return FaGraduationCap;
  return FaCertificate;
};

const getYear = (date = '') => date.match(/20\\d{2}|19\\d{2}/g)?.at(-1) || 'Credential';

const categories = ['All', ...new Set(certificates.map((certificate) => certificate.category))];

const Certificates = () => {
  const [activeCertificate, setActiveCertificate] = useState(null);
  const [activeCategory, setActiveCategory] = useState('All');
  const [searchTerm, setSearchTerm] = useState('');
  const [isZoomed, setIsZoomed] = useState(false);

  const filteredCertificates = useMemo(() => {
    const query = searchTerm.trim().toLowerCase();
    return certificates.filter((certificate) => {
      const matchesCategory = activeCategory === 'All' || certificate.category === activeCategory;
      const matchesSearch = !query || [certificate.title, certificate.issuer, certificate.category]
        .some((value) => value.toLowerCase().includes(query));
      return matchesCategory && matchesSearch;
    });
  }, [activeCategory, searchTerm]);

  useEffect(() => {
    if (!activeCertificate) return undefined;
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setActiveCertificate(null);
        setIsZoomed(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeCertificate]);

  const openCertificate = (certificate) => {
    setActiveCertificate(certificate);
    setIsZoomed(false);
  };

  const closeCertificate = () => {
    setActiveCertificate(null);
    setIsZoomed(false);
  };

  return (
    <section id="certificates" className="section-padding relative">
      <div className="container mx-auto max-w-7xl">
        <SectionTitle
          badge="Credentials & Achievements"
          title="Certifications & Achievements"
          subtitle="Professional training, technical credentials, internships and achievements earned throughout my learning journey. Select any card to view the original certificate."
        />

        <div className="mb-8 flex flex-col gap-4">
          <label className="relative block w-full max-w-md">
            <FaSearch className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" />
            <input
              type="search"
              value={searchTerm}
              onChange={(event) => setSearchTerm(event.target.value)}
              placeholder="Search certificates or issuers..."
              className="w-full rounded-xl border border-slate-700 bg-slate-900/70 py-3 pl-11 pr-4 text-sm text-slate-200 outline-none transition focus:border-indigo-500"
              aria-label="Search certificates"
            />
          </label>
          <div className="flex flex-wrap gap-2" aria-label="Filter certificates by category">
            {categories.map((category) => (
              <button
                key={category}
                type="button"
                onClick={() => setActiveCategory(category)}
                className={`rounded-full border px-3.5 py-2 text-xs font-medium transition ${
                  activeCategory === category
                    ? 'border-indigo-500 bg-indigo-500/15 text-indigo-300'
                    : 'border-slate-700 bg-slate-900/50 text-slate-400 hover:border-slate-500 hover:text-white'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        <div className="mb-4 flex items-center justify-between text-xs text-slate-500">
          <span>{filteredCertificates.length} credentials</span>
          <span>Click “Inspect Details” to view the certificate</span>
        </div>

        {filteredCertificates.length ? (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filteredCertificates.map((certificate, index) => {
              const CategoryIcon = iconForCategory(certificate.category);
              return (
                <motion.article
                  key={certificate.id}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.12 }}
                  transition={{ duration: 0.4, delay: Math.min(index * 0.04, 0.2) }}
                  className="group min-h-[300px] overflow-hidden rounded-[22px] border border-slate-800 bg-[#0b111e]/90 p-6 shadow-lg shadow-black/10 transition duration-300 hover:-translate-y-1 hover:border-indigo-500/50 hover:shadow-indigo-950/30"
                >
                  <div className="mb-5 flex items-center justify-between gap-3">
                    <span className="max-w-[75%] truncate rounded-full border border-slate-700 bg-slate-800/80 px-3 py-1 font-mono text-xs text-indigo-200">
                      {certificate.category}
                    </span>
                    <span className="flex shrink-0 items-center gap-1.5 font-mono text-xs text-slate-400">
                      <FaCalendarAlt className="text-slate-500" /> {getYear(certificate.date)}
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={() => openCertificate(certificate)}
                    className="mb-4 flex w-full items-center gap-4 text-left"
                    aria-label={`Inspect ${certificate.title}`}
                  >
                    <span className="flex h-[60px] w-[60px] shrink-0 items-center justify-center rounded-2xl border border-indigo-500/20 bg-indigo-600/20 text-indigo-300 transition group-hover:bg-indigo-600/30">
                      <CategoryIcon size={25} />
                    </span>
                    <span className="min-w-0">
                      <span className="block text-lg font-bold leading-snug text-slate-100 transition group-hover:text-indigo-200">
                        {certificate.title}
                      </span>
                      <span className="mt-1 block text-sm text-slate-400">
                        {certificate.issuer}
                      </span>
                    </span>
                  </button>

                  <p className="mb-5 min-h-[64px] text-sm leading-relaxed text-slate-400">
                    {certificate.description}
                  </p>

                  <div className="flex items-center justify-between gap-3 border-t border-slate-800 pt-4 text-xs">
                    <span className="flex items-center gap-2 font-medium text-indigo-300">
                      <FaAward /> Credential
                    </span>
                    <button
                      type="button"
                      onClick={() => openCertificate(certificate)}
                      className="inline-flex items-center gap-2 font-medium text-slate-400 underline decoration-slate-600 underline-offset-4 transition hover:text-indigo-300"
                    >
                      Inspect Details <FaExpandAlt size={10} />
                    </button>
                  </div>
                </motion.article>
              );
            })}
          </div>
        ) : (
          <div className="rounded-2xl border border-dashed border-slate-700 p-10 text-center text-sm text-slate-400">
            No certificates match your search. Try another keyword or category.
          </div>
        )}

        <AnimatePresence>
          {activeCertificate && (
            <div className="fixed inset-0 z-[100] flex items-center justify-center p-3 sm:p-6">
              <motion.button
                type="button"
                aria-label="Close certificate preview"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={closeCertificate}
                className="absolute inset-0 cursor-default bg-black/85 backdrop-blur-sm"
              />
              <motion.div
                role="dialog"
                aria-modal="true"
                aria-labelledby="certificate-modal-title"
                initial={{ opacity: 0, y: 18, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 18, scale: 0.98 }}
                className="relative z-10 flex max-h-[94vh] w-full max-w-6xl flex-col overflow-hidden rounded-2xl border border-slate-700 bg-[#0a0f1e] shadow-2xl"
              >
                <div className="flex items-start justify-between gap-4 border-b border-slate-800 p-4 sm:p-5">
                  <div>
                    <p className="mb-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-indigo-400">Credential preview</p>
                    <h3 id="certificate-modal-title" className="text-lg font-bold text-white">{activeCertificate.title}</h3>
                    <p className="mt-1 text-xs text-slate-400">{activeCertificate.issuer} · {activeCertificate.date}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setIsZoomed((value) => !value)}
                      className="rounded-lg p-2 text-slate-400 transition hover:bg-slate-800 hover:text-white"
                      aria-label={isZoomed ? 'Fit certificate to screen' : 'Zoom certificate'}
                      title={isZoomed ? 'Fit to screen' : 'Zoom in'}
                    >
                      {isZoomed ? <FaZoomOut /> : <FaZoomIn />}
                    </button>
                    <button
                      type="button"
                      onClick={closeCertificate}
                      className="rounded-lg p-2 text-slate-400 transition hover:bg-slate-800 hover:text-white"
                      aria-label="Close"
                    >
                      <FaTimes />
                    </button>
                  </div>
                </div>
                <div className="min-h-0 flex-1 overflow-auto bg-slate-950 p-3 sm:p-5">
                  <img
                    src={activeCertificate.image}
                    alt={`${activeCertificate.title} certificate`}
                    onClick={() => setIsZoomed((value) => !value)}
                    className={`mx-auto h-auto cursor-zoom-in object-contain transition-all duration-200 ${
                      isZoomed ? 'max-h-none w-auto max-w-none' : 'max-h-[68vh] w-full'
                    }`}
                  />
                  <p className="mx-auto mt-4 max-w-3xl text-center text-sm leading-relaxed text-slate-300">
                    {activeCertificate.description}
                  </p>
                </div>
                <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-800 p-4">
                  <span className="text-xs text-slate-500">{activeCertificate.type} · {activeCertificate.date}</span>
                  <div className="flex flex-wrap items-center justify-end gap-3">
                    {activeCertificate.file && (
                      <a
                        href={activeCertificate.file}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-2 rounded-xl border border-slate-700 px-4 py-2.5 text-xs font-semibold text-slate-200 transition hover:border-indigo-500 hover:text-white"
                      >
                        <FaFilePdf /> Open Original PDF
                      </a>
                    )}
                    {activeCertificate.verifyUrl && (
                      <a
                        href={activeCertificate.verifyUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-indigo-500"
                      >
                        Verify Credential <FaExternalLinkAlt size={10} />
                      </a>
                    )}
                  </div>
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};

export default Certificates;
