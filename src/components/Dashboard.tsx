/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { 
  TrendingUp, Users, Calendar, ShoppingBag, DollarSign, 
  FileText, ArrowUpRight, Award, Scissors, LogOut, Settings 
} from 'lucide-react';
import { 
  ResponsiveContainer, AreaChart, Area, XAxis, YAxis, 
  Tooltip, BarChart, Bar, Legend, CartesianGrid 
} from 'recharts';
import { jsPDF } from 'jspdf';
import { ReportData } from '../types';

interface DashboardProps {
  reportData: ReportData;
}

export default function Dashboard({ reportData }: DashboardProps) {
  const [reportPeriod, setReportPeriod] = useState<'daily' | 'weekly' | 'monthly'>('monthly');

  const exportPDF = () => {
    const doc = new jsPDF({
      orientation: 'portrait',
      unit: 'mm',
      format: 'a4'
    });

    // Dark luxury elegance theme colors
    const obsidianRGB = [10, 10, 10];
    const goldRGB = [212, 175, 55];
    const pinkRGB = [255, 46, 147];
    const greyTextRGB = [160, 160, 160];

    // Background Canvas
    doc.setFillColor(15, 15, 15);
    doc.rect(0, 0, 210, 297, 'F');

    // Golden frame border
    doc.setDrawColor(goldRGB[0], goldRGB[1], goldRGB[2]);
    doc.setLineWidth(1);
    doc.rect(5, 5, 200, 287, 'S');

    // Header Next Lady
    doc.setTextColor(pinkRGB[0], pinkRGB[1], pinkRGB[2]);
    doc.setFont('times', 'bold');
    doc.setFontSize(28);
    doc.text('NEXT LADY', 20, 30);

    // Subtitle
    doc.setTextColor(255, 255, 255);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(10);
    doc.text('REDE DE SALÕES DE BELEZA PREMIUM & ALTA COSTURA', 20, 36);

    // Report Title
    doc.setTextColor(goldRGB[0], goldRGB[1], goldRGB[2]);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(14);
    doc.text(`RELATÓRIO FINANCEIRO & OPERACIONAL — ${reportPeriod.toUpperCase()}`, 20, 50);

    // Decorative Line
    doc.setDrawColor(pinkRGB[0], pinkRGB[1], pinkRGB[2]);
    doc.setLineWidth(0.5);
    doc.line(20, 53, 190, 53);

    // Metadata
    doc.setTextColor(greyTextRGB[0], greyTextRGB[1], greyTextRGB[2]);
    doc.setFontSize(9);
    doc.text(`Emitido em: ${new Date().toLocaleDateString('pt-BR')} ${new Date().toLocaleTimeString('pt-BR')}`, 20, 60);
    doc.text('Status da Plataforma: Consolidado com Sucesso', 20, 65);

    // Key Stats Boxes (Table-like grid)
    doc.setFillColor(28, 28, 28);
    // Draw 4 boxes for metrics
    const stats = [
      { label: 'Clientes Atendidas', val: reportData.customerCount.toString(), x: 20 },
      { label: 'Servicos Agendados', val: reportData.bookingsCount.toString(), x: 62 },
      { label: 'Produtos Vendidos', val: reportData.productsSold.toString(), x: 104 },
      { label: 'Faturamento Total', val: `MT ${reportData.totalRevenue.toLocaleString('pt-MZ')} (R ${Math.round(reportData.totalRevenue / 3.5).toLocaleString('en-ZA')})`, x: 146 }
    ];

    stats.forEach(stat => {
      doc.rect(stat.x, 75, 38, 28, 'F');
      
      // label
      doc.setTextColor(greyTextRGB[0], greyTextRGB[1], greyTextRGB[2]);
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(8);
      doc.text(stat.label, stat.x + 3, 83);

      // number
      doc.setTextColor(255, 255, 255);
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(12);
      doc.text(stat.val, stat.x + 3, 94);
    });

    // Top services category
    doc.setTextColor(goldRGB[0], goldRGB[1], goldRGB[2]);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(12);
    doc.text('SERVIÇOS DE LUXO MAIS VENDIDOS', 20, 120);

    // Line
    doc.setDrawColor(30, 30, 30);
    doc.line(20, 123, 190, 123);

    // Table Header
    doc.setFillColor(20, 20, 20);
    doc.rect(20, 128, 170, 8, 'F');
    doc.setTextColor(255, 255, 255);
    doc.setFontSize(8);
    doc.text('SERVIÇO', 25, 133);
    doc.text('Nº ATENDIMENTOS', 105, 133);
    doc.text('FATURAMENTO TOTAL', 150, 133);

    let currentY = 142;
    reportData.topServices.forEach((service, index) => {
      // Alternate background shading
      if (index % 2 === 0) {
        doc.setFillColor(25, 25, 25);
        doc.rect(20, currentY - 5, 170, 8, 'F');
      }
      
      doc.setTextColor(255, 255, 255);
      doc.setFont('helvetica', 'normal');
      doc.text(service.name, 25, currentY);
      doc.text(service.count.toString(), 115, currentY);
      doc.text(`MT ${service.revenue.toLocaleString('pt-MZ')} / R ${Math.round(service.revenue / 3.5).toLocaleString('en-ZA')}`, 140, currentY);
      
      currentY += 8;
    });

    // Professional stamp signature
    doc.setDrawColor(goldRGB[0], goldRGB[1], goldRGB[2]);
    doc.line(20, 240, 90, 240);
    doc.setTextColor(greyTextRGB[0], greyTextRGB[1], greyTextRGB[2]);
    doc.text('Assinatura Diretoria Financeira', 35, 245);
    doc.setTextColor(255, 255, 255);
    doc.text('Next Lady Premium Concept S/A', 33, 250);

    // Footer copyright
    doc.setTextColor(pinkRGB[0], pinkRGB[1], pinkRGB[2]);
    doc.setFontSize(8);
    doc.text('PLATAFORMA RECONHECIDA INTERNACIONALMENTE - VOGUE ESTHÉTIQUE', 20, 275);
    doc.setTextColor(greyTextRGB[0], greyTextRGB[1], greyTextRGB[2]);
    doc.text('Este documento contem dados sigilosos e de faturamento auditado.', 20, 280);

    doc.save(`NextLady-Relatorio-${reportPeriod}-${new Date().toISOString().split('T')[0]}.pdf`);
  };

  const getChartData = () => {
    switch (reportPeriod) {
      case 'daily':
        return reportData.dailyFaturamento;
      case 'weekly':
        return reportData.weeklyFaturamento;
      case 'monthly':
      default:
        return reportData.monthlyFaturamento;
    }
  };

  const currentChartData = getChartData();

  return (
    <div id="salon-dashboard-view" className="space-y-8 animate-in fade-in duration-300">
      {/* Upper header section */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-zinc-800/80 pb-6">
        <div>
          <h2 className="text-2xl font-serif text-white tracking-wide">
            Painel <span className="text-neon-pink">Analítico de Negócios</span>
          </h2>
          <p className="text-sm text-zinc-400">Gerenciamento financeiro em tempo real e controle de performance.</p>
        </div>
        <div className="flex items-center gap-2">
          {/* Daily weekly monthly filters */}
          <div className="flex bg-zinc-900 border border-zinc-800 p-1 rounded-xl">
            {(['daily', 'weekly', 'monthly'] as const).map((period) => (
              <button
                key={period}
                id={`btn-period-${period}`}
                onClick={() => setReportPeriod(period)}
                className={`text-xs px-3.5 py-1.5 rounded-lg capitalize transition-all ${
                  reportPeriod === period
                    ? 'bg-gradient-to-r from-pink-500 to-rose-600 text-white font-semibold'
                    : 'text-zinc-400 hover:text-white'
                }`}
              >
                {period === 'daily' ? 'Diário' : period === 'weekly' ? 'Semanal' : 'Mensal'}
              </button>
            ))}
          </div>

          <button
            id="btn-export-pdf"
            onClick={exportPDF}
            className="flex items-center gap-1.5 bg-zinc-900 hover:bg-zinc-800 border border-zinc-700 hover:border-amber-400/40 text-amber-200 hover:text-white text-xs px-4 py-2.5 rounded-xl transition-all font-semibold select-none cursor-pointer"
          >
            <FileText className="w-3.5 h-3.5 opacity-80" />
            Exportar PDF
          </button>
        </div>
      </div>

      {/* Grid boxes for KPIs */}
      <div id="stats-kpi-grid" className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Total Customers */}
        <div className="backdrop-blur-md bg-white/10 border border-white/20 shadow-xl p-5 rounded-2xl flex items-center justify-between transition-all hover:bg-white/15 hover:border-white/30 group">
          <div className="space-y-1">
            <span className="text-xs text-zinc-300 group-hover:text-zinc-200 transition-colors uppercase tracking-wider font-semibold">Clientes Ativas</span>
            <h3 className="text-2xl font-bold text-white tracking-tight">{reportData.customerCount}</h3>
            <span className="flex items-center gap-1 text-[9pt] text-green-400">
              <TrendingUp className="w-3 h-3" />
              +14% este mês
            </span>
          </div>
          <div className="p-3 bg-zinc-950/60 border border-white/10 rounded-xl group-hover:border-neon-pink/40 transition-colors">
            <Users className="w-5 h-5 text-neon-pink" />
          </div>
        </div>

        {/* Total Bookings */}
        <div className="backdrop-blur-md bg-white/10 border border-white/20 shadow-xl p-5 rounded-2xl flex items-center justify-between transition-all hover:bg-white/15 hover:border-white/30 group">
          <div className="space-y-1">
            <span className="text-xs text-zinc-300 group-hover:text-zinc-200 transition-colors uppercase tracking-wider font-semibold">Agendamentos</span>
            <h3 className="text-2xl font-bold text-white tracking-tight">{reportData.bookingsCount}</h3>
            <span className="flex items-center gap-1 text-[9pt] text-green-400">
              <TrendingUp className="w-3 h-3" />
              +8% esta semana
            </span>
          </div>
          <div className="p-3 bg-zinc-950/60 border border-white/10 rounded-xl group-hover:border-neon-pink/40 transition-colors">
            <Calendar className="w-5 h-5 text-neon-pink" />
          </div>
        </div>

        {/* Products Sold */}
        <div className="backdrop-blur-md bg-white/10 border border-white/20 shadow-xl p-5 rounded-2xl flex items-center justify-between transition-all hover:bg-white/15 hover:border-white/30 group">
          <div className="space-y-1">
            <span className="text-xs text-zinc-300 group-hover:text-zinc-200 transition-colors uppercase tracking-wider font-semibold">Produtos Vendidos</span>
            <h3 className="text-2xl font-bold text-white tracking-tight">{reportData.productsSold}</h3>
            <span className="flex items-center gap-1 text-[9pt] text-green-400">
              <TrendingUp className="w-3 h-3" />
              +20% nas vendas
            </span>
          </div>
          <div className="p-3 bg-zinc-950/60 border border-white/10 rounded-xl group-hover:border-neon-pink/40 transition-colors">
            <ShoppingBag className="w-5 h-5 text-neon-pink" />
          </div>
        </div>

        {/* Total revenue */}
        <div className="backdrop-blur-md bg-white/10 border border-white/20 shadow-xl p-5 rounded-2xl flex items-center justify-between transition-all hover:bg-white/15 hover:border-white/30 group relative overflow-hidden box-glow-gold">
          <div className="space-y-1 z-10">
            <span className="text-xs text-amber-200 uppercase tracking-wider font-semibold flex items-center gap-1">
              Faturamento Gold
              <Award className="w-3.5 h-3.5 text-amber-400" />
            </span>
            <h3 className="text-2xl font-bold text-white tracking-tight">MT {reportData.totalRevenue.toLocaleString('pt-MZ')} <span className="text-sm font-sans font-medium text-zinc-300">/ R {Math.round(reportData.totalRevenue / 3.5).toLocaleString('en-ZA')}</span></h3>
            <span className="flex items-center gap-1 text-[9pt] text-green-400">
              <TrendingUp className="w-3 h-3" />
              +12.6% vs real
            </span>
          </div>
          <div className="p-3 bg-zinc-950/60 border border-white/10 rounded-xl group-hover:border-amber-400/50 transition-all z-10">
            <DollarSign className="w-5 h-5 text-amber-400" />
          </div>
          <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-tr from-amber-400/10 to-transparent blur-xl pointer-events-none" />
        </div>
      </div>

      {/* Graphics Grid Area */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Revenue Chart */}
        <div className="backdrop-blur-md bg-white/10 border border-white/20 shadow-xl p-5 rounded-3xl lg:col-span-2 space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h4 className="text-sm font-bold text-white tracking-wide uppercase">Histórico de Performance Financeira</h4>
              <p className="text-xs text-zinc-350">Faturamento gerado no período selecionado.</p>
            </div>
            <div className="flex items-center gap-2 text-xs font-semibold text-zinc-200">
              <span className="w-2.5 h-2.5 rounded-full bg-neon-pink" />
              Faturamento (MT / R)
            </div>
          </div>

          <div className="w-full h-80 pt-4">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={currentChartData as any} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorFaturamento" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#ff2e93" stopOpacity={0.4}/>
                    <stop offset="95%" stopColor="#ff2e93" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#2c2c2e" />
                <XAxis dataKey={reportPeriod === 'daily' ? 'date' : reportPeriod === 'weekly' ? 'week' : 'month'} stroke="#a1a1aa" fontSize={10} />
                <YAxis stroke="#a1a1aa" fontSize={10} />
                <Tooltip contentStyle={{ backgroundColor: '#161616', borderColor: '#444', borderRadius: '12px', color: '#fff', fontSize: '12px' }} />
                <Area type="monotone" dataKey="value" stroke="#ff2e93" strokeWidth={2.5} fillOpacity={1} fill="url(#colorFaturamento)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Top selling services list bar chart / custom grid */}
        <div className="backdrop-blur-md bg-white/10 border border-white/20 shadow-xl p-5 rounded-3xl space-y-5">
          <div>
            <h4 className="text-sm font-bold text-white tracking-wide uppercase">Serviços Mais Desejados</h4>
            <p className="text-xs text-zinc-350">Classificação por volume de vendas.</p>
          </div>

          <div className="space-y-4">
            {reportData.topServices.map((service, index) => {
              const maxCount = Math.max(...reportData.topServices.map(s => s.count));
              const progressPercentage = (service.count / maxCount) * 100;

              return (
                <div key={index} className="space-y-1.5">
                  <div className="flex items-center justify-between text-xs font-semibold">
                    <span className="text-zinc-100 flex items-center gap-1.5">
                      <span className="text-zinc-400 font-serif">#0{index + 1}</span>
                      {service.name}
                    </span>
                    <span className="text-neon-pink">{service.count} atendimentos</span>
                  </div>
                  <div className="h-2 w-full bg-zinc-850 rounded-full overflow-hidden">
                    <div 
                      className="h-full rounded-full bg-gradient-to-r from-pink-500 to-rose-600 shadow-glow-pink" 
                      style={{ width: `${progressPercentage}%` }}
                    />
                  </div>
                  <div className="flex items-center justify-between text-[9pt] text-zinc-400">
                    <span>Faturamento total</span>
                    <span className="text-amber-200 font-medium">MT {service.revenue.toLocaleString('pt-MZ')} / R {Math.round(service.revenue / 3.5).toLocaleString('en-ZA')}</span>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="bg-zinc-950/85 p-3.5 rounded-2xl border border-zinc-800 flex items-center gap-3">
            <div className="p-2 bg-gradient-to-tr from-amber-400 to-yellow-600 text-zinc-950 rounded-lg">
              <Scissors className="w-4 h-4" />
            </div>
            <div>
              <p className="text-xs text-zinc-400 uppercase">Capacidade Operacional</p>
              <h5 className="text-sm text-white font-bold">92% de Produtividade</h5>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
