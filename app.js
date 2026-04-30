const products = [
  {
    id: "ps5",
    name: "PlayStation 5 Console",
    category: "Gaming",
    price: 499,
    rating: 4.9,
    featured: true,
    description: "Next-gen gaming console with ultra-fast SSD and ray tracing.",
    longDescription: "Experience lightning-fast loading, stunning 4K visuals, and immersive haptic feedback with the PlayStation 5. The custom SSD eliminates load times and opens new possibilities in game design.",
    image: "https://images.unsplash.com/photo-1607853202273-797f1c22a38e?auto=format&fit=crop&w=900&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1607853202273-797f1c22a38e?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1622297845775-5ff3fef71d13?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1606144042614-b2417e99c4e3?auto=format&fit=crop&w=900&q=80"
    ],
    specs: { CPU: "AMD Zen 2 8-core", GPU: "10.28 TFLOPS RDNA 2", Storage: "825GB SSD", Resolution: "Up to 8K" }
  },
  {
    id: "xbox",
    name: "Xbox Series X",
    category: "Gaming",
    price: 499,
    rating: 4.8,
    featured: true,
    description: "Microsoft's most powerful console with 12 teraflops of GPU power.",
    longDescription: "The Xbox Series X delivers 4K gaming at 60fps, with support for up to 120fps. Quick Resume lets you switch between multiple games in seconds.",
    image: "https://images.unsplash.com/photo-1621259182978-fbf93132d53d?auto=format&fit=crop&w=900&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1621259182978-fbf93132d53d?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1605901309584-818e25960a8f?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1612287230202-1ff1d85d1bdf?auto=format&fit=crop&w=900&q=80"
    ],
    specs: { CPU: "AMD Zen 2 8-core", GPU: "12 TFLOPS RDNA 2", Storage: "1TB NVMe SSD", Resolution: "Up to 8K" }
  },
  {
    id: "switch",
    name: "Nintendo Switch OLED",
    category: "Gaming",
    price: 349,
    rating: 4.9,
    featured: true,
    description: "Vibrant 7-inch OLED screen for gaming at home or on the go.",
    longDescription: "The Nintendo Switch OLED model features a vivid 7-inch OLED screen, a wide adjustable stand, and enhanced audio for an immersive gaming experience anywhere.",
    image: "https://images.unsplash.com/photo-1578303512597-81e6cc155b3e?auto=format&fit=crop&w=900&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1578303512597-81e6cc155b3e?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1585620385456-4759f9b5c7d9?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1612287230202-1ff1d85d1bdf?auto=format&fit=crop&w=900&q=80"
    ],
    specs: { Screen: "7-inch OLED", Battery: "4.5–9 hours", Storage: "64GB", Modes: "TV / Tabletop / Handheld" }
  },
  {
    id: "tv",
    name: "Samsung 65\" QLED 4K TV",
    category: "Electronics",
    price: 1299,
    rating: 4.8,
    featured: true,
    description: "Quantum dot display with brilliant color and smart TV features.",
    longDescription: "Samsung QLED technology delivers over a billion shades of color with Quantum HDR. Built-in Tizen OS gives you access to all major streaming platforms.",
    image: "https://images.unsplash.com/photo-1593359677879-a4bb92f829e1?auto=format&fit=crop&w=900&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1593359677879-a4bb92f829e1?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1461151304267-38535e780c79?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1571415060716-baff5f717c37?auto=format&fit=crop&w=900&q=80"
    ],
    specs: { Size: "65 inch", Resolution: "4K UHD", Panel: "QLED", HDR: "Quantum HDR 12x" }
  },
  {
    id: "airfryer",
    name: "Philips XXL Air Fryer",
    category: "Appliances",
    price: 249,
    rating: 4.7,
    featured: false,
    description: "7.3L capacity air fryer for crispy results with up to 90% less fat.",
    longDescription: "The Philips XXL Air Fryer uses Rapid Air technology to circulate hot air around food for a crispy finish without the oil. Perfect for families with its extra-large capacity.",
    image: "https://images.unsplash.com/photo-1648146956409-a5e7e5e5e5e5?auto=format&fit=crop&w=900&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1648146956409-a5e7e5e5e5e5?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1585515320310-259814833e62?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?auto=format&fit=crop&w=900&q=80"
    ],
    specs: { Capacity: "7.3L", Power: "2225W", Temperature: "80–200°C", Fat: "Up to 90% less" }
  },
  {
    id: "robot-vacuum",
    name: "Roborock S8 Pro Ultra",
    category: "Appliances",
    price: 899,
    rating: 4.9,
    featured: false,
    description: "Self-emptying robot vacuum and mop with 6000Pa suction.",
    longDescription: "The Roborock S8 Pro Ultra automatically empties its dustbin, refills its water tank, and cleans its mop pads — all without you lifting a finger. Intelligent obstacle avoidance keeps it running smoothly.",
    image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?auto=format&fit=crop&w=900&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1527515637462-cff94eecc1ac?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&w=900&q=80"
    ],
    specs: { Suction: "6000Pa", Battery: "180 min", Navigation: "LiDAR", Dustbin: "350ml" }
  },
  {
    id: "headset",
    name: "Sony WH-1000XM5",
    category: "Gaming",
    price: 399,
    rating: 4.9,
    featured: false,
    description: "Industry-leading noise cancellation with 30-hour battery life.",
    longDescription: "The WH-1000XM5 features eight microphones and two processors for best-in-class noise cancellation. Multipoint connection lets you pair with two devices simultaneously.",
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=900&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1484704849700-f032a568e944?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1546435770-a3e426bf472b?auto=format&fit=crop&w=900&q=80"
    ],
    specs: { Driver: "30mm", Battery: "30 hours", Bluetooth: "5.2", Weight: "250g" }
  },
  {
    id: "washer",
    name: "LG TurboWash 360 Washer",
    category: "Appliances",
    price: 1099,
    rating: 4.8,
    featured: false,
    description: "Front-load washer with TurboWash 360 for a full clean in 39 minutes.",
    longDescription: "LG TurboWash 360 uses five spray nozzles to saturate clothes faster, cutting wash time without sacrificing cleaning performance. AI DD technology reads fabric texture and weight to optimize washing.",
    image: "https://images.unsplash.com/photo-1626806787461-102c1bfaaea1?auto=format&fit=crop&w=900&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1626806787461-102c1bfaaea1?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1558618047-3c8c76ca7d13?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1582735689369-4fe89db7114c?auto=format&fit=crop&w=900&q=80"
    ],
    specs: { Capacity: "5.0 cu ft", Spin: "1300 RPM", Programs: "14 wash cycles", Energy: "Energy Star" }
  },
  {
    id: "gaming-chair",
    name: "Secretlab TITAN Evo",
    category: "Gaming",
    price: 549,
    rating: 4.8,
    featured: false,
    description: "Ergonomic gaming chair with magnetic memory foam lumbar support.",
    longDescription: "The Secretlab TITAN Evo features a 4-way L-ADAPT lumbar system, magnetic memory foam head pillow, and a multi-tilt mechanism for all-day comfort during long gaming sessions.",
    image: "https://images.unsplash.com/photo-1598550476439-6847785fcea6?auto=format&fit=crop&w=900&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1598550476439-6847785fcea6?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1593640408182-31c228b29976?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1616627547584-bf28cee262db?auto=format&fit=crop&w=900&q=80"
    ],
    specs: { Material: "SoftWeave Plus", Recline: "165°", Weight: "Up to 130kg", Armrests: "4D" }
  },
  {
    id: "gaming-monitor",
    name: "ASUS ROG Swift 27\" 240Hz",
    category: "Gaming",
    price: 699,
    rating: 4.9,
    featured: false,
    description: "27-inch QHD gaming monitor with 240Hz refresh rate and G-Sync.",
    longDescription: "The ASUS ROG Swift delivers ultra-smooth gameplay with a 240Hz refresh rate, 1ms response time, and NVIDIA G-Sync compatibility. Fast IPS panel ensures vivid colors at any angle.",
    image: "https://images.unsplash.com/photo-1527443224154-c4a573d5f5a8?auto=format&fit=crop&w=900&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1527443224154-c4a573d5f5a8?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1593640408182-31c228b29976?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1547082299-de196ea013d6?auto=format&fit=crop&w=900&q=80"
    ],
    specs: { Size: "27 inch", Resolution: "2560×1440", Refresh: "240Hz", Panel: "Fast IPS" }
  },
  {
    id: "laptop",
    name: "MacBook Pro 14\" M3 Pro",
    category: "Electronics",
    price: 1999,
    rating: 4.9,
    featured: true,
    description: "Apple M3 Pro chip with up to 18-hour battery life.",
    longDescription: "The MacBook Pro 14-inch with M3 Pro delivers exceptional performance for demanding workflows. The Liquid Retina XDR display with ProMotion technology makes every detail stunning.",
    image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=900&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1611186871348-b1ce696e52c9?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&w=900&q=80"
    ],
    specs: { Chip: "Apple M3 Pro", RAM: "18GB", Storage: "512GB SSD", Battery: "18 hours" }
  },
  {
    id: "smartphone",
    name: "Samsung Galaxy S24 Ultra",
    category: "Electronics",
    price: 1299,
    rating: 4.8,
    featured: false,
    description: "200MP camera with built-in S Pen and Galaxy AI features.",
    longDescription: "The Galaxy S24 Ultra combines a 200MP camera system, integrated S Pen, and powerful Galaxy AI tools for editing, translation, and productivity — all in a titanium frame.",
    image: "https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?auto=format&fit=crop&w=900&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1565849904461-04a58ad377e0?auto=format&fit=crop&w=900&q=80"
    ],
    specs: { Camera: "200MP", Display: "6.8\" Dynamic AMOLED", Battery: "5000mAh", Frame: "Titanium" }
  },
  {
    id: "speaker",
    name: "Sonos Era 300",
    category: "Electronics",
    price: 449,
    rating: 4.7,
    featured: false,
    description: "Spatial audio speaker with Dolby Atmos and room-filling sound.",
    longDescription: "The Sonos Era 300 is engineered for spatial audio, with six drivers and four amplifiers arranged to project sound in every direction. Works with Apple Music, Spotify, and more.",
    image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?auto=format&fit=crop&w=900&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1545454675-3531b543be5d?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?auto=format&fit=crop&w=900&q=80"
    ],
    specs: { Drivers: "6 drivers", Amplifiers: "4 Class-D", Audio: "Dolby Atmos", Connectivity: "Wi-Fi / Bluetooth" }
  },
  {
    id: "microwave",
    name: "Panasonic Inverter Microwave",
    category: "Appliances",
    price: 189,
    rating: 4.6,
    featured: false,
    description: "1250W inverter microwave with sensor cooking and turntable.",
    longDescription: "Panasonic's inverter technology delivers a continuous stream of power for even cooking and defrosting. Sensor cooking automatically adjusts time and power for perfect results.",
    image: "https://images.unsplash.com/photo-1574269909862-7e1d70bb8078?auto=format&fit=crop&w=900&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1574269909862-7e1d70bb8078?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1585515320310-259814833e62?auto=format&fit=crop&w=900&q=80"
    ],
    specs: { Power: "1250W", Capacity: "2.2 cu ft", Sensor: "Auto Sensor Cook", Controls: "Inverter" }
  },
  {
    id: "refrigerator",
    name: "LG InstaView French Door Fridge",
    category: "Appliances",
    price: 2499,
    rating: 4.8,
    featured: false,
    description: "Knock twice to see inside without opening the door.",
    longDescription: "The LG InstaView door-in-door refrigerator features a knock-to-see panel, craft ice maker, and linear compressor for quiet, efficient cooling. Smart ThinQ app lets you control it remotely.",
    image: "https://images.unsplash.com/photo-1584568694244-14fbdf83bd30?auto=format&fit=crop&w=900&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1584568694244-14fbdf83bd30?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1571175443880-49e1d25b2bc5?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?auto=format&fit=crop&w=900&q=80"
    ],
    specs: { Capacity: "26 cu ft", Doors: "French Door", Ice: "Craft Ice Maker", Smart: "ThinQ App" }
  },
  {
    id: "keyboard",
    name: "Keychron Q1 Pro Mechanical Keyboard",
    category: "Electronics",
    price: 199,
    rating: 4.8,
    featured: false,
    description: "Wireless QMK/VIA mechanical keyboard with aluminum body.",
    longDescription: "The Keychron Q1 Pro combines a premium CNC aluminum frame with wireless Bluetooth 5.1 and hot-swappable switches. Fully programmable via QMK/VIA for the ultimate typing experience.",
    image: "https://images.unsplash.com/photo-1587829741301-dc798b83add3?auto=format&fit=crop&w=900&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1587829741301-dc798b83add3?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1541140532154-b024d705b90a?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1618384887929-16ec33fab9ef?auto=format&fit=crop&w=900&q=80"
    ],
    specs: { Layout: "75%", Switches: "Hot-swappable", Connectivity: "Bluetooth 5.1 / USB-C", Body: "CNC Aluminum" }
  },
  {
    id: "webcam",
    name: "Logitech Brio 4K Webcam",
    category: "Electronics",
    price: 199,
    rating: 4.7,
    featured: false,
    description: "4K Ultra HD webcam with HDR and Windows Hello support.",
    longDescription: "The Logitech Brio delivers stunning 4K video with HDR for true-to-life color and detail. RightLight 3 technology adapts to any lighting condition, and Windows Hello facial recognition keeps your PC secure.",
    image: "https://images.unsplash.com/photo-1611532736597-de2d4265fba3?auto=format&fit=crop&w=900&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1611532736597-de2d4265fba3?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1593642632559-0c6d3fc62b89?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1587825140708-dfaf72ae4b04?auto=format&fit=crop&w=900&q=80"
    ],
    specs: { Resolution: "4K Ultra HD", FPS: "30fps @ 4K", FOV: "90°", Auth: "Windows Hello" }
  },
  {
    id: "gaming-mouse",
    name: "Razer DeathAdder V3 Pro",
    category: "Gaming",
    price: 159,
    rating: 4.8,
    featured: false,
    description: "Wireless ergonomic gaming mouse with 30K DPI optical sensor.",
    longDescription: "The Razer DeathAdder V3 Pro features the Focus Pro 30K optical sensor, HyperSpeed wireless technology, and an ultra-lightweight 64g design for competitive gaming without compromise.",
    image: "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?auto=format&fit=crop&w=900&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1563297007-0686b7003af7?auto=format&fit=crop&w=900&q=80"
    ],
    specs: { Sensor: "Focus Pro 30K", Weight: "64g", Battery: "90 hours", Wireless: "HyperSpeed" }
  },
  {
    id: "gaming-headset",
    name: "SteelSeries Arctis Nova Pro",
    category: "Gaming",
    price: 349,
    rating: 4.8,
    featured: false,
    description: "Premium wireless gaming headset with active noise cancellation.",
    longDescription: "The Arctis Nova Pro features dual-wireless technology, active noise cancellation, and a hot-swap battery system so you never run out of power mid-game.",
    image: "https://images.unsplash.com/photo-1599669454699-248893623440?auto=format&fit=crop&w=900&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1599669454699-248893623440?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1484704849700-f032a568e944?auto=format&fit=crop&w=900&q=80"
    ],
    specs: { Driver: "40mm", Battery: "22 hrs + hot-swap", ANC: "Active Noise Cancellation", Wireless: "2.4GHz + Bluetooth" }
  },
  {
    id: "vr-headset",
    name: "Meta Quest 3",
    category: "Gaming",
    price: 499,
    rating: 4.8,
    featured: true,
    description: "Mixed reality headset with full-color passthrough and Snapdragon XR2 Gen 2.",
    longDescription: "The Meta Quest 3 delivers the thinnest and most powerful Quest yet, with full-color mixed reality passthrough, a 40% slimmer optic profile, and the Snapdragon XR2 Gen 2 chip for stunning visuals.",
    image: "https://images.unsplash.com/photo-1622979135225-d2ba269cf1ac?auto=format&fit=crop&w=900&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1622979135225-d2ba269cf1ac?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1593508512255-86ab42a8e620?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1617802690992-15d93263d3a9?auto=format&fit=crop&w=900&q=80"
    ],
    specs: { Chip: "Snapdragon XR2 Gen 2", Storage: "128GB", Display: "2064×2208 per eye", Battery: "2–3 hours" }
  },
  {
    id: "iphone",
    name: "iPhone 15 Pro Max",
    category: "Electronics",
    price: 1199,
    rating: 4.9,
    featured: true,
    description: "Titanium design with A17 Pro chip and 5x optical zoom camera.",
    longDescription: "The iPhone 15 Pro Max features a titanium frame, the A17 Pro chip with a 6-core GPU, and a 5x tetraprism optical zoom. USB 3 speeds and Action Button make it the most capable iPhone ever.",
    image: "https://images.unsplash.com/photo-1695048133142-1a20484d2569?auto=format&fit=crop&w=900&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1695048133142-1a20484d2569?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1510557880182-3d4d3cba35a5?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1592750475338-74b7b21085ab?auto=format&fit=crop&w=900&q=80"
    ],
    specs: { Chip: "A17 Pro", Camera: "48MP + 5x zoom", Display: "6.7\" Super Retina XDR", Frame: "Titanium" }
  },
  {
    id: "tablet",
    name: "iPad Pro 12.9\" M2",
    category: "Electronics",
    price: 1099,
    rating: 4.8,
    featured: false,
    description: "Liquid Retina XDR display with M2 chip and Apple Pencil support.",
    longDescription: "The iPad Pro with M2 chip delivers desktop-class performance in an impossibly thin design. The Liquid Retina XDR display with ProMotion makes every interaction feel incredibly responsive.",
    image: "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?auto=format&fit=crop&w=900&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1561154464-82e9adf32764?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1589739900243-4b52cd9b104e?auto=format&fit=crop&w=900&q=80"
    ],
    specs: { Chip: "Apple M2", Display: "12.9\" Liquid Retina XDR", Storage: "256GB", Pencil: "Apple Pencil 2nd gen" }
  },
  {
    id: "smartwatch",
    name: "Apple Watch Ultra 2",
    category: "Electronics",
    price: 799,
    rating: 4.9,
    featured: false,
    description: "Rugged titanium smartwatch with 60-hour battery and precision GPS.",
    longDescription: "Apple Watch Ultra 2 is built for extreme environments with a 49mm titanium case, sapphire crystal display, and the brightest Apple Watch display ever at 3000 nits. Dual-frequency GPS ensures pinpoint accuracy.",
    image: "https://images.unsplash.com/photo-1434493789847-2f02dc6ca35d?auto=format&fit=crop&w=900&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1434493789847-2f02dc6ca35d?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1546868871-7041f2a55e12?auto=format&fit=crop&w=900&q=80"
    ],
    specs: { Case: "49mm Titanium", Battery: "60 hours", GPS: "Dual-frequency L1/L5", Display: "3000 nits" }
  },
  {
    id: "coffee-maker",
    name: "De'Longhi La Specialista",
    category: "Appliances",
    price: 799,
    rating: 4.8,
    featured: false,
    description: "Barista-level espresso machine with built-in grinder and steam wand.",
    longDescription: "The De'Longhi La Specialista Arte features a built-in conical burr grinder, sensor grinding technology, and a professional steam wand for café-quality espresso at home.",
    image: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=900&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=900&q=80"
    ],
    specs: { Pressure: "15 bar", Grinder: "Built-in conical burr", Steam: "Professional wand", Tank: "2L" }
  },
  {
    id: "blender",
    name: "Vitamix A3500 Ascent",
    category: "Appliances",
    price: 649,
    rating: 4.9,
    featured: false,
    description: "Smart blender with 5 program settings and self-cleaning in 60 seconds.",
    longDescription: "The Vitamix A3500 features a 2.2HP motor, wireless connectivity, and built-in timer. Five program settings handle smoothies, hot soups, dips, and frozen desserts with one touch.",
    image: "https://images.unsplash.com/photo-1570197788417-0e82375c9371?auto=format&fit=crop&w=900&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1570197788417-0e82375c9371?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1585515320310-259814833e62?auto=format&fit=crop&w=900&q=80"
    ],
    specs: { Motor: "2.2HP", Programs: "5 presets", Container: "64oz", Cleaning: "Self-clean 60s" }
  },
  {
    id: "air-purifier",
    name: "Dyson Purifier Cool TP09",
    category: "Appliances",
    price: 749,
    rating: 4.7,
    featured: false,
    description: "HEPA + activated carbon air purifier and fan with real-time air quality display.",
    longDescription: "The Dyson Purifier Cool automatically senses, captures, and traps 99.97% of particles as small as 0.3 microns. The LCD screen shows real-time air quality data and the fan projects purified air across the room.",
    image: "https://images.unsplash.com/photo-1585771724684-38269d6639fd?auto=format&fit=crop&w=900&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1585771724684-38269d6639fd?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1527515637462-cff94eecc1ac?auto=format&fit=crop&w=900&q=80"
    ],
    specs: { Filter: "HEPA H13 + Carbon", Coverage: "800 sq ft", Noise: "As low as 43dB", Smart: "Dyson Link App" }
  }
];

const addons = [
  { id: "controller", name: "Extra Wireless Controller", price: 69, image: "https://images.unsplash.com/photo-1592840496694-26d035b52b48?auto=format&fit=crop&w=300&q=80" },
  { id: "hdmi", name: "Premium HDMI 2.1 Cable", price: 29, image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?auto=format&fit=crop&w=300&q=80" }
];

const money = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" });
const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => Array.from(root.querySelectorAll(selector));
const geminiHistory = [];

function escapeHTML(value) {
  return value.replace(/[&<>"']/g, (char) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#039;"
  }[char]));
}

function getCart() {
  return JSON.parse(localStorage.getItem("hints-cart") || "[]");
}

function setCart(cart) {
  localStorage.setItem("hints-cart", JSON.stringify(cart));
  updateCartCount();
}

function updateCartCount() {
  const count = getCart().reduce((sum, item) => sum + item.qty, 0);
  $$(".cart-count").forEach((node) => { node.textContent = count; });
}

function addToCart(id, qty = 1) {
  const product = [...products, ...addons, { id: "care", name: "Diamond Care Warranty", price: 24.99, image: "" }].find((item) => item.id === id);
  if (!product) return;
  const cart = getCart();
  const existing = cart.find((item) => item.id === id);
  if (existing) existing.qty += qty;
  else cart.push({ id, qty, name: product.name, price: product.price, image: product.image });
  setCart(cart);
  toast(`${product.name} added to cart`);
}

function removeFromCart(id) {
  setCart(getCart().filter((item) => item.id !== id));
  renderCheckout();
}

function toast(message) {
  const node = document.createElement("div");
  node.className = "toast";
  node.textContent = message;
  Object.assign(node.style, {
    position: "fixed",
    left: "50%",
    bottom: "28px",
    zIndex: 200,
    transform: "translateX(-50%)",
    background: "var(--primary)",
    color: "white",
    padding: "12px 16px",
    borderRadius: "8px",
    boxShadow: "var(--shadow)",
    fontWeight: 800
  });
  document.body.appendChild(node);
  setTimeout(() => node.remove(), 1800);
}

function productCard(product, compact = false) {
  return `
    <article class="product-card">
      <div class="product-media">
        <a href="product.html?id=${product.id}"><img src="${product.image}" alt="${product.name}"></a>
        <button class="icon-button wishlist" data-wishlist="${product.id}" aria-label="Save ${product.name}"><span class="material-symbols-outlined">favorite</span></button>
      </div>
      <div class="product-body">
        <span class="category">${product.category}</span>
        <h3>${product.name}</h3>
        <p class="muted">${compact ? product.description.slice(0, 60) + "." : product.description}</p>
        <div class="product-meta">
          <strong>${money.format(product.price)}</strong>
          <span><span class="stars">Rating</span> ${product.rating}</span>
        </div>
        <div class="product-actions">
          <button class="button primary" data-add-cart="${product.id}">Add to Cart</button>
          <button class="icon-button" data-quick="${product.id}" aria-label="Quick view"><span class="material-symbols-outlined">visibility</span></button>
        </div>
      </div>
    </article>
  `;
}

function bindProductActions(root = document) {
  $$("[data-add-cart]", root).forEach((button) => {
    button.addEventListener("click", () => addToCart(button.dataset.addCart));
  });
  $$("[data-wishlist]", root).forEach((button) => {
    button.addEventListener("click", () => {
      button.classList.toggle("active");
      button.querySelector(".material-symbols-outlined").style.fontVariationSettings = button.classList.contains("active")
        ? "'FILL' 1, 'wght' 450, 'GRAD' 0, 'opsz' 24"
        : "'FILL' 0, 'wght' 450, 'GRAD' 0, 'opsz' 24";
    });
  });
  $$("[data-quick]", root).forEach((button) => button.addEventListener("click", () => openQuickView(button.dataset.quick)));
}

function renderFeatured() {
  const target = $("[data-featured-products]");
  if (!target) return;
  target.innerHTML = products.filter((product) => product.featured).map((product) => productCard(product, true)).join("");
  bindProductActions(target);
}

function renderCatalog() {
  const grid = $("[data-product-grid]");
  if (!grid) return;
  const params = new URLSearchParams(location.search);
  const categoryFromUrl = params.get("category");
  if (categoryFromUrl) {
    $$("[data-category-filter]").forEach((input) => { input.checked = input.value === categoryFromUrl; });
  }

  const search = ($("[data-catalog-search]")?.value || "").trim().toLowerCase();
  const selectedCategories = $$("[data-category-filter]:checked").map((input) => input.value);
  const maxPrice = Number($("[data-price-filter]")?.value || 2500);
  const minRating = Number($("[data-rating-filter]:checked")?.value || 0);
  const sort = $("[data-sort-products]")?.value || "recommended";
  const priceLabel = $("[data-price-label]");
  if (priceLabel) priceLabel.textContent = money.format(maxPrice);

  let filtered = products.filter((product) => {
    const matchesSearch = [product.name, product.category, product.description].join(" ").toLowerCase().includes(search);
    const matchesCategory = selectedCategories.length === 0 || selectedCategories.includes(product.category);
    return matchesSearch && matchesCategory && product.price <= maxPrice && product.rating >= minRating;
  });

  filtered.sort((a, b) => {
    if (sort === "price-asc") return a.price - b.price;
    if (sort === "price-desc") return b.price - a.price;
    if (sort === "rating-desc") return b.rating - a.rating;
    return Number(b.featured) - Number(a.featured) || b.rating - a.rating;
  });

  grid.innerHTML = filtered.map((product) => productCard(product)).join("");
  const count = $("[data-result-count]");
  if (count) count.textContent = filtered.length;
  const empty = $("[data-empty-state]");
  if (empty) empty.hidden = filtered.length > 0;
  bindProductActions(grid);
}

function openQuickView(id) {
  const dialog = $("[data-quick-view]");
  const content = $("[data-quick-view-content]");
  const product = products.find((item) => item.id === id);
  if (!dialog || !content || !product) return;
  content.innerHTML = `
    <div class="quick-view-layout">
      <img src="${product.image}" alt="${product.name}">
      <div>
        <p class="eyebrow">${product.category}</p>
        <h2>${product.name}</h2>
        <p class="price">${money.format(product.price)}</p>
        <p class="muted">${product.description}</p>
        <p><span class="stars">Rating</span> ${product.rating}</p>
        <div class="button-row">
          <button class="button accent" data-add-cart="${product.id}">Add to Cart</button>
          <a class="button primary" href="product.html?id=${product.id}">View Details</a>
        </div>
      </div>
    </div>
  `;
  bindProductActions(content);
  dialog.showModal();
}

function renderDetail() {
  const detail = $("[data-product-detail]");
  if (!detail) return;
  const id = new URLSearchParams(location.search).get("id") || "headphones";
  const product = products.find((item) => item.id === id) || products[0];
  document.title = `${product.name} | Hints`;
  $("[data-detail-crumb]").textContent = product.name;
  $("[data-detail-category]").textContent = product.category;
  $("[data-detail-name]").textContent = product.name;
  $("[data-detail-rating]").textContent = `${product.rating} (${Math.round(product.rating * 26)} reviews)`;
  $("[data-detail-price]").textContent = money.format(product.price);
  $("[data-detail-description]").textContent = product.description;
  $("[data-long-description]").textContent = product.longDescription;
  const mainImage = $("[data-main-image]");
  mainImage.src = product.gallery[0];
  mainImage.alt = product.name;
  $("[data-thumbs]").innerHTML = product.gallery.map((src, index) => `<button class="${index === 0 ? "active" : ""}" data-thumb="${src}"><img src="${src}" alt="${product.name} view ${index + 1}"></button>`).join("");
  $("[data-spec-list]").innerHTML = Object.entries(product.specs).map(([key, value]) => `<div><dt>${key}</dt><dd>${value}</dd></div>`).join("");
  $("[data-addons]").innerHTML = addons.map((addon) => `
    <div class="addon">
      <img src="${addon.image}" alt="${addon.name}">
      <div><strong>${addon.name}</strong><span>${money.format(addon.price)}</span></div>
      <button class="icon-button" data-add-cart="${addon.id}" aria-label="Add ${addon.name}"><span class="material-symbols-outlined">add_circle</span></button>
    </div>
  `).join("");

  $$("[data-thumb]").forEach((button) => {
    button.addEventListener("click", () => {
      $$("[data-thumb]").forEach((item) => item.classList.remove("active"));
      button.classList.add("active");
      mainImage.src = button.dataset.thumb;
    });
  });

  let qty = 1;
  const qtyOut = $("[data-qty]");
  $("[data-inc]").addEventListener("click", () => { qty = Math.min(9, qty + 1); qtyOut.textContent = qty; });
  $("[data-dec]").addEventListener("click", () => { qty = Math.max(1, qty - 1); qtyOut.textContent = qty; });
  $("[data-detail-add]").addEventListener("click", () => addToCart(product.id, qty));
  $$(".swatch").forEach((button) => button.addEventListener("click", () => {
    $$(".swatch").forEach((swatch) => swatch.classList.remove("active"));
    button.classList.add("active");
  }));
  bindTabs();
  bindProductActions(detail);
}

function bindTabs() {
  const tabs = $("[data-tabs]");
  if (!tabs) return;
  $$("[data-tab]", tabs).forEach((button) => {
    button.addEventListener("click", () => {
      $$("[data-tab]", tabs).forEach((tab) => tab.classList.remove("active"));
      $$("[data-panel]", tabs).forEach((panel) => { panel.hidden = panel.dataset.panel !== button.dataset.tab; });
      button.classList.add("active");
    });
  });
}

function renderAssistant() {
  const target = $("[data-chat-products]");
  if (!target) return;
  const homeProducts = products.filter((item) => item.category === "Gaming").slice(0, 3);
  target.innerHTML = homeProducts.map((product) => productCard(product, true)).join("");
  bindProductActions(target);
}

function matchedProductsForPrompt(prompt) {
  const lower = prompt.toLowerCase();
  if (lower.includes("gaming") || lower.includes("game") || lower.includes("console")) return products.filter((item) => item.category === "Gaming");
  if (lower.includes("appliance") || lower.includes("home") || lower.includes("kitchen")) return products.filter((item) => item.category === "Appliances");
  if (lower.includes("under") || lower.includes("300")) return products.filter((item) => item.price <= 300);
  if (lower.includes("gift")) return products.filter((item) => item.rating >= 4.8).slice(0, 4);
  const terms = lower.split(/\s+/).filter((term) => term.length > 2);
  const scored = products
    .map((product) => {
      const haystack = [product.name, product.category, product.description].join(" ").toLowerCase();
      return { product, score: terms.filter((term) => haystack.includes(term)).length };
    })
    .filter((item) => item.score > 0)
    .sort((a, b) => b.score - a.score)
    .map((item) => item.product);
  return scored.length ? scored : products.filter((item) => item.featured);
}

async function callGemini(prompt, matches) {
  const response = await fetch("/api/gemini", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      prompt,
      history: geminiHistory,
      catalog: products,
      matches
    })
  });

  if (!response.ok) {
    const detail = await response.text();
    throw new Error(`Gemini proxy error ${response.status}: ${detail}`);
  }

  const data = await response.json();
  const text = data.text?.trim();
  if (!text) throw new Error("Gemini did not return text");
  geminiHistory.push({ role: "user", parts: [{ text: prompt }] });
  geminiHistory.push({ role: "model", parts: [{ text }] });
  return text;
}

async function assistantReply(prompt, root = document) {
  const messages = $("[data-messages]", root);
  const matches = matchedProductsForPrompt(prompt);
  const block = document.createElement("div");
  block.className = "chat-products";
  block.innerHTML = matches.slice(0, 4).map((product) => productCard(product, true)).join("");
  messages.insertAdjacentHTML("beforeend", `<div class="message user">${escapeHTML(prompt)}</div>`);
  const pending = document.createElement("div");
  pending.className = "message bot";
  pending.textContent = "กำลังถาม Gemini และจัดตัวเลือกสินค้าให้...";
  messages.appendChild(pending);
  messages.scrollTop = messages.scrollHeight;

  try {
    pending.textContent = await callGemini(prompt, matches);
  } catch (error) {
    console.error(error);
    pending.textContent = `ตอนนี้เรียก Gemini ไม่สำเร็จ เลยใช้คำแนะนำจาก catalog แทน: พบ ${matches.length} รายการที่เข้ากับคำขอนี้`;
  }

  messages.appendChild(block);
  bindProductActions(block);
  messages.scrollTop = messages.scrollHeight;
}

function bindAssistant(root = document) {
  const form = $("[data-chat-form]", root);
  if (!form) return;
  const input = $("[data-chat-input]", root);
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const prompt = input.value.trim();
    if (!prompt) return;
    assistantReply(prompt, root);
    input.value = "";
    input.style.height = "auto";
  });
  // auto-resize textarea
  input?.addEventListener("input", () => {
    input.style.height = "auto";
    input.style.height = Math.min(input.scrollHeight, 120) + "px";
  });
  $$("[data-prompt]", root).forEach((button) => button.addEventListener("click", () => {
    assistantReply(button.dataset.prompt, root);
  }));
  $("[data-new-chat]", root)?.addEventListener("click", () => {
    $("[data-messages]", root).innerHTML = `<div class="message bot">สวัสดี! บอกงบ หมวดหมู่ หรือสิ่งที่ต้องการ แล้วฉันจะแนะนำสินค้าให้เลย 🛍️</div>`;
    input?.focus();
  });
}

function renderCheckout() {
  const target = $("[data-summary-items]");
  if (!target) return;
  let cart = getCart();
  if (cart.length === 0) {
    const starterItems = ["ps5", "switch"].map((id) => {
      const product = products.find((item) => item.id === id);
      return { id, qty: 1, name: product.name, price: product.price, image: product.image };
    });
    setCart(starterItems);
    cart = getCart();
  }
  target.innerHTML = cart.map((item) => `
    <div class="summary-item">
      ${item.image ? `<img src="${item.image}" alt="${item.name}">` : `<div></div>`}
      <div><strong>${item.name}</strong><span>Qty ${item.qty}</span></div>
      <div><strong>${money.format(item.price * item.qty)}</strong><button type="button" data-remove="${item.id}">Remove</button></div>
    </div>
  `).join("");
  $$("[data-remove]", target).forEach((button) => button.addEventListener("click", () => removeFromCart(button.dataset.remove)));
  updateTotals();
}

function updateTotals() {
  const totals = $("[data-totals]");
  if (!totals) return;
  const subtotal = getCart().reduce((sum, item) => sum + item.price * item.qty, 0);
  const delivery = Number($("[data-delivery]:checked")?.value || 0);
  const promo = localStorage.getItem("hints-promo") === "HINTS10" ? subtotal * 0.1 : 0;
  const tax = (subtotal - promo) * 0.085;
  const total = subtotal - promo + delivery + tax;
  totals.innerHTML = `
    <div><span>Subtotal</span><strong>${money.format(subtotal)}</strong></div>
    <div><span>Shipping</span><strong>${delivery ? money.format(delivery) : "Free"}</strong></div>
    <div><span>Promo</span><strong>-${money.format(promo)}</strong></div>
    <div><span>Estimated Tax</span><strong>${money.format(tax)}</strong></div>
    <div class="grand"><span>Total</span><strong>${money.format(total)}</strong></div>
  `;
}

function bindCheckout() {
  const form = $("[data-checkout-form]");
  if (!form) return;
  $$("[data-delivery]").forEach((radio) => {
    radio.addEventListener("change", () => {
      $$(".choice-card").forEach((card) => card.classList.toggle("active", card.contains(radio) && radio.checked));
      updateTotals();
    });
  });
  $$("[data-payment]").forEach((button) => {
    button.addEventListener("click", () => {
      $$("[data-payment]").forEach((tab) => tab.classList.remove("active"));
      button.classList.add("active");
      const isWallet = button.dataset.payment === "wallet";
      $("[data-card-fields]").hidden = isWallet;
      $("[data-wallet-note]").hidden = !isWallet;
      $$("[data-card-fields] input").forEach((input) => { input.required = !isWallet; });
    });
  });
  $("[data-apply-promo]")?.addEventListener("click", () => {
    const input = $("[data-promo-code]");
    if (input.value.trim().toUpperCase() === "HINTS10") {
      localStorage.setItem("hints-promo", "HINTS10");
      toast("Promo HINTS10 applied");
    } else {
      localStorage.removeItem("hints-promo");
      toast("Promo code not found");
    }
    updateTotals();
  });
  $("[data-add-care]")?.addEventListener("click", () => {
    addToCart("care", 1);
    renderCheckout();
  });
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!form.reportValidity()) return;
    localStorage.removeItem("hints-cart");
    updateCartCount();
    $("[data-order-dialog]").showModal();
  });
}

function bindGlobalSearch() {
  const panel = $("[data-search-panel]");
  if (!panel) return;
  $$("[data-open-search]").forEach((button) => button.addEventListener("click", () => {
    panel.classList.add("open");
    panel.setAttribute("aria-hidden", "false");
    $("[data-global-search]", panel).focus();
  }));
  $$("[data-close-search]").forEach((button) => button.addEventListener("click", () => {
    panel.classList.remove("open");
    panel.setAttribute("aria-hidden", "true");
  }));
  panel.addEventListener("click", (event) => {
    if (event.target === panel) panel.classList.remove("open");
  });
  const input = $("[data-global-search]", panel);
  const results = $("[data-search-results]", panel);
  input?.addEventListener("input", () => {
    const term = input.value.trim().toLowerCase();
    const matches = term ? products.filter((product) => [product.name, product.category, product.description].join(" ").toLowerCase().includes(term)).slice(0, 5) : [];
    results.innerHTML = matches.map((product) => `
      <a class="search-result" href="product.html?id=${product.id}">
        <img src="${product.image}" alt="${product.name}">
        <div><strong>${product.name}</strong><div class="muted">${product.category}</div></div>
        <strong>${money.format(product.price)}</strong>
      </a>
    `).join("") || (term ? `<p class="muted">No results found.</p>` : "");
  });
}

function bindTheme() {
  const stored = localStorage.getItem("hints-theme");
  if (stored) document.documentElement.dataset.theme = stored;
  $$("[data-toggle-theme]").forEach((button) => button.addEventListener("click", () => {
    const next = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    localStorage.setItem("hints-theme", next);
  }));
}

function bindForms() {
  $("[data-newsletter]")?.addEventListener("submit", (event) => {
    event.preventDefault();
    event.currentTarget.reset();
    toast("Subscription saved");
  });
}

function initCatalogBindings() {
  ["input", "change"].forEach((eventName) => {
    $$("[data-catalog-search], [data-category-filter], [data-price-filter], [data-rating-filter], [data-sort-products]").forEach((node) => node.addEventListener(eventName, renderCatalog));
  });
  $("[data-clear-filters]")?.addEventListener("click", () => {
    $$("[data-category-filter]").forEach((input) => { input.checked = false; });
    $("[data-catalog-search]").value = "";
    $("[data-price-filter]").value = 2500;
    $("[data-rating-filter][value='0']").checked = true;
    renderCatalog();
  });
}

document.addEventListener("DOMContentLoaded", () => {
  bindTheme();
  updateCartCount();
  renderFeatured();
  renderCatalog();
  initCatalogBindings();
  renderDetail();
  renderAssistant();
  bindAssistant();
  renderCheckout();
  bindCheckout();
  bindGlobalSearch();
  bindForms();
  $("[data-close-quick-view]")?.addEventListener("click", () => $("[data-quick-view]").close());
  bindChatPopup();
});

function bindChatPopup() {
  const fab = $("[data-open-assistant]");
  if (!fab) return;

  const popup = document.createElement("div");
  popup.className = "chat-popup";
  popup.hidden = true;
  popup.innerHTML = `
    <div class="chat-header">
      <div class="bot-avatar"><span class="material-symbols-outlined">smart_toy</span></div>
      <div style="flex:1">
        <strong style="font-size:15px;color:var(--primary)">Hints Assistant</strong>
        <p style="margin:2px 0 0;font-size:12px;color:var(--muted)"><span style="display:inline-block;width:7px;height:7px;border-radius:999px;background:#1fc16b;margin-right:5px;vertical-align:middle"></span>Online</p>
      </div>
      <button class="icon-button" data-new-chat title="New Chat" aria-label="New Chat"><span class="material-symbols-outlined">add_comment</span></button>
      <button class="icon-button close-popup" aria-label="Close"><span class="material-symbols-outlined">close</span></button>
    </div>
    <div class="messages" data-messages>
      <div class="message bot">สวัสดี! บอกงบ หมวดหมู่ หรือสิ่งที่ต้องการ แล้วฉันจะแนะนำสินค้าให้เลย 🛍️</div>
    </div>
    <div class="quick-prompts">
      <button data-prompt="gaming setup under 500"><span class="material-symbols-outlined">sports_esports</span> Gaming</button>
      <button data-prompt="best electronics picks"><span class="material-symbols-outlined">devices</span> Electronics</button>
      <button data-prompt="home appliances under 800"><span class="material-symbols-outlined">home</span> Appliances</button>
      <button data-prompt="gift ideas under 300"><span class="material-symbols-outlined">card_giftcard</span> Gifts</button>
    </div>
    <form class="chat-input" data-chat-form>
      <textarea rows="1" placeholder="ถามอะไรก็ได้..." data-chat-input></textarea>
      <button type="submit" class="icon-button send" aria-label="Send"><span class="material-symbols-outlined">send</span></button>
    </form>
  `;
  document.body.appendChild(popup);

  fab.addEventListener("click", () => {
    popup.hidden = !popup.hidden;
    if (!popup.hidden) $("[data-chat-input]", popup).focus();
  });
  $(".close-popup", popup).addEventListener("click", () => { popup.hidden = true; });
  bindAssistant(popup);
}
