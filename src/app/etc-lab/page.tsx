import { Metadata } from 'next';
import { getEtcLabEquipment, getEtcLabCategories } from '@/lib/content';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { cn } from '@/lib/utils';

export const metadata: Metadata = {
  title: 'ETC Lab',
  description: 'Electronics and Telecommunications Lab equipment and resources at Lancaster University Ghana CSS',
};

const categoryOrder = [
  'Robotics & AI',
  '3D Printing',
  'VR/AR',
  'Electronics & Prototyping',
  'Tools & Consumables',
  'Sensors & Modules',
  'Components & Parts',
  'Furniture & Infrastructure',
  'Displays & Visuals',
];

function getCategory(equip: any): string {
  const name = (equip.name || '').toLowerCase();
  const model = (equip.model || '').toLowerCase();
  const category = (equip.category || '').toLowerCase();
  
  // Robotics & AI
  if (name.includes('unitree') || name.includes('mercury') || name.includes('mycobot') || 
      name.includes('ultraarm') || name.includes('robot') || name.includes('humanoid')) {
    return 'Robotics & AI';
  }
  // 3D Printing
  if (name.includes('flashforge') || name.includes('pla') || name.includes('filament') ||
      name.includes('3d print')) {
    return '3D Printing';
  }
  // VR/AR
  if (name.includes('meta quest') || name.includes('quest') || name.includes('vr') || name.includes('ar')) {
    return 'VR/AR';
  }
  // Displays & Visuals
  if (name.includes('monitor') || name.includes('display') || name.includes('projector') ||
      name.includes('screen') || name.includes('oled') || name.includes('lcd') ||
      name.includes('interactive display')) {
    return 'Displays & Visuals';
  }
  // Sensors & Modules
  if (name.includes('sensor') || name.includes('module') || name.includes('gps') ||
      name.includes('mpu') || name.includes('max30100') || name.includes('flame') ||
      name.includes('vibration') || name.includes('touch') || name.includes('temperature') ||
      name.includes('ldr') || name.includes('raindrop') || name.includes('water flow') ||
      name.includes('soil moisture') || name.includes('ultrasonic') || name.includes('gas') ||
      name.includes('ph') || name.includes('tds') || name.includes('turbidity') ||
      name.includes('solenoid') || name.includes('pump') || name.includes('valve') ||
      name.includes('bluetooth') || name.includes('wifi') || name.includes('esp32') ||
      name.includes('esp8266') || name.includes('ch340') || name.includes('tp4056') ||
      name.includes('stepper') || name.includes('servo') || name.includes('motor') ||
      name.includes('rfid') || name.includes('rf ') || name.includes('rf transmitter') ||
      name.includes('ir ') || name.includes('capacitive') || name.includes('relay') ||
      name.includes('buzzer') || name.includes('breadboard') || name.includes('pcb') ||
      name.includes('oled') || name.includes('lcd')) {
    return 'Sensors & Modules';
  }
  // Electronics & Prototyping
  if (name.includes('arduino') || name.includes('raspberry pi') || name.includes('jetson') ||
      name.includes('microcontroller') || name.includes('mcu') || name.includes('dev board') ||
      name.includes('development board') || name.includes('optiplex') || name.includes('computer') ||
      name.includes('laptop') || name.includes('desktop') || name.includes('workbench') ||
      name.includes('soldering') || name.includes('multimeter') || name.includes('power supply') ||
      name.includes('voltage regulator') || name.includes('sd card') || name.includes('ch340') ||
      name.includes('tp4056') || name.includes('jumper') || name.includes('wire') ||
      name.includes('cable') || name.includes('connector') || name.includes('adapter') ||
      name.includes('breadboard') || name.includes('container') || name.includes('holder') ||
      name.includes('battery') || name.includes('power cord') || name.includes('extension') ||
      name.includes('ac') || name.includes('cctv') || name.includes('projector') ||
      name.includes('whiteboard') || name.includes('table') || name.includes('chair') ||
      name.includes('cabinet') || name.includes('switch') || name.includes('button') ||
      name.includes('led') || name.includes('resistor') || name.includes('capacitor') ||
      name.includes('potentiometer') || name.includes('thermistor') || name.includes('photoresistor') ||
      name.includes('transistor') || name.includes('diode') || name.includes('crystal')) {
    return 'Electronics & Prototyping';
  }
  // Furniture & Infrastructure
  if (name.includes('table') || name.includes('chair') || name.includes('cabinet') ||
      name.includes('workbench') || name.includes('ac') || name.includes('air condition') ||
      name.includes('projector') || name.includes('screen') || name.includes('whiteboard') ||
      name.includes('cctv') || name.includes('extension') || name.includes('power cord') ||
      name.includes('reel')) {
    return 'Furniture & Infrastructure';
  }
  // Tools & Consumables
  if (equip.isConsumable === 'YES' || equip.isConsumable === 'yes' || equip.isConsumable === true ||
      name.includes('soldering') || name.includes('glue gun') || name.includes('multimeter') ||
      name.includes('filament') || name.includes('container') || name.includes('tape') ||
      name.includes('wire') || name.includes('jumper') || name.includes('button') ||
      name.includes('switch') || name.includes('led') || name.includes('resistor') ||
      name.includes('capacitor') || name.includes('potentiometer') || name.includes('breadboard') ||
      name.includes('pcb') || name.includes('solder') || name.includes('flux') ||
      name.includes('pump') || name.includes('battery') || name.includes('holder') ||
      name.includes('solar') || name.includes('audio') || name.includes('buzzer')) {
    return 'Tools & Consumables';
  }
  // Components & Parts (catch-all for remaining consumables)
  if (equip.isConsumable === 'YES' || equip.isConsumable === 'yes' || equip.isConsumable === true) {
    return 'Components & Parts';
  }
  
  return 'Electronics & Prototyping';
}

function EquipmentCard({ equip }: { equip: any }) {
  const consumable = equip.isConsumable === 'YES' || equip.isConsumable === 'yes' || equip.isConsumable === true;
  const qty = equip.quantity || equip['Sl.No'] || 1;
  
  return (
    <Card className="h-full hover:shadow-lg transition-shadow group">
      <div className="p-4">
        <div className="flex items-start justify-between mb-2">
          <h3 className="font-semibold text-gray-900 dark:text-white group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors">
            {equip.name}
          </h3>
          {consumable && (
            <Badge variant="outline" className="bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-300">
              Consumable
            </Badge>
          )}
        </div>
        
        {equip.model && (
          <p className="text-sm text-primary-600 dark:text-primary-400 mb-1">
            Model: {equip.model}
          </p>
        )}
        
        {equip.serialNo && (
          <p className="text-xs text-gray-500 dark:text-gray-400 mb-1">
            S/N: {equip.serialNo}
          </p>
        )}
        
        {equip.description && (
          <p className="text-sm text-gray-600 dark:text-gray-400 mb-2 line-clamp-2">
            {equip.description}
          </p>
        )}
        
        {equip.remark && (
          <p className="text-xs text-gray-500 dark:text-gray-500 mb-2">
            {equip.remark}
          </p>
        )}
        
        <div className="flex flex-wrap items-center gap-4 text-xs text-gray-500 dark:text-gray-400 pt-2 border-t border-gray-100 dark:border-gray-700">
          <span className="flex items-center gap-1">
            <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
            {equip.location || 'ETC Lab'}
          </span>
          <span className="flex items-center gap-1">
            <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
            </svg>
            Qty: {qty}
          </span>
          {equip.tagRef && (
            <span className="flex items-center gap-1">
              <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z" />
              </svg>
              Tag: {equip.tagRef}
            </span>
          )}
        </div>
      </div>
    </Card>
  );
}

export default function EtcLabPage() {
  const equipment = getEtcLabEquipment();
  const categories = getEtcLabCategories();
  
  // Group equipment by category
  const equipmentByCategory = equipment.reduce((acc: any, item: any) => {
    const cat = getCategory(item);
    if (!acc[cat]) acc[cat] = [];
    acc[cat].push(item);
    return acc;
  }, {});
  
  // Sort categories by predefined order
  const sortedCategories = Object.keys(equipmentByCategory).sort((a, b) => {
    const aIndex = categoryOrder.indexOf(a);
    const bIndex = categoryOrder.indexOf(b);
    if (aIndex === -1 && bIndex === -1) return a.localeCompare(b);
    if (aIndex === -1) return 1;
    if (bIndex === -1) return -1;
    return aIndex - bIndex;
  });

  return (
    <div className="py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Hero */}
        <section className="mb-12 text-center">
          <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 dark:text-white mb-4">ETC Lab</h1>
          <p className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
            The Electronics and Telecommunications (ETC) Lab at Lancaster University Ghana houses a comprehensive collection of robotics, electronics, sensors, and prototyping equipment for student projects, research, and learning.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4 text-sm text-gray-500 dark:text-gray-400">
            <span className="flex items-center gap-1">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
              </svg>
              {equipment.length} Items
            </span>
            <span className="flex items-center gap-1">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z" />
              </svg>
              {sortedCategories.length} Categories
            </span>
          </div>
        </section>

        {/* Category Filter */}
        <div className="flex flex-wrap gap-2 mb-8 justify-center" role="group" aria-label="Equipment categories">
          <button
            className="px-4 py-2 rounded-full text-sm font-medium bg-primary-600 text-white"
            data-category="all"
          >
            All Equipment
          </button>
          {sortedCategories.map((category) => (
            <button
              key={category}
              className="px-4 py-2 rounded-full text-sm font-medium bg-gray-100 text-gray-700 hover:bg-primary-100 hover:text-primary-700 dark:bg-gray-800 dark:text-gray-300 dark:hover:bg-primary-900/30 dark:hover:text-primary-400 transition-colors"
              data-category={category}
            >
              {category} ({equipmentByCategory[category].length})
            </button>
          ))}
        </div>

        {/* Equipment Grid */}
        <div id="equipment-grid">
          {sortedCategories.map((category) => (
            <section key={category} className="mb-12 equipment-section" data-category={category}>
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6 flex items-center gap-3">
                <span className="px-3 py-1 bg-primary-100 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300 rounded-full text-sm font-medium">
                  {category}
                </span>
                <span className="text-gray-500 dark:text-gray-400 text-lg">({equipmentByCategory[category].length} items)</span>
              </h2>
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                {equipmentByCategory[category].map((item: any, index: number) => (
                  <EquipmentCard key={`${category}-${index}`} equip={item} />
                ))}
              </div>
            </section>
          ))}
        </div>

        {equipment.length === 0 && (
          <div className="text-center py-16">
            <svg className="w-20 h-20 mx-auto text-gray-300 dark:text-gray-600 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2h14a2 2 0 012 2z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5 11a2 2 0 012-2h2a2 2 0 012 2v6a2 2 0 01-2 2H7a2 2 0 01-2-2v-6z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 17a2 2 0 100-4 2 2 0 000 4z" />
            </svg>
            <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">No Equipment Listed</h3>
            <p className="text-gray-600 dark:text-gray-400">Equipment will appear here once added via the CMS.</p>
          </div>
        )}
      </div>
    </div>
  );
}