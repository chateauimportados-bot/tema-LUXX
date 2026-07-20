/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Download, Code2, AlertCircle } from 'lucide-react';

export default function App() {
  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-6 font-sans">
      <div className="max-w-2xl w-full bg-white rounded-2xl shadow-xl overflow-hidden border border-gray-100">
        <div className="bg-[#2271b1] p-8 text-center">
          <div className="mx-auto w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mb-4">
            <Code2 className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-3xl font-bold text-white mb-2">Tema WordPress Gerado</h1>
          <p className="text-blue-100">Seu tema compatível com WooCommerce e PHP 8.3 foi criado.</p>
        </div>
        
        <div className="p-8">
          <div className="flex items-start gap-4 mb-6 p-4 bg-amber-50 rounded-lg border border-amber-200">
            <AlertCircle className="w-6 h-6 text-amber-600 shrink-0 mt-0.5" />
            <div>
              <h3 className="font-semibold text-amber-900">Aviso sobre o ambiente de visualização</h3>
              <p className="text-amber-800 text-sm mt-1">
                Este ambiente de visualização (Google AI Studio) executa aplicações baseadas em <strong>Node.js</strong>. 
                Como o WordPress requer um servidor PHP e banco de dados MySQL, o tema estruturado em PHP não pode ser visualizado renderizado aqui.
              </p>
            </div>
          </div>
          
          <h3 className="font-semibold text-gray-900 mb-4">Como usar seu tema:</h3>
          <ul className="space-y-3 mb-8">
            <li className="flex items-center gap-3 text-gray-700">
              <div className="w-8 h-8 rounded-full bg-blue-100 text-blue-700 flex items-center justify-center font-bold text-sm">1</div>
              Abra o menu de configurações (<span className="font-semibold">Settings</span>) no canto superior direito.
            </li>
            <li className="flex items-center gap-3 text-gray-700">
              <div className="w-8 h-8 rounded-full bg-blue-100 text-blue-700 flex items-center justify-center font-bold text-sm">2</div>
              Selecione <strong>Export to ZIP</strong>.
            </li>
            <li className="flex items-center gap-3 text-gray-700">
              <div className="w-8 h-8 rounded-full bg-blue-100 text-blue-700 flex items-center justify-center font-bold text-sm">3</div>
              Extraia o arquivo no seu computador.
            </li>
            <li className="flex items-center gap-3 text-gray-700">
              <div className="w-8 h-8 rounded-full bg-blue-100 text-blue-700 flex items-center justify-center font-bold text-sm">4</div>
              Pegue a pasta <code>wp-theme</code> e coloque em <code>wp-content/themes/</code> do seu WordPress.
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}

