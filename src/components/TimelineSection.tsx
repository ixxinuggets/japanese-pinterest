import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { Era, JapanesePin } from '../types';
import { ToriiDivider } from './JapaneseMotifs';

interface TimelineSectionProps {
  pins: JapanesePin[];
  onOpenPin: (pin: JapanesePin) => void;
}

const ERA_METADATA: {
  era: Era;
  years: string;
  japanese: string;
  summary: string;
}[] = [
  {
    era: 'Edo (1603–1868)',
    years: '1603 – 1868',
    japanese: '江戸時代',
    summary:
      'Obras públicas reales que aún perduran: el Kilómetro Cero de Nihonbashi, el puente Kintaikyo sin clavos y la plantación de cerezos para compactar diques.',
  },
  {
    era: 'Meiji & Taishō (1868–1926)',
    years: '1868 – 1926',
    japanese: '明治・大正時代',
    summary:
      'Modernización urbana documentada con fotografía real: nacimiento del jinrikisha en 1869, calles machiya y estudio antisísmico de las pagodas.',
  },
  {
    era: 'Shōwa (1926–1989)',
    years: '1926 – 1989',
    japanese: '昭和時代',
    summary:
      'Hechos que marcaron el siglo XX japonés: la espera real de Hachikō en Shibuya y la inauguración del primer Shinkansen en 1964.',
  },
  {
    era: 'Japón Actual',
    years: 'Contemporáneo',
    japanese: '現代の日本',
    summary:
      'La vida cotidiana y la ciencia hoy: el cruce de Shibuya, la catedral subterránea G-Cans, los macacos de Jigokudani, los ciervos de Nara y las máquinas de emergencia.',
  },
];

export const TimelineSection: React.FC<TimelineSectionProps> = ({
  pins,
  onOpenPin,
}) => {
  return (
    <section className="max-w-[1200px] mx-auto px-5 sm:px-8 py-10 space-y-12">
      <div className="max-w-2xl">
        <p className="text-xs font-medium tracking-widest uppercase text-[#B8506B]">
          Cronología de Hechos Reales
        </p>
        <h2 className="mt-2 font-editorial text-4xl sm:text-5xl font-semibold text-[#36241C] text-balance">
          Del Kilómetro Cero de 1603 al Japón contemporáneo
        </h2>
        <p className="mt-3 text-base text-[#6B4C3E] leading-relaxed">
          Explora hechos verificados, hitos de ingeniería y fenómenos reales de la sociedad japonesa ordenados en el tiempo.
        </p>
      </div>

      <ToriiDivider />

      <div className="space-y-12">
        {ERA_METADATA.map((item, idx) => {
          const eraPins = pins.filter((p) => p.era === item.era);
          return (
            <div
              key={item.era}
              className="grid grid-cols-1 lg:grid-cols-12 gap-6 pb-10 border-b border-[#E4D5CB] last:border-b-0"
            >
              <div className="lg:col-span-4 space-y-2">
                <span className="font-mono-tabular text-xs text-[#B8506B] font-medium">
                  0{idx + 1}. {item.years}
                </span>
                <h3 className="font-editorial text-3xl font-semibold text-[#36241C]">
                  {item.era.split(' (')[0]}
                </h3>
                <p className="text-sm text-[#8B6E60]">{item.japanese}</p>
                <p className="pt-1 text-sm text-[#5C4033] leading-relaxed">
                  {item.summary}
                </p>
              </div>

              <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
                {eraPins.map((pin) => (
                  <button
                    key={pin.id}
                    type="button"
                    onClick={() => onOpenPin(pin)}
                    className="group text-left p-4 rounded-xl bg-[#F3EAE2]/65 hover:bg-[#F9E6EA]/70 border border-[#E4D5CB] hover:border-[#D9A2B0] transition-colors flex flex-col justify-between gap-3 cursor-pointer"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 text-xs text-[#7C6256]">
                        <span>{pin.category}</span>
                        <span className="font-mono-tabular">{pin.year}</span>
                      </div>
                      <h4 className="mt-1.5 font-editorial text-xl font-semibold text-[#36241C] group-hover:text-[#B8506B] transition-colors">
                        {pin.title}
                      </h4>
                      <p className="mt-1 text-xs text-[#6B4C3E] line-clamp-2 leading-relaxed">
                        {pin.summary}
                      </p>
                    </div>
                    <div className="flex items-center justify-between text-xs font-medium text-[#B8506B]">
                      <span>{pin.location}</span>
                      <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                    </div>
                  </button>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};
