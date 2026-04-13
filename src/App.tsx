/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { 
  ArrowLeft, 
  Home, 
  MinusCircle, 
  RotateCw, 
  MoreHorizontal, 
  Menu,
  ChevronLeft,
  CircleDollarSign,
  Edit2,
  Check
} from 'lucide-react';
import { motion } from 'motion/react';

export default function App() {
  const [isEditing, setIsEditing] = useState(false);
  
  // State for all editable fields
  const [data, setData] = useState({
    headerTitle: "Detalhes do boleto",
    sectionTitle: "Mais informações",
    refLabel: "Boleto referente a",
    refValue: "Março/2026",
    status: "Atrasado",
    paymentInfoTitle: "Informações de pagamento",
    contractLabel: "Número do contrato",
    contractValue: "30100244361",
    beneficiariesLabel: "Beneficiários",
    beneficiariesValue: "1",
    competenceLabel: "Competência desta mensalidade",
    competenceValue: "20/03/2026 à 20/04/2026",
    dueLabel: "Vencimento",
    dueValue: "20/03/2026",
    amountLabel: "Valor do boleto",
    amountValue: "R$ 234,35"
  });

  const handleUpdate = (key: keyof typeof data, value: string) => {
    setData(prev => ({ ...prev, [key]: value }));
  };

  const getStatusStyles = (status: string) => {
    const isLate = status.toLowerCase().includes('atrasado');
    if (isLate) return "bg-red-100 text-red-700";
    return "bg-red-100 text-red-700";
  };

  const EditableText = ({ 
    value, 
    onUpdate, 
    className = "", 
    multiline = false 
  }: { 
    value: string, 
    onUpdate: (val: string) => void, 
    className?: string,
    multiline?: boolean
  }) => {
    if (!isEditing) return <span className={className}>{value}</span>;
    
    return (
      <span
        contentEditable
        suppressContentEditableWarning
        onBlur={(e) => onUpdate(e.currentTarget.textContent || "")}
        className={`${className} outline-dashed outline-1 outline-blue-400 bg-blue-50/30 px-1 rounded transition-all focus:outline-blue-600 focus:bg-blue-50`}
        onKeyDown={(e) => {
          if (!multiline && e.key === 'Enter') {
            e.preventDefault();
            e.currentTarget.blur();
          }
        }}
      >
        {value}
      </span>
    );
  };

  return (
    <div className="bg-[#F2F2F2] min-h-screen flex flex-col font-sans text-gray-900">
      {/* Top App Bar */}
      <header className="bg-[#003B95] text-white h-14 flex items-center px-4 sticky top-0 z-50 shadow-md">
        <button aria-label="Voltar" className="mr-4 hover:bg-white/10 p-1 rounded-full transition-colors">
          <ArrowLeft className="h-6 w-6" />
        </button>
        <h1 className="text-xl font-medium flex-grow">
          <EditableText value={data.headerTitle} onUpdate={(v) => handleUpdate('headerTitle', v)} />
        </h1>
        <button 
          onClick={() => setIsEditing(!isEditing)}
          className={`ml-2 p-2 rounded-full transition-all ${isEditing ? 'bg-green-500 text-white' : 'hover:bg-white/10 text-white/80'}`}
          title={isEditing ? "Salvar" : "Editar campos"}
        >
          {isEditing ? <Check className="h-5 w-5" /> : <Edit2 className="h-5 w-5" />}
        </button>
      </header>

      {/* Main Content */}
      <main className="flex-grow p-4 space-y-6 w-full">
        <motion.h2 
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          className="text-gray-600 font-medium text-base ml-1"
        >
          <EditableText value={data.sectionTitle} onUpdate={(v) => handleUpdate('sectionTitle', v)} />
        </motion.h2>

        {/* Reference Card */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className={`bg-white rounded-lg shadow-sm border-t-4 ${data.status.toLowerCase().includes('atrasado') ? 'border-red-700' : 'border-red-700'} p-5 relative`}
        >
          <p className="text-gray-600 text-sm mb-2">
            <EditableText value={data.refLabel} onUpdate={(v) => handleUpdate('refLabel', v)} />
          </p>
          <div className="flex justify-between items-center">
            <span className="text-2xl text-gray-900">
              <EditableText value={data.refValue} onUpdate={(v) => handleUpdate('refValue', v)} />
            </span>
            <span className={`${getStatusStyles(data.status)} text-sm px-3 py-1 rounded-full font-medium`}>
              <EditableText value={data.status} onUpdate={(v) => handleUpdate('status', v)} />
            </span>
          </div>
        </motion.div>

        {/* Payment Details Card */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-white rounded-lg shadow-sm p-5 space-y-5"
        >
          <h3 className="text-gray-600 font-medium text-base">
            <EditableText value={data.paymentInfoTitle} onUpdate={(v) => handleUpdate('paymentInfoTitle', v)} />
          </h3>
          
          {/* Contract Info */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <p className="text-gray-600 text-sm mb-1">
                <EditableText value={data.contractLabel} onUpdate={(v) => handleUpdate('contractLabel', v)} />
              </p>
              <p className="text-gray-900 text-base">
                <EditableText value={data.contractValue} onUpdate={(v) => handleUpdate('contractValue', v)} />
              </p>
            </div>
            <div>
              <p className="text-gray-600 text-sm mb-1">
                <EditableText value={data.beneficiariesLabel} onUpdate={(v) => handleUpdate('beneficiariesLabel', v)} />
              </p>
              <p className="text-gray-900 text-base">
                <EditableText value={data.beneficiariesValue} onUpdate={(v) => handleUpdate('beneficiariesValue', v)} />
              </p>
            </div>
          </div>
          
          <hr className="border-gray-200" />

          {/* Competence Info */}
          <div>
            <p className="text-gray-600 text-sm mb-1">
              <EditableText value={data.competenceLabel} onUpdate={(v) => handleUpdate('competenceLabel', v)} />
            </p>
            <p className="text-gray-900 text-base">
              <EditableText value={data.competenceValue} onUpdate={(v) => handleUpdate('competenceValue', v)} />
            </p>
          </div>
          
          <hr className="border-gray-200" />

          {/* Due Date and Value */}
          <div className="grid grid-cols-2 gap-4 gap-y-5">
            <div>
              <p className="text-gray-600 text-sm mb-1">
                <EditableText value={data.dueLabel} onUpdate={(v) => handleUpdate('dueLabel', v)} />
              </p>
              <p className="text-gray-900 font-bold text-lg">
                <EditableText value={data.dueValue} onUpdate={(v) => handleUpdate('dueValue', v)} />
              </p>
            </div>
            <div>
              <p className="text-gray-600 text-sm mb-1">
                <EditableText value={data.amountLabel} onUpdate={(v) => handleUpdate('amountLabel', v)} />
              </p>
              <p className="text-gray-900 font-bold text-lg">
                <EditableText value={data.amountValue} onUpdate={(v) => handleUpdate('amountValue', v)} />
              </p>
            </div>
          </div>
        </motion.div>

        {/* Footer Section */}
        <div className="mt-8 flex justify-between items-end pt-4 pb-12">
          <div className="space-y-3">
            <div className="bg-black text-white text-[10px] font-bold px-1.5 py-0.5 inline-block border-2 border-white ring-1 ring-black">
              ANS nº 36.825-3
            </div>
            <p className="text-gray-600 text-sm">Hapvida - Todos os direitos reservados</p>
            <a className="text-[#003B95] font-bold text-sm underline block hover:text-[#002a6b] transition-colors" href="#">
              Política de privacidade
            </a>
          </div>
          <div className="ml-4">
            <img 
              alt="ANS Logo" 
              className="w-[120px] rounded shadow-sm" 
              src="/logoans.png"
              referrerPolicy="no-referrer"
            />
          </div>
        </div>
      </main>

      {/* Accessibility Overlay Icons (Right side) */}
      <div className="fixed right-0 bottom-48 flex flex-col space-y-[1px] z-40">
        <button className="bg-[#003B95] w-10 h-10 flex items-center justify-center rounded-tl-xl hover:bg-[#002a6b] transition-colors p-0 overflow-hidden">
          <img src="/icon3.png" alt="Acessibilidade" className="w-full h-full object-cover" />
        </button>
        <button className="bg-[#003B95] w-10 h-10 flex items-center justify-center rounded-bl-xl hover:bg-[#002a6b] transition-colors p-0 overflow-hidden">
          <img src="/icon2.png" alt="Libras" className="w-full h-full object-cover" />
        </button>
      </div>

      {/* Floating Accessibility Button (Bottom left) */}
      <div className="fixed bottom-32 left-4 z-40">
        <motion.button 
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          className="rounded-full flex items-center justify-center shadow-lg"
        >
          <img src="/icon1.png" alt="Acessibilidade" className="w-12 h-12 rounded-full" />
        </motion.button>
      </div>

      {/* Bottom Nav */}
      <nav className="bg-white border-t border-gray-200 py-2 flex flex-col items-center sticky bottom-[56px] z-50">
        <Home className="h-6 w-6 text-gray-600" />
        <span className="text-xs text-gray-600 mt-1">Início</span>
      </nav>

      {/* Browser UI Simulation */}
      <div className="bg-[#F9F9F9] border-t border-gray-300 p-3 flex items-center justify-between sticky bottom-0 z-50">
        <div className="flex items-center space-x-6 px-2">
          <ChevronLeft className="h-6 w-6 text-gray-800 cursor-pointer" />
        </div>
        <div className="flex-grow mx-4 bg-white border border-gray-300 rounded-lg py-2 px-3 flex items-center justify-between">
          <div className="flex items-center overflow-hidden">
            <Menu className="h-4 w-4 text-gray-800 mr-2 flex-shrink-0" />
            <span className="text-sm font-medium text-gray-900 truncate">beneficiario.hapvida.com.br</span>
          </div>
          <RotateCw className="h-4 w-4 text-gray-800 cursor-pointer" />
        </div>
        <div className="flex items-center space-x-6 px-2">
          <MoreHorizontal className="h-6 w-6 text-gray-800 cursor-pointer" />
        </div>
      </div>
    </div>
  );
}
