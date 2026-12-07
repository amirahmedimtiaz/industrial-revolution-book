export default {
  id: 'industrial-revolution',
  slug: 'industrial-revolution-book',
  theme: 'iron-brass',
  title: 'The Industrial Revolution',
  subtitle: 'Energy, Mechanization, Capital, and the Remaking of the Modern World (1500–1914)',
  editionNote: 'Monograph Edition · 100-Page Digital Folio',
  companion: {
    label: 'Companion Volume: The Renaissance',
    url: 'https://amirahmedimtiaz.github.io/renaissance-book/',
    shortTitle: 'The Renaissance'
  },
  parts: [
    'Part I: Origins & Material Foundations',
    'Part II: Energy, Velocity & Technological Systems',
    'Part III: Capital, Cities & Human Transformation',
    'Part IV: Global Empire, Ideas & Planetary Legacy'
  ],
  chapterManifest: [
    {
      chapter: 1,
      part: 'Part I: Origins & Material Foundations',
      era: '1500–1760',
      title: 'The Pre-Industrial Crucible & Why Britain',
      subtitle: 'Agricultural transformation, proto-industry, and the Great Divergence'
    },
    {
      chapter: 2,
      part: 'Part I: Origins & Material Foundations',
      era: '1733–1850',
      title: 'King Cotton & Textile Mechanization',
      subtitle: 'Spinning machines, factory mills, and chemical bleaching'
    },
    {
      chapter: 3,
      part: 'Part I: Origins & Material Foundations',
      era: '1709–1860',
      title: 'Coal, Iron, Metallurgy & Heavy Engineering',
      subtitle: 'The mineral energy transition, steelmaking, and precision machine tools'
    },
    {
      chapter: 4,
      part: 'Part II: Energy, Velocity & Technological Systems',
      era: '1698–1870',
      title: 'Steam Power, Thermodynamics & Energy Scaling',
      subtitle: 'From Newcomen’s atmospheric engine to Cornish high-pressure and Carnot’s physics'
    },
    {
      chapter: 5,
      part: 'Part II: Energy, Velocity & Technological Systems',
      era: '1750–1875',
      title: 'Transport, Logistics & the Annihilation of Space',
      subtitle: 'Turnpikes, canals, railways, iron steamships, and the electric telegraph'
    },
    {
      chapter: 6,
      part: 'Part II: Energy, Velocity & Technological Systems',
      era: '1860–1914',
      title: 'The Second Industrial Revolution',
      subtitle: 'Synthetic chemicals, electrification, internal combustion, and precision mass production'
    },
    {
      chapter: 7,
      part: 'Part III: Capital, Cities & Human Transformation',
      era: '1760–1914',
      title: 'Capital, Finance, Law & the Modern Corporation',
      subtitle: 'Country banks, limited liability, the Gold Standard, panics, and managerial hierarchies'
    },
    {
      chapter: 8,
      part: 'Part III: Capital, Cities & Human Transformation',
      era: '1750–1914',
      title: 'Urbanization, Demography, Public Health & Living Standards',
      subtitle: 'Shock cities, sanitary engineering, germ theory, and Engels’ Pause'
    },
    {
      chapter: 9,
      part: 'Part III: Capital, Cities & Human Transformation',
      era: '1770–1914',
      title: 'Labor, Gender, Childhood & Class Conflict',
      subtitle: 'Clock discipline, child and female labor, Factory Acts, Luddism, and Chartism'
    },
    {
      chapter: 10,
      part: 'Part IV: Global Empire, Ideas & Planetary Legacy',
      era: '1815–1914',
      title: 'Global Diffusion: Europe, North America, Russia & Meiji Japan',
      subtitle: 'Latecomer industrialization, tariff strategy, and technological catch-up'
    },
    {
      chapter: 11,
      part: 'Part IV: Global Empire, Ideas & Planetary Legacy',
      era: '1750–1914',
      title: 'Empire, Enslavement, Raw Materials & the Global South',
      subtitle: 'War capitalism, colonial deindustrialization, and global commodity frontiers'
    },
    {
      chapter: 12,
      part: 'Part IV: Global Empire, Ideas & Planetary Legacy',
      era: '1776–1914',
      title: 'Ideology, Culture, Ecology & the Anthropocene Legacy',
      subtitle: 'Political economy, industrial aesthetics, coal smog, and planetary transformation'
    }
  ],
  charts: [
    {
      id: 'coal-iron-output',
      plate: 'PLATE I · ENERGY & METALLURGY',
      title: 'British Coal & Pig Iron Output (1700–1900)',
      subtitle: 'The mineral energy transition from organic wood charcoal to fossil fuel and mass metallurgy.',
      source: 'B.R. Mitchell, British Historical Statistics (1988); E.A. Wrigley, Energy and the English Industrial Revolution (2010).',
      type: 'bar',
      dualAxis: true,
      labels: ['1700', '1750', '1800', '1850', '1900'],
      datasets: [
        {
          label: 'Coal Output (Million Tons)',
          data: [2.8, 4.7, 15.5, 62.5, 225.0],
          yAxisID: 'y',
          role: 'primary'
        },
        {
          label: 'Pig Iron Output (Million Tons)',
          data: [0.025, 0.028, 0.18, 2.35, 8.96],
          yAxisID: 'y1',
          role: 'secondary',
          type: 'line'
        }
      ],
      yTitle: 'Coal (Million Tons)',
      y1Title: 'Pig Iron (Million Tons)',
      takeaway: 'Coal extraction multiplied roughly 80-fold between 1700 and 1900, while coke smelting and hot-blast furnaces drove pig iron output up more than 350-fold.'
    },
    {
      id: 'bairoch-manufacturing',
      plate: 'PLATE II · THE GREAT DIVERGENCE',
      title: 'Shares of World Manufacturing Output (1750–1913)',
      subtitle: 'Percentage share of total global industrial and artisanal manufacturing output.',
      source: 'Paul Bairoch, "International Industrialization Levels from 1750 to 1980," Journal of European Economic History 11 (1982).',
      type: 'line',
      labels: ['1750', '1800', '1830', '1860', '1880', '1900', '1913'],
      datasets: [
        { label: 'China (%)', data: [32.8, 33.3, 29.8, 19.7, 12.5, 6.2, 3.6], role: 'accentA' },
        { label: 'India (%)', data: [24.5, 19.7, 17.6, 8.6, 2.8, 1.7, 1.4], role: 'accentB' },
        { label: 'United Kingdom (%)', data: [1.9, 4.3, 9.5, 19.9, 22.9, 18.5, 13.6], role: 'primary' },
        { label: 'United States (%)', data: [0.1, 0.8, 2.4, 7.2, 14.7, 23.6, 32.0], role: 'secondary' }
      ],
      yTitle: 'Share of World Output (%)',
      takeaway: 'In 1750 China and India generated over 57% of world manufacturing output; by 1913 mechanization and colonial trade integration shifted over 45% to the United States and Britain.'
    },
    {
      id: 'steam-duty',
      plate: 'PLATE III · THERMODYNAMICS',
      title: 'Steam Engine Fuel Efficiency ("Duty", 1712–1840)',
      subtitle: 'Millions of foot-pounds of work per bushel (94 lb) of coal consumed in pumping engines.',
      source: 'Lean’s Engine Reporter; D.S.L. Cardwell, From Watt to Clausius; Alessandro Nuvolari & Bart Verspagen.',
      type: 'bar',
      labels: [
        'Newcomen Atmospheric (1712)',
        'Smeaton Improved (1772)',
        'Watt Separate Condenser (1776)',
        'Watt Expansive (1795)',
        'Trevithick / Woolf (1815)',
        'Best Cornish Engines (1840)'
      ],
      datasets: [
        {
          label: 'Duty (Million ft-lbs per bushel)',
          data: [3.0, 9.5, 21.0, 30.0, 50.0, 95.0],
          role: 'primary'
        }
      ],
      yTitle: 'Million ft-lbs / bushel',
      takeaway: 'Successive innovations—separate condensation, expansive steam, and Cornish high-pressure compounding—improved thermal duty roughly 30-fold in just over a century.'
    },
    {
      id: 'railways-expansion',
      plate: 'PLATE IV · TRANSPORT & LOGISTICS',
      title: 'Railway Route Mileage Open: UK vs. USA (1830–1910)',
      subtitle: 'Route miles open for traffic across Britain’s dense industrial grid and the continental United States.',
      source: 'B.R. Mitchell, British Historical Statistics (1988) & International Historical Statistics: The Americas.',
      type: 'line',
      labels: ['1830', '1850', '1870', '1890', '1910'],
      datasets: [
        { label: 'United Kingdom (Route Miles)', data: [100, 6086, 15537, 20073, 23387], role: 'primary' },
        { label: 'United States (Route Miles)', data: [40, 9021, 52922, 163597, 240293], role: 'secondary' }
      ],
      yTitle: 'Route Miles Open',
      takeaway: 'After the 1830 Liverpool & Manchester opening, Britain built 70% of its peak network by 1870, while US transcontinental track surged past 240,000 miles by 1910.'
    },
    {
      id: 'co2-anthropocene',
      plate: 'PLATE V · PLANETARY ECOLOGY',
      title: 'Atmospheric CO₂ Concentration (1750–1914)',
      subtitle: 'Parts per million (ppm) reconstructed from Antarctic Law Dome ice cores across the fossil-fuel era.',
      source: 'Etheridge et al. (1998) & MacFarling Meure et al. (2006), CSIRO / CDIAC Law Dome Ice Core Series.',
      type: 'line',
      labels: ['1750', '1780', '1800', '1830', '1850', '1875', '1900', '1914'],
      datasets: [
        { label: 'Atmospheric CO₂ (ppm)', data: [277, 280, 283, 284, 285, 289, 296, 301], role: 'primary' }
      ],
      yTitle: 'CO₂ (ppm)',
      suggestedMin: 270,
      takeaway: 'Having hovered near 277–280 ppm for millennia, atmospheric carbon dioxide broke 300 ppm by 1914 as coal, steel, and petroleum scaled globally.'
    }
  ],
  timeline: [
    { year: '1624', chapter: 1, category: 'Institutions', title: 'Statute of Monopolies', detail: 'English Parliament codifies 14-year patent protection for "new manufactures," curbing royal patent abuse.' },
    { year: '1694', chapter: 1, category: 'Finance', title: 'Founding of the Bank of England', detail: 'Creates credible sovereign debt and underpins London’s long-term public credit architecture.' },
    { year: '1709', chapter: 3, category: 'Metallurgy', title: 'Abraham Darby I Smelts Iron with Coke', detail: 'At Coalbrookdale, coke replaces scarce wood charcoal in blast-furnace pig iron production.' },
    { year: '1712', chapter: 4, category: 'Energy', title: 'Newcomen Atmospheric Engine', detail: 'First commercially successful steam engine installed at Conygree Coalworks near Dudley Castle to pump mine water.' },
    { year: '1733', chapter: 2, category: 'Textiles', title: 'John Kay’s Flying Shuttle', detail: 'Doubles weaving productivity and creates an acute yarn famine that spurs mechanical spinning.' },
    { year: '1761', chapter: 5, category: 'Transport', title: 'Bridgewater Canal Opens', detail: 'Halves the price of Worsley coal delivered into Manchester, igniting Britain’s Canal Mania.' },
    { year: '1764', chapter: 2, category: 'Textiles', title: 'Hargreaves Invents the Spinning Jenny', detail: 'Multi-spindle hand-powered frame allows one spinner to work eight, and later eighty, threads simultaneously.' },
    { year: '1769', chapter: 4, category: 'Energy', title: 'James Watt Patents the Separate Condenser', detail: 'Eliminates cylinder cooling losses, cutting coal consumption by roughly two-thirds.' },
    { year: '1771', chapter: 2, category: 'Textiles', title: 'Arkwright’s Cromford Mill', detail: 'Water-powered continuous roller spinning establishes the mechanized factory system in Derbyshire.' },
    { year: '1776', chapter: 12, category: 'Ideas', title: 'Adam Smith’s Wealth of Nations', detail: 'Analyzes division of labor, market extent, and commercial society at the threshold of industrialization.' },
    { year: '1779', chapter: 2, category: 'Textiles', title: 'Samuel Crompton’s Spinning Mule', detail: 'Combines Arkwright’s rollers and Hargreaves’ carriage to spin fine, strong muslin yarns.' },
    { year: '1784', chapter: 3, category: 'Metallurgy', title: 'Henry Cort’s Puddling & Rolling Process', detail: 'Decarburizes pig iron in coal-fired reverberatory furnaces into wrought iron bars at industrial scale.' },
    { year: '1793', chapter: 2, category: 'Textiles', title: 'Eli Whitney’s Cotton Gin', detail: 'Mechanizes short-staple seed separation, tying Lancashire mills to enslaved US plantation expansion.' },
    { year: '1800', chapter: 4, category: 'Energy', title: 'Trevithick’s High-Pressure Steam Engine', detail: 'Abandons Watt’s vacuum-only constraint, enabling compact locomotive and Cornish engines.' },
    { year: '1811–1816', chapter: 9, category: 'Labor', title: 'Luddite Machine-Breaking', detail: 'Skilled croppers and framework knitters target shearing frames and wide-frame looms threatening craft autonomy.' },
    { year: '1819', chapter: 9, category: 'Labor', title: 'Peterloo Massacre', detail: 'Cavalry charge peaceful suffrage reformers in Manchester, crystallizing working-class political consciousness.' },
    { year: '1824', chapter: 4, category: 'Science', title: 'Sadi Carnot Publishes Reflections on the Motive Power of Fire', detail: 'Founds theoretical thermodynamics by analyzing ideal heat-engine cycles.' },
    { year: '1825', chapter: 5, category: 'Transport', title: 'Stockton & Darlington Railway / Erie Canal', detail: 'Steam locomotion enters public freight service in Britain as New York’s Erie Canal links Atlantic and Great Lakes.' },
    { year: '1828', chapter: 3, category: 'Metallurgy', title: 'Neilson’s Hot Blast', detail: 'Preheating blast-furnace air cuts coal needed per ton of pig iron by more than half.' },
    { year: '1830', chapter: 5, category: 'Transport', title: 'Liverpool & Manchester Railway', detail: 'First intercity steam-only double-track railway; Stephenson’s Rocket wins Rainhill Trials (1829).' },
    { year: '1833', chapter: 9, category: 'Law', title: 'Althorp’s Factory Act', detail: 'Bans factory work under age 9 and establishes Britain’s first salaried factory inspectors.' },
    { year: '1834', chapter: 10, category: 'Global', title: 'German Zollverein Formed', detail: 'Customs union removes internal tariffs across German states, creating an integrated industrial market.' },
    { year: '1837', chapter: 5, category: 'Communications', title: 'Cooke & Wheatstone Electric Telegraph Patent', detail: 'Separates message speed from physical travel for railway signaling and news.' },
    { year: '1838–1848', chapter: 9, category: 'Labor', title: 'Chartist Movement', detail: 'Mass working-class petitions demand universal male suffrage, secret ballots, and annual parliaments.' },
    { year: '1839–1842', chapter: 11, category: 'Empire', title: 'First Opium War & Treaty of Nanjing', detail: 'Steam-gunboat coercion forces Qing treaty ports open and slashes Chinese tariff sovereignty.' },
    { year: '1842', chapter: 8, category: 'Public Health', title: 'Edwin Chadwick’s Sanitary Report', detail: 'Links urban filth, miasma/water contamination, and working-class mortality, spurring sanitary reform.' },
    { year: '1844', chapter: 7, category: 'Finance', title: 'Bank Charter Act & Joint Stock Companies Act', detail: 'Anchors Bank of England note issue to gold reserves while easing corporate registration.' },
    { year: '1846', chapter: 12, category: 'Political Economy', title: 'Repeal of the Corn Laws', detail: 'Britain commits to free trade, importing cheap grain while exporting manufactured goods.' },
    { year: '1851', chapter: 12, category: 'Culture', title: 'The Great Exhibition at Crystal Palace', detail: 'Iron-and-glass hall showcases industrial machinery and imperial commodities to six million visitors.' },
    { year: '1854', chapter: 8, category: 'Public Health', title: 'John Snow Maps the Broad Street Cholera Outbreak', detail: 'Epidemiological mapping traces cholera transmission to contaminated water rather than airborne miasma.' },
    { year: '1855–1856', chapter: 3, category: 'Metallurgy', title: 'Limited Liability Act & Bessemer Converter', detail: 'Corporate risk-shielding meets cheap mass steelblowing, transforming rails, ships, and skyscrapers.' },
    { year: '1856', chapter: 6, category: 'Chemistry', title: 'Perkin Synthesizes Mauveine', detail: 'Coal-tar aniline dye launches the science-based synthetic organic chemical industry.' },
    { year: '1866', chapter: 5, category: 'Communications', title: 'Permanent Transatlantic Telegraph Cable', detail: 'Cuts London–New York financial and diplomatic communication from ten days to minutes.' },
    { year: '1867', chapter: 12, category: 'Ideas', title: 'Karl Marx Publishes Das Kapital, Vol. I', detail: 'Dissects industrial surplus value, machinery, and crisis dynamics in capitalist production.' },
    { year: '1868', chapter: 10, category: 'Global', title: 'Meiji Restoration in Japan', detail: 'Triggers state-led industrialization, model factories, and zaibatsu formation.' },
    { year: '1869', chapter: 5, category: 'Transport', title: 'Suez Canal & First Transcontinental Railroad', detail: 'Compound steamships and continental rail bind global grain, cotton, and bullion markets.' },
    { year: '1882', chapter: 6, category: 'Energy', title: 'Edison’s Pearl Street Station', detail: 'First central commercial electric power station illuminates Lower Manhattan.' },
    { year: '1890', chapter: 7, category: 'Law', title: 'Sherman Antitrust Act', detail: 'First federal US statute confronting industrial trusts and corporate monopoly power.' },
    { year: '1907', chapter: 11, category: 'Global South', title: 'Tata Iron and Steel (TISCO) Founded', detail: 'Indigenous capital builds heavy integrated steelmaking at Sakchi/Jamshedpur in colonial India.' },
    { year: '1909–1913', chapter: 6, category: 'Chemistry', title: 'Haber-Bosch Ammonia Synthesis', detail: 'High-pressure catalytic nitrogen fixation decouples global food supply from natural guano and nitrate limits.' },
    { year: '1913', chapter: 6, category: 'Manufacturing', title: 'Ford Highland Park Moving Assembly Line', detail: 'Cuts Model T chassis assembly from 12.5 hours to 93 minutes through synchronized conveyor flow.' }
  ]
};
