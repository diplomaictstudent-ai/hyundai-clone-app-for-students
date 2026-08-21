/**
 * Hyundai Motors Official Vehicle Dataset
 * Real imagery, detailed technical specifications, color palettes & trim data
 */

const HYUNDAI_CARS = [
  {
    id: "ioniq-5",
    name: "IONIQ 5",
    tagline: "World Car of the Year // All-Electric SUV",
    badge: "100% ELECTRIC",
    category: "electric",
    price: 41800,
    priceFormatted: ",800",
    estLease: "/mo",
    year: "2025",
    type: "Electric Crossover SUV",
    rating: 4.9,
    reviewsCount: 1420,
    specs: {
      power: "320 hp",
      powerLabel: "Dual Motor AWD",
      acceleration: "4.5s",
      accelerationLabel: "0-60 MPH",
      range: "303 miles",
      rangeLabel: "EPA-Est. Range",
      topSpeed: "115 mph",
      battery: "77.4 kWh",
      charging: "18 min (10-80%)",
      chargingLabel: "800V Ultra-Fast",
      drivetrain: "HTRAC All-Wheel Drive",
      seating: "5 Passengers",
      cargo: "59.3 cu.ft max"
    },
    heroImage: "https://commons.wikimedia.org/wiki/Special:FilePath/Hyundai_IONIQ_5_NE_Atlas_White_Matte_(1).jpg",
    angles: {
      front: "https://commons.wikimedia.org/wiki/Special:FilePath/Hyundai_IONIQ_5_NE_Atlas_White_Matte_(1).jpg",
      side: "https://commons.wikimedia.org/wiki/Special:FilePath/Hyundai_IONIQ_5_NE_Lucid_Blue_Pearl_(5).jpg",
      rear: "https://commons.wikimedia.org/wiki/Special:FilePath/2021_Hyundai_Ioniq_5_Premium_EV_(2).jpg",
      interior: "https://commons.wikimedia.org/wiki/Special:FilePath/Hyundai_Ioniq_5_NE_Interior_(1).jpg"
    },
    colors: [
      { name: "Atlas White Matte", hex: "#E8ECEF", image: "https://commons.wikimedia.org/wiki/Special:FilePath/Hyundai_IONIQ_5_NE_Atlas_White_Matte_(1).jpg" },
      { name: "Lucid Blue Pearl", hex: "#1B4D7E", image: "https://commons.wikimedia.org/wiki/Special:FilePath/Hyundai_IONIQ_5_NE_Lucid_Blue_Pearl_(5).jpg" },
      { name: "Cyber Grey Metallic", hex: "#6F767D", image: "https://commons.wikimedia.org/wiki/Special:FilePath/Hyundai_Ioniq_5_NE_grey_(1).jpg" },
      { name: "Abyss Black Pearl", hex: "#121518", image: "https://commons.wikimedia.org/wiki/Special:FilePath/2022_Hyundai_Ioniq_5_(TH).jpg" }
    ],
    features: [
      "Ultra-Fast 800V Multi-Charging System (10-80% in 18 mins)",
      "Vehicle-to-Load (V2L) Two-Way 1.9kW Power Export to run appliances",
      "Parametric Pixel LED Headlights & Full-Width Rear Light Matrix",
      "Dual 12.3-inch Panoramic Display Screens with Navigation & Apple CarPlay",
      "Augmented Reality Head-Up Display (AR HUD)",
      "SmartSense Level 2 Autonomous Highway Driving Assist 2"
    ],
    overview: "Built on Hyundai's dedicated E-GMP electric architecture, IONIQ 5 redefined electric mobility with retro-futuristic styling, ultra-fast 800V charging, and an expansive living-room inspired lounge cabin with sliding Universal Island console."
  },
  {
    id: "ioniq-6",
    name: "IONIQ 6",
    tagline: "Electrified Streamliner // 361-Mile Range",
    badge: "WORLD CAR DESIGN OF THE YEAR",
    category: "electric",
    price: 42450,
    priceFormatted: ",450",
    estLease: "/mo",
    year: "2025",
    type: "Electric Streamliner Sedan",
    rating: 4.8,
    reviewsCount: 980,
    specs: {
      power: "320 hp",
      powerLabel: "446 lb-ft Torque",
      acceleration: "4.3s",
      accelerationLabel: "0-60 MPH",
      range: "361 miles",
      rangeLabel: "EPA-Est. Max Range",
      topSpeed: "115 mph",
      battery: "77.4 kWh",
      charging: "18 min (10-80%)",
      chargingLabel: "800V Ultra-Fast",
      drivetrain: "Available Dual Motor AWD",
      seating: "5 Passengers",
      cargo: "11.2 cu.ft + Frunk"
    },
    heroImage: "https://commons.wikimedia.org/wiki/Special:FilePath/Hyundai_IONIQ_6_CE_Gravity_Gold_Matte_(6).jpg",
    angles: {
      front: "https://commons.wikimedia.org/wiki/Special:FilePath/Hyundai_IONIQ_6_CE_Gravity_Gold_Matte_(6).jpg",
      side: "https://commons.wikimedia.org/wiki/Special:FilePath/Hyundai_Ioniq_6_(16661).jpg",
      rear: "https://commons.wikimedia.org/wiki/Special:FilePath/Hyundai_IONIQ_6_CE_Digital_Green_Pearl_(17).jpg",
      interior: "https://commons.wikimedia.org/wiki/Special:FilePath/Hyundai_IONIQ_6_N_Line_CE1_PE_Ultimate_Red_Metallic_(6).jpg"
    },
    colors: [
      { name: "Gravity Gold Matte", hex: "#BFB19B", image: "https://commons.wikimedia.org/wiki/Special:FilePath/Hyundai_IONIQ_6_CE_Gravity_Gold_Matte_(6).jpg" },
      { name: "Ultimate Red Metallic", hex: "#9E182B", image: "https://commons.wikimedia.org/wiki/Special:FilePath/Hyundai_IONIQ_6_N_Line_CE1_PE_Ultimate_Red_Metallic_(6).jpg" },
      { name: "Digital Green Pearl", hex: "#2C4035", image: "https://commons.wikimedia.org/wiki/Special:FilePath/Hyundai_IONIQ_6_CE_Digital_Green_Pearl_(17).jpg" },
      { name: "Serenity White Pearl", hex: "#F5F5F7", image: "https://commons.wikimedia.org/wiki/Special:FilePath/Hyundai_Ioniq_6_(16661).jpg" }
    ],
    features: [
      "Ultra-Aerodynamic 0.21 Drag Coefficient (Cd) Sculpted Streamlined Silhouette",
      "Over 700 Parametric Pixel LED Lights on Exterior and Interior",
      "Interactive 4-Dot Pixel Steering Wheel with Multi-Color Status Indicators",
      "Dual-Color Ambient Mood Lighting with 64 Synchronized Speed-Sensitive Themes",
      "EV Performance Tune-Up (Adjust Steering, Motor Power & Pedal Sensitivity)",
      "E-GMP Architecture with Dual Motor HTRAC All-Wheel Drive"
    ],
    overview: "The IONIQ 6 combines aerodynamic efficiency with modern sculptural elegance. Its cocoon-like interior provides mindful personal space, while the class-leading 361-mile range frees you for long highway journeys without range anxiety."
  },
  {
    id: "santa-fe",
    name: "ALL-NEW SANTA FE",
    tagline: "Bold Boxy Adventure // Hybrid & 2.5T Turbo",
    badge: "ALL-NEW 5TH GEN",
    category: "suvs",
    price: 34200,
    priceFormatted: ",200",
    estLease: "/mo",
    year: "2025",
    type: "Rugged 3-Row Midsize SUV",
    rating: 4.9,
    reviewsCount: 1650,
    specs: {
      power: "277 hp",
      powerLabel: "2.5L Turbo GDI",
      acceleration: "6.2s",
      accelerationLabel: "0-60 MPH",
      range: "36 MPG",
      rangeLabel: "Available Hybrid MPG",
      topSpeed: "130 mph",
      battery: "1.49 kWh Hybrid",
      charging: "Self-Charging Hybrid",
      chargingLabel: "Powertrain Tech",
      drivetrain: "HTRAC Multi-Terrain AWD",
      seating: "Up to 7 Passengers",
      cargo: "79.6 cu.ft max"
    },
    heroImage: "https://commons.wikimedia.org/wiki/Special:FilePath/Hyundai_Santa_Fe_2.5T_MX5_Creamy_White_Pearl_(7)_(cropped).jpg",
    angles: {
      front: "https://commons.wikimedia.org/wiki/Special:FilePath/Hyundai_Santa_Fe_2.5T_MX5_Creamy_White_Pearl_(7)_(cropped).jpg",
      side: "https://commons.wikimedia.org/wiki/Special:FilePath/Hyundai_Santa_Fe_2.5T_Calligraphy_MX5_Earthy_Brass_Metallic_Matte_(4).jpg",
      rear: "https://commons.wikimedia.org/wiki/Special:FilePath/Hyundai_Santa_Fe_2.5T_Calligraphy_MX5_Earthy_Brass_Metallic_Matte_(9).jpg",
      interior: "https://commons.wikimedia.org/wiki/Special:FilePath/Hyundai_Santa_Fe,_Auto_2024,_Zurich_(PANA1001).jpg"
    },
    colors: [
      { name: "Creamy White Pearl", hex: "#F0EFEA", image: "https://commons.wikimedia.org/wiki/Special:FilePath/Hyundai_Santa_Fe_2.5T_MX5_Creamy_White_Pearl_(7)_(cropped).jpg" },
      { name: "Earthy Brass Matte", hex: "#7D6B56", image: "https://commons.wikimedia.org/wiki/Special:FilePath/Hyundai_Santa_Fe_2.5T_Calligraphy_MX5_Earthy_Brass_Metallic_Matte_(4).jpg" },
      { name: "Terracotta Orange", hex: "#A8532F", image: "https://commons.wikimedia.org/wiki/Special:FilePath/Hyundai_Santa_Fe,_Auto_2024,_Zurich_(PANA1001).jpg" },
      { name: "Abyss Black Pearl", hex: "#16181A", image: "https://commons.wikimedia.org/wiki/Special:FilePath/Hyundai_Santa_Fe_2.5T_HTRAC_Calligraphy_Black_Ink_MX5_Creamy_White_Matte_(8).jpg" }
    ],
    features: [
      "Signature 'H' Motif LED Headlights & Full-Width Tailgate Signature",
      "Class-Leading Terrace-Concept Giant Opening Liftgate for Camping & Tailgating",
      "World's First Dual Wireless High-Speed Smartphone Charging Trays",
      "UV-C Sterilization Compartment built into the Upper Glovebox",
      "Panoramic Curved Display with Dual 12.3-inch OLED Screens",
      "HTRAC All-Wheel Drive with Snow, Mud & Sand Terrain Modes"
    ],
    overview: "Radically redesigned for boundless outdoor adventure, the All-New Santa Fe features bold boxy proportions, class-dominating interior volume, 3 rows of seating, and cutting-edge twin turbo / hybrid powertrains."
  },
  {
    id: "elantra-n",
    name: "ELANTRA N",
    tagline: "Pure Performance Track Machine // 286 HP Boost",
    badge: "N PERFORMANCE DIVISION",
    category: "n-performance",
    price: 33700,
    priceFormatted: ",700",
    estLease: "/mo",
    year: "2025",
    type: "Track-Ready Sports Sedan",
    rating: 5.0,
    reviewsCount: 840,
    specs: {
      power: "286 hp",
      powerLabel: "with N Grin Shift",
      acceleration: "4.8s",
      accelerationLabel: "0-60 MPH",
      range: "289 lb-ft",
      rangeLabel: "Flat-Power Torque",
      topSpeed: "155 mph",
      battery: "2.0L Turbocharged GDI",
      charging: "Active Pop Exhaust",
      chargingLabel: "Exhaust Sound",
      drivetrain: "Corner Carving e-LSD FWD",
      seating: "5 Passengers",
      cargo: "14.2 cu.ft + Rear Stiff Bar"
    },
    heroImage: "https://commons.wikimedia.org/wiki/Special:FilePath/Hyundai_Elantra_N_(2022)_(52227228812).jpg",
    angles: {
      front: "https://commons.wikimedia.org/wiki/Special:FilePath/Hyundai_Elantra_N_(2022)_(52227228812).jpg",
      side: "https://commons.wikimedia.org/wiki/Special:FilePath/Hyundai_Elantra_N_CN7_N_Abyss_Black_Pearl_(5).jpg",
      rear: "https://commons.wikimedia.org/wiki/Special:FilePath/Hyundai_Elantra_N_(TCR_Class_-98)_(52228233896).jpg",
      interior: "https://commons.wikimedia.org/wiki/Special:FilePath/Hyundai_Elantra_N_(2022)_(52227228812).jpg"
    },
    colors: [
      { name: "Performance Blue", hex: "#9EB6D0", image: "https://commons.wikimedia.org/wiki/Special:FilePath/Hyundai_Elantra_N_(2022)_(52227228812).jpg" },
      { name: "Abyss Black Pearl", hex: "#0E1114", image: "https://commons.wikimedia.org/wiki/Special:FilePath/Hyundai_Elantra_N_CN7_N_Abyss_Black_Pearl_(5).jpg" },
      { name: "Cyber Grey", hex: "#6D747B", image: "https://commons.wikimedia.org/wiki/Special:FilePath/Hyundai_Elantra_N_(2022)_(52227228812).jpg" },
      { name: "Atlas White", hex: "#EDEDED", image: "https://commons.wikimedia.org/wiki/Special:FilePath/Hyundai_Elantra_N_(TCR_Class_-98)_(52228233896).jpg" }
    ],
    features: [
      "N Grin Shift (NGS) 20-Second +10 HP Overboost with Max Shift Speed",
      "N Corner Carving Differential (Electronic Limited Slip Differential e-LSD)",
      "Integrated Drive Axle (IDA) Derived directly from Hyundai WRC Rally Cars",
      "Variable Active Sport Dual Exhaust with Pop & Crackle Acoustics",
      "14.2-inch Ventilated Front Brake Rotors with High-Friction Track Pads",
      "N Light Sport Bucket Seats with Illuminated N Logo"
    ],
    overview: "Born in Namyang and honed at the gruelling Nürburgring circuit, the Elantra N delivers pure racetrack performance with daily drivability. Featuring active exhaust pops, e-LSD precision cornering, and instant turbo response."
  },
  {
    id: "tucson",
    name: "TUCSON HYBRID / N LINE",
    tagline: "Parametric Jewel Design // Smart Electrified CUV",
    badge: "BEST SELLING SUV",
    category: "suvs",
    price: 28350,
    priceFormatted: ",350",
    estLease: "/mo",
    year: "2025",
    type: "Compact Crossover SUV",
    rating: 4.8,
    reviewsCount: 2190,
    specs: {
      power: "226 hp",
      powerLabel: "Turbo Hybrid System",
      acceleration: "7.1s",
      accelerationLabel: "0-60 MPH",
      range: "38 MPG",
      rangeLabel: "500+ Miles Range",
      topSpeed: "120 mph",
      battery: "1.49 kWh Hybrid",
      charging: "Smart Regenerative",
      chargingLabel: "Energy Recovery",
      drivetrain: "HTRAC Electronic AWD",
      seating: "5 Passengers",
      cargo: "74.8 cu.ft max"
    },
    heroImage: "https://commons.wikimedia.org/wiki/Special:FilePath/Hyundai_Tucson_NX4_SWB_Serenity_White_Pearl_(4).jpg",
    angles: {
      front: "https://commons.wikimedia.org/wiki/Special:FilePath/Hyundai_Tucson_NX4_SWB_Serenity_White_Pearl_(4).jpg",
      side: "https://commons.wikimedia.org/wiki/Special:FilePath/0_Hyundai_Tucson_(NX4).jpg",
      rear: "https://commons.wikimedia.org/wiki/Special:FilePath/Hyundai_Tucson_NX4_Phantom_Black_Pearl_(2).jpg",
      interior: "https://commons.wikimedia.org/wiki/Special:FilePath/Hyundai_Tucson_NX4_SWB_Serenity_White_Pearl_(2).jpg"
    },
    colors: [
      { name: "Serenity White Pearl", hex: "#FAFAFA", image: "https://commons.wikimedia.org/wiki/Special:FilePath/Hyundai_Tucson_NX4_SWB_Serenity_White_Pearl_(4).jpg" },
      { name: "Phantom Black Pearl", hex: "#121417", image: "https://commons.wikimedia.org/wiki/Special:FilePath/Hyundai_Tucson_NX4_Phantom_Black_Pearl_(2).jpg" },
      { name: "Amazon Grey Metallic", hex: "#46504C", image: "https://commons.wikimedia.org/wiki/Special:FilePath/0_Hyundai_Tucson_(NX4).jpg" },
      { name: "Crimson Red", hex: "#8A1826", image: "https://commons.wikimedia.org/wiki/Special:FilePath/Hyundai_Tucson_NX4_SWB_Serenity_White_Pearl_(2).jpg" }
    ],
    features: [
      "Parametric Hidden DRL Grille that illuminates seamlessly on ignition",
      "Available 1.6L Turbo Hybrid Powertrain with dynamic e-Handling tech",
      "Remote Smart Parking Assist (Drive in/out of tight spots via smart key fob)",
      "Multi-Air Mode Indirect Climate Diffusion for draft-free comfort",
      "Dual 10.25-inch Touchscreen Navigation & Digital Instrument Cluster",
      "Highway Driving Assist with Navigation-Based Smart Cruise Control"
    ],
    overview: "The Tucson blends geometric angular design with supreme cabin comfort. Its parametric jewel grille conceals daytime running lights that ignite into a striking light signature when powered on."
  },
  {
    id: "palisade",
    name: "PALISADE CALLIGRAPHY",
    tagline: "Flagship Luxury Lounge // 3-Row Premium SUV",
    badge: "FLAGSHIP LUXURY",
    category: "suvs",
    price: 37100,
    priceFormatted: ",100",
    estLease: "/mo",
    year: "2025",
    type: "Premium 3-Row Full SUV",
    rating: 4.9,
    reviewsCount: 1890,
    specs: {
      power: "291 hp",
      powerLabel: "3.8L V6 Engine",
      acceleration: "6.8s",
      accelerationLabel: "0-60 MPH",
      range: "26 MPG",
      rangeLabel: "Highway Efficiency",
      topSpeed: "130 mph",
      battery: "3.8L GDI 6-Cylinder",
      charging: "5,000 lbs",
      chargingLabel: "Towing Capacity",
      drivetrain: "HTRAC AWD w/ Snow Mode",
      seating: "7 or 8 Passengers",
      cargo: "86.4 cu.ft max"
    },
    heroImage: "https://commons.wikimedia.org/wiki/Special:FilePath/2023_Hyundai_Palisade_(facelift).jpg",
    angles: {
      front: "https://commons.wikimedia.org/wiki/Special:FilePath/2023_Hyundai_Palisade_(facelift).jpg",
      side: "https://commons.wikimedia.org/wiki/Special:FilePath/Hyundai_Palisade_2.5T_Calligraphy_LX3_Creamy_White_Pearl_(46).jpg",
      rear: "https://commons.wikimedia.org/wiki/Special:FilePath/Hyundai_Palisade_Calligraphy_in_White_(rear_left).jpg",
      interior: "https://commons.wikimedia.org/wiki/Special:FilePath/Hyundai_Palisade_2.5T_Prestige_LX3_Abyss_Black_Pearl_(18).jpg"
    },
    colors: [
      { name: "Creamy White Pearl", hex: "#F3F3F1", image: "https://commons.wikimedia.org/wiki/Special:FilePath/Hyundai_Palisade_2.5T_Calligraphy_LX3_Creamy_White_Pearl_(46).jpg" },
      { name: "Abyss Black Pearl", hex: "#111417", image: "https://commons.wikimedia.org/wiki/Special:FilePath/Hyundai_Palisade_2.5T_Prestige_LX3_Abyss_Black_Pearl_(18).jpg" },
      { name: "Steel Graphite", hex: "#4B5156", image: "https://commons.wikimedia.org/wiki/Special:FilePath/2023_Hyundai_Palisade_(facelift).jpg" },
      { name: "Moonlight Cloud Blue", hex: "#1C2D42", image: "https://commons.wikimedia.org/wiki/Special:FilePath/Hyundai_Palisade_Calligraphy_in_White_(rear_left).jpg" }
    ],
    features: [
      "Ergo-Motion Driver's Seat with Therapeutic Posture Massage System",
      "Heated & Ventilated 1st and 2nd Row Captain's Chairs + Heated 3rd Row",
      "Full-Display Digital Rearview Mirror with High-Def Camera Feed",
      "Passenger Talk In-Car Intercom & Quiet Mode Speaker System",
      "Harman Kardon 12-Speaker Premium QuantumLogic Surround Audio System",
      "Forward Collision Avoidance with Junction Crossing & Evasive Steering"
    ],
    overview: "The Palisade Calligraphy is the pinnacle of Hyundai luxury, providing executive jet-style seating for up to eight occupants, Nappa leather, quilted door panels, and confident 3.8L V6 power."
  },
  {
    id: "n-vision-74",
    name: "N VISION 74",
    tagline: "Hydrogen Fuel Cell Hybrid Rolling Lab // 671 HP",
    badge: "FUTURE HYPERCAR CONCEPT",
    category: "n-performance",
    price: 150000,
    priceFormatted: "Concept Icon",
    estLease: "Rolling Lab",
    year: "2026+",
    type: "Hydrogen Hybrid Supercar",
    rating: 5.0,
    reviewsCount: 3400,
    specs: {
      power: "671 hp",
      powerLabel: "664 lb-ft Torque",
      acceleration: "3.4s",
      accelerationLabel: "0-60 MPH",
      range: "373+ miles",
      rangeLabel: "Dual H2 + Battery",
      topSpeed: "155+ mph",
      battery: "62.4 kWh + 85kW FCEV",
      charging: "5 min H2 Refuel",
      chargingLabel: "Ultra-Fast Refueling",
      drivetrain: "Twin Rear Motor Vectoring",
      seating: "2 Cockpit Seats",
      cargo: "Aero Track Spec"
    },
    heroImage: "https://commons.wikimedia.org/wiki/Special:FilePath/Hyundai_N_Vision_74_Concept_(100).jpg",
    angles: {
      front: "https://commons.wikimedia.org/wiki/Special:FilePath/Hyundai_N_Vision_74_Concept_(100).jpg",
      side: "https://commons.wikimedia.org/wiki/Special:FilePath/Hyundai_N_Vision_74_Concept_(67).jpg",
      rear: "https://commons.wikimedia.org/wiki/Special:FilePath/Hyundai_N_Vision_74_Concept_(44).jpg",
      interior: "https://commons.wikimedia.org/wiki/Special:FilePath/Hyundai_N_Vision_74_Concept_(100).jpg"
    },
    colors: [
      { name: "Silver Arrow Matte", hex: "#C8CED3", image: "https://commons.wikimedia.org/wiki/Special:FilePath/Hyundai_N_Vision_74_Concept_(100).jpg" },
      { name: "N Performance Blue", hex: "#8DAAC6", image: "https://commons.wikimedia.org/wiki/Special:FilePath/Hyundai_N_Vision_74_Concept_(67).jpg" },
      { name: "Onyx Carbon Black", hex: "#0E1012", image: "https://commons.wikimedia.org/wiki/Special:FilePath/Hyundai_N_Vision_74_Concept_(44).jpg" }
    ],
    features: [
      "World's First High-Performance Hydrogen Fuel Cell + EV Hybrid System",
      "Twin Independent Rear Motors with Millisecond Torque Vectoring",
      "Design Tribute to Giorgetto Giugiaro's 1974 Hyundai Pony Coupe Concept",
      "Driver-Centric Digital Cockpit with Physical Analog Switchgear",
      "Aero-Optimized End-Plate Rear Wing and Parametric Pixel Tail Arrays",
      "5-Minute Hydrogen Refuel for Non-Stop Endurance Track Performance"
    ],
    overview: "Inspired by the legendary 1974 Hyundai Pony Coupe concept, the N Vision 74 is a mid-engine hydrogen hybrid supercar pushing the boundaries of zero-emission sustainable motorsport."
  }
];

if (typeof module !== 'undefined' && module.exports) {
  module.exports = { HYUNDAI_CARS };
}
