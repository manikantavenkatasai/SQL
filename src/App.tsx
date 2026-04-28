/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';
import { 
  Database, 
  Table, 
  ShieldCheck, 
  Users, 
  Zap, 
  ChevronRight, 
  Info, 
  Smartphone, 
  Utensils, 
  Cpu,
  Layers,
  Code2,
  Terminal,
  Activity,
  CheckCircle2,
  Lock,
  ArrowRightLeft,
  Server,
  Download,
  FileDown
} from 'lucide-react';

const COLORS = {
  primary: '#3b82f6',
  secondary: '#0ea5e9',
  accent: '#a855f7',
  dark: '#0f172a'
};

const Section = ({ children, title, subtitle, id }: { children: React.ReactNode, title: string, subtitle?: string, id?: string }) => (
  <section id={id} className="py-20 px-6 max-w-7xl mx-auto">
    <div className="mb-12">
      <motion.h2 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-4xl font-display font-bold text-slate-900 mb-4"
      >
        {title}
      </motion.h2>
      {subtitle && (
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="text-lg text-slate-600 max-w-2xl"
        >
          {subtitle}
        </motion.p>
      )}
    </div>
    {children}
  </section>
);

const CommandCategory = ({ name, icon: Icon, examples, color }: { name: string, icon: any, examples: string[], color: string }) => (
  <motion.div 
    whileHover={{ y: -5 }}
    className="p-6 rounded-2xl bg-white border border-slate-100 shadow-sm hover:shadow-md transition-all"
  >
    <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-4 text-white`} style={{ backgroundColor: color }}>
      <Icon size={24} />
    </div>
    <h3 className="text-xl font-display font-bold mb-3">{name}</h3>
    <ul className="space-y-2">
      {examples.map((ex, i) => (
        <li key={i} className="flex items-center text-slate-600 text-sm">
          <Terminal size={12} className="mr-2 text-slate-400" />
          {ex}
        </li>
      ))}
    </ul>
  </motion.div>
);

export default function App() {
  const [activeTab, setActiveTab] = useState('excel');
  const [isExporting, setIsExporting] = useState(false);
  const contentRef = useRef<HTMLDivElement>(null);

  const downloadPDF = async () => {
    if (!contentRef.current) return;
    
    setIsExporting(true);
    try {
      const canvas = await html2canvas(contentRef.current, {
        scale: 2, // Higher resolution
        useCORS: true,
        logging: false,
        backgroundColor: '#f8fafc' // slate-50
      });

      const imgData = canvas.toDataURL('image/png');
      const pdf = new jsPDF({
        orientation: 'p',
        unit: 'mm',
        format: 'a4',
      });

      const imgProps = pdf.getImageProperties(imgData);
      const pdfWidth = pdf.internal.pageSize.getWidth();
      const pdfHeight = (imgProps.height * pdfWidth) / imgProps.width;
      
      let heightLeft = pdfHeight;
      let position = 0;

      pdf.addImage(imgData, 'PNG', 0, position, pdfWidth, pdfHeight);
      heightLeft -= pdf.internal.pageSize.getHeight();

      while (heightLeft >= 0) {
        position = heightLeft - pdfHeight;
        pdf.addPage();
        pdf.addImage(imgData, 'PNG', 0, position, pdfWidth, pdfHeight);
        heightLeft -= pdf.internal.pageSize.getHeight();
      }

      pdf.save('SQL_Primer_Guide.pdf');
    } catch (error) {
      console.error('Error generating PDF:', error);
    } finally {
      setIsExporting(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 overflow-x-hidden relative">
      <div ref={contentRef}>
        {/* Hero Header */}
        <header className="relative pt-32 pb-40 px-6 overflow-hidden bg-slate-900 text-white">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,#1e293b_0%,#0f172a_100%)]" />
          <div className="absolute top-0 right-0 p-20 opacity-10 pointer-events-none">
            <Database size={400} />
          </div>
          
          <div className="relative max-w-7xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              className="inline-flex items-center px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-sm font-medium mb-6"
            >
              <Zap size={14} className="mr-2" /> Day 1: Introduction to SQL
            </motion.div>
            <motion.h1 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-6xl md:text-7xl font-display font-bold leading-tight mb-8 max-w-4xl tracking-tight"
            >
              Managing the World's <br />
              <span className="text-blue-500">Information Flow</span>
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-xl text-slate-400 max-w-2xl font-light leading-relaxed"
            >
              Everything around you is data. From your Swiggy orders to your WhatsApp chats. 
              Welcome to the architecture of modern databases.
            </motion.p>
          </div>
        </header>

        {/* Real World Hook */}
        <Section title="Data is Everywhere" subtitle="Every action we take in modern apps generates a stream of information that needs a home.">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { name: 'Swiggy', type: 'Food Delivery', icon: Utensils, info: 'Tracks your orders, track locations, and menus.' },
              { name: 'Instagram', type: 'Social Feed', icon: Smartphone, info: 'Manages posts, likes, and follower feeds.' },
              { name: 'WhatsApp', type: 'Messaging', icon: ArrowRightLeft, info: 'Syncs billions of messages across devices.' },
              { name: 'GPay', type: 'Banking', icon: Lock, info: 'Secures transaction logs and account balances.' }
            ].map((app, i) => (
              <motion.div 
                key={app.name}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="p-8 rounded-3xl bg-white border border-slate-200 shadow-sm hover:shadow-xl transition-shadow group"
              >
                <div className="w-12 h-12 rounded-2xl bg-slate-100 flex items-center justify-center mb-6 group-hover:bg-blue-500 transition-colors">
                  <app.icon className="text-slate-600 group-hover:text-white transition-colors" />
                </div>
                <h3 className="text-2xl font-display font-bold mb-1">{app.name}</h3>
                <p className="text-blue-500 text-sm font-medium mb-4">{app.type}</p>
                <p className="text-slate-500 text-sm leading-relaxed">{app.info}</p>
              </motion.div>
            ))}
          </div>
        </Section>

        {/* The "Why" - Excel vs Database */}
        <div className="bg-white py-24 transition-colors">
          <Section title="Database vs. Excel" subtitle="Why don't we just use spreadsheets for everything?">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div className="space-y-6">
                {[
                  { title: 'Unlimited Scale', desc: 'Excel handles ~1M rows; Databases are virtually unlimited.', icon: Layers },
                  { title: 'Strict Security', desc: 'Granular rules on who can see what type of data.', icon: ShieldCheck },
                  { title: 'Multi-User Access', desc: 'Hundreds of users can read/write at the exact same time.', icon: Users },
                  { title: 'Data Accuracy', desc: 'Built-in rules (Constraints) prevent errors like pending ids.', icon: CheckCircle2 }
                ].map((feature, i) => (
                  <motion.div 
                    key={feature.title} 
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                    className="flex gap-4 p-4 rounded-xl hover:bg-slate-50 transition-colors cursor-default"
                  >
                    <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-blue-50 flex items-center justify-center text-blue-600">
                      <feature.icon size={20} />
                    </div>
                    <div>
                      <h4 className="font-bold text-slate-800">{feature.title}</h4>
                      <p className="text-slate-500 text-sm">{feature.desc}</p>
                    </div>
                  </motion.div>
                ))}
              </div>

              <div className="relative p-8 rounded-3xl bg-slate-900 shadow-2xl overflow-hidden">
                 <div className="absolute top-0 right-0 p-4 opacity-10">
                   <Table className="text-white" size={120} />
                 </div>
                 <div className="relative z-10">
                    <div className="flex gap-2 mb-6">
                      <div className="w-3 h-3 rounded-full bg-red-400" />
                      <div className="w-3 h-3 rounded-full bg-yellow-400" />
                      <div className="w-3 h-3 rounded-full bg-green-400" />
                    </div>
                    <div className="space-y-4">
                      <div className="p-4 rounded-lg bg-slate-800 border border-slate-700">
                        <div className="text-white font-mono text-sm mb-2 opacity-50">Transaction Log Estimate</div>
                        <div className="text-3xl font-display font-bold text-white tracking-tight">21,000 Rows <span className="text-slate-500 font-normal">/ 720hrs</span></div>
                      </div>
                      <div className="p-4 rounded-lg bg-slate-800 border border-slate-700">
                        <div className="text-white font-mono text-sm mb-2 opacity-50">Large Scale Target</div>
                        <div className="text-3xl font-display font-bold text-white tracking-tight">63,000,000 Rows</div>
                      </div>
                    </div>
                 </div>
              </div>
            </div>
          </Section>
        </div>

        {/* Data Types Grid */}
        <Section title="Types of Data" subtitle="Data isn't just numbers in a table. It comes in three distinct forms.">
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { 
                name: 'Structured', 
                desc: 'Highly organized in tables, rows, and columns.', 
                eg: 'MySQL, PostgreSQL tables.',
                color: 'bg-green-500'
              },
              { 
                name: 'Semi-Structured', 
                desc: 'Partially organized, but doesn\'t follow a strict table format.', 
                eg: 'JSON, XML files {k: v}.',
                color: 'bg-yellow-500'
              },
              { 
                name: 'Unstructured', 
                desc: 'No predefined format. Raw information.', 
                eg: 'Images, Audio, Video, Emails.',
                color: 'bg-red-500'
              }
            ].map((type, i) => (
              <div key={type.name} className="relative p-8 rounded-3xl bg-white border border-slate-200 overflow-hidden group">
                <div className={`absolute top-0 left-0 w-1 h-full ${type.color}`} />
                <h3 className="text-2xl font-display font-bold mb-4">{type.name}</h3>
                <p className="text-slate-600 mb-6 leading-relaxed">{type.desc}</p>
                <div className="p-4 rounded-xl bg-slate-50 border border-slate-100 italic text-sm text-slate-500">
                  <span className="font-bold text-slate-700 block mb-1 not-italic">Examples:</span>
                  {type.eg}
                </div>
              </div>
            ))}
          </div>
        </Section>

        {/* Kitchen Analogy - Client Server Architecture */}
        <div className="bg-slate-900 py-32 text-white">
          <Section title="The Kitchen Analogy" subtitle="Understanding Client-Server Architecture through a restaurant flow.">
            <div className="grid lg:grid-cols-3 gap-8 items-stretch pt-12">
              {[
                { role: 'The Client', detail: 'The Customer', desc: 'Sends a request (Order) for something they need.', icon: Smartphone },
                { role: 'The SQL', detail: 'The Waiter', desc: 'The language that communicates between the client and database.', icon: ArrowRightLeft },
                { role: 'The Database', detail: 'The Kitchen', desc: 'Processes the request and prepares the result (Food).', icon: Utensils }
              ].map((step, i) => (
                <motion.div 
                  key={step.role}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.2 }}
                  className="flex flex-col items-center text-center p-10 rounded-3xl bg-white/5 border border-white/10 hover:bg-white/10 transition-colors"
                  id={`step-${i}`}
                >
                  <div className="w-16 h-16 rounded-2xl bg-blue-500 flex items-center justify-center mb-8 shadow-[0_0_30px_rgba(59,130,246,0.3)]">
                    <step.icon size={32} />
                  </div>
                  <h3 className="text-sm font-mono uppercase tracking-widest text-blue-400 mb-2">{step.role}</h3>
                  <div className="text-2xl font-display font-bold mb-4">{step.detail}</div>
                  <p className="text-slate-400 leading-relaxed">{step.desc}</p>
                </motion.div>
              ))}
            </div>
          </Section>
        </div>

        {/* SQL Command Categories */}
        <Section 
          title="Types of SQL Commands" 
          subtitle="SQL is grouped into categories based on what they do to the data."
        >
          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-6">
            <CommandCategory 
              name="DDL" 
              icon={Code2} 
              color="#ef4444"
              examples={['CREATE', 'ALTER', 'DROP', 'TRUNCATE']} 
            />
            <CommandCategory 
              name="DML" 
              icon={ArrowRightLeft} 
              color="#f59e0b"
              examples={['INSERT', 'UPDATE', 'DELETE', 'LOCK']} 
            />
            <CommandCategory 
              name="DQL" 
              icon={Database} 
              color="#3b82f6"
              examples={['SELECT']} 
            />
            <CommandCategory 
              name="DCL" 
              icon={Lock} 
              color="#10b981"
              examples={['GRANT', 'REVOKE']} 
            />
            <CommandCategory 
              name="TCL" 
              icon={Activity} 
              color="#ec4899"
              examples={['COMMIT', 'ROLLBACK', 'SAVEPOINT']} 
            />
          </div>
        </Section>

        {/* DBMS Overview Section */}
        <div className="bg-white border-y border-slate-200 py-24 mb-20">
          <div className="max-w-7xl mx-auto px-6">
            <div className="grid md:grid-cols-2 gap-20 items-center">
              <div>
                <h2 className="text-4xl font-display font-bold mb-6">DBMS: The Software Bridge</h2>
                <p className="text-slate-600 mb-8 leading-relaxed">
                  A Database Management System (DBMS) is the software used to communicate with the database, 
                  manage data, and handle <span className="font-bold text-slate-900 italic">CRUD Operations</span>.
                </p>
                <div className="grid grid-cols-2 gap-4">
                  {[
                    { t: 'Create', d: 'Add new data' },
                    { t: 'Read', d: 'Fetch data' },
                    { t: 'Update', d: 'Modify existing data' },
                    { t: 'Delete', d: 'Remove data' }
                  ].map(op => (
                    <div key={op.t} className="p-4 rounded-xl bg-slate-50 border border-slate-100">
                      <div className="font-bold text-lg text-blue-600 mb-1">{op.t}</div>
                      <div className="text-xs text-slate-500 uppercase tracking-tighter">{op.d}</div>
                    </div>
                  ))}
                </div>
              </div>
              <div className="grid grid-cols-2 gap-6">
                <div className="p-8 rounded-3xl bg-blue-600 text-white">
                  <h4 className="font-display font-bold text-xl mb-4">Relational (RDBMS)</h4>
                  <div className="space-y-2 opacity-90 text-sm">
                    <div>• MySQL</div>
                    <div>• Oracle</div>
                    <div>• MS SQL</div>
                    <div>• PostgreSQL</div>
                  </div>
                </div>
                <div className="p-8 rounded-3xl bg-slate-900 text-white">
                  <h4 className="font-display font-bold text-xl mb-4">Non-Relational</h4>
                  <div className="space-y-2 opacity-90 text-sm">
                    <div>• MongoDB</div>
                    <div>• Cassandra</div>
                    <div>• Redis</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <footer className="py-20 bg-slate-50 text-center border-t border-slate-200">
           <p className="text-slate-400 font-mono text-sm mb-4 tracking-widest uppercase">End of Course: Day 1</p>
           <h3 className="text-3xl font-display font-bold text-slate-900 mb-8">Ready to Write Your First Query?</h3>
           <motion.button 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-4 bg-blue-600 text-white rounded-full font-bold shadow-lg shadow-blue-500/20 hover:bg-blue-700 transition-colors"
           >
             Get Started with MySQL
           </motion.button>
        </footer>
      </div>

      {/* Floating Download Button */}
      <motion.button
        onClick={downloadPDF}
        disabled={isExporting}
        initial={{ opacity: 0, scale: 0.5, y: 50 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        className="fixed bottom-8 right-8 z-50 p-4 bg-slate-900 text-white rounded-full shadow-2xl hover:bg-slate-800 transition-colors disabled:opacity-50 disabled:cursor-wait flex items-center gap-2 group"
      >
        {isExporting ? (
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ repeat: Infinity, duration: 1, ease: 'linear' }}
          >
            <Download size={24} />
          </motion.div>
        ) : (
          <>
            <FileDown size={24} />
            <span className="max-w-0 overflow-hidden whitespace-nowrap group-hover:max-w-xs transition-all duration-300 ease-in-out font-medium">
              Export PDF
            </span>
          </>
        )}
      </motion.button>
    </div>
  );
}
