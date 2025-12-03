/* ================================
    DATABASE PRODUK (500 PRODUK BARU)
    Produk dikelompokkan: [hewan] -> [kategori: 1=Makanan, 2=Aksesori, 3=Perawatan, 4=Kesehatan]
================================ */

const categoryProducts = {
    kucing: {
        "1": [ // Makanan
            "1. Pawfect Tuna Delight (1kg) — 55.000",
            "2. Kitten Growth Formula (Wet Food) — 12.000",
            "41. Salmon Feast Pouch (Grain-Free) — 15.000",
            "42. Hairball Control Dry Food (500g) — 45.000",
            "81. Exotic Chicken Morsels (2kg) — 120.000",
            "109. Renal Care Specialized Diet (400g) — 85.000",
            "110. Kitten Milk Replacer (KMR) — 70.000",
            "147. Mother & Babycat Mousse — 14.000",
            "162. Urinary Health Dry Kibble (1.5kg) — 130.000",
            "187. Weight Management Kibble (2kg) — 115.000",
            "201. Senior Dental Health Kibble (1kg) — 90.000",
            "202. Ocean Fish Recipe in Gravy (Pouch) — 12.500",
            "241. Hairball & Skin Salmon Oil (250ml) — 120.000",
            "242. Tuna & Sayuran (400g Can) — 22.000",
            "281. Diabetic Management Dry Food (1.5kg) — 150.000",
            "282. Lamb & Rice Hairball Control — 70.000",
            "321. Gastrointestinal Low-Fat (Wet) — 25.000",
            "341. Senior Low Calorie Dry Food (1kg) — 95.000",
            "356. High Protein Muscle Builder (Wet) — 18.000",
            "371. Digestive Health Dry Kibble (2kg) — 120.000",
            "386. Seafood Mix Pate (12 Pack Cans) — 150.000",
            "401. Chicken Formula for Sensitive Stomach — 80.000",
            "402. Tuna Flakes in Broth (Treat) — 10.000",
            "441. Sensitive Skin & Coat Dry Food (1.5kg) — 140.000",
            "457. Limited Ingredient Diet Chicken (Dry) — 150.000",
            "477. Hairball Control Treats (Salmon) — 40.000",
            "492. Urinary Tract Support Wet Food — 20.000"
        ],
        "2": [ // Aksesori
            "3. Premium Cat Tree Tower (150cm) — 450.000",
            "4. Cozy Pet Bed 'Purrfect Dream' — 95.000",
            "43. Automatic Laser Pointer Toy — 85.000",
            "44. Odor-Lock Litter Box — 150.000",
            "91. Window Mounted Hammock — 110.000",
            "111. Heated Cat Mat for Winter — 150.000",
            "112. Interactive Treat Ball Toy — 45.000",
            "142. Multi-Level Scratching Post — 250.000",
            "152. Cat Tunnel with Peep Hole — 70.000",
            "167. Automatic Feeder with Timer — 220.000",
            "177. Smart Self-Cleaning Litter Box — 1.500.000",
            "197. Cozy Cube Hideaway — 90.000",
            "203. Litter Scoop Metal Deluxe — 45.000",
            "204. Catnip Infused Mouse Toy (3 Pack) — 30.000",
            "243. GPS Collar Tracker (Mini) — 380.000",
            "244. Faux Fur Tunnel Bed — 140.000",
            "283. Tunnel with Ball Toy Hanging — 65.000",
            "284. Microchip Cat Flap Door — 850.000",
            "331. Automatic Water Fountain (2L) — 180.000",
            "351. Wall Mounted Shelf & Perch — 280.000",
            "381. Window Bird Feeder View — 55.000",
            "391. Feather Wand Toy Set (5 pcs) — 40.000",
            "403. Cardboard Scratch Pad Refill — 25.000",
            "404. Calming Bed Round Fluffy — 110.000",
            "442. Sisal Rope Scratch Mat — 60.000",
            "462. Self-Grooming Corner Brush — 45.000",
            "482. Interactive Ball Track Toy — 50.000",
            "497. Wall Corner Scratching Post — 80.000"
        ],
        "3": [ // Perawatan
            "5. Anti-Flea & Tick Shampoo — 45.000",
            "6. Pet Grooming Glove — 30.000",
            "45. Tear Stain Remover Wipes — 55.000",
            "46. Nail Clipper with Safety Guard — 25.000",
            "86. Anti-Dandruff Leave-in Foam — 65.000",
            "113. Waterless Foaming Shampoo — 55.000",
            "114. Self-Cleaning Slicker Brush — 80.000",
            "157. Anti-Itch Skin Relief Spray — 60.000",
            "172. Double-Sided Dematting Comb — 75.000",
            "192. Ear Cleaner Solution Gentle Formula — 40.000",
            "205. Dry Shampoo for Sensitive Skin — 60.000",
            "206. Paw Pad Moisturizer Balm — 35.000",
            "245. Cat Wipes Deodorizing (100 pcs) — 55.000",
            "246. Shedding Control Shampoo — 75.000",
            "285. Cat Toothbrush Kit 3-in-1 — 30.000",
            "286. Natural Odor Absorber Granules — 40.000",
            "326. Long-Hair Dematting Spray — 70.000",
            "346. Skin soothing Hot Spot Spray — 80.000",
            "361. Nail Scraper Pad — 35.000",
            "376. Dental Spray Freshener — 50.000",
            "405. Anti-Dandruff Leave-In Serum — 70.000",
            "406. Grooming Bag for Difficult Cats — 150.000",
            "447. Litter Box Deodorizer Spray — 50.000",
            "467. Cat Condenser Brush (Fine Hair) — 75.000",
            "487. Shedding Blade Rake — 65.000"
        ],
        "4": [ // Kesehatan
            "7. Vitality Multi-Vitamin Drops — 60.000",
            "8. Hairball Control Paste — 75.000",
            "47. Immune Booster Chews — 80.000",
            "48. Stress Relief Calming Diffuser — 120.000",
            "96. Urinary Tract Support Powder — 95.000",
            "115. Kidney Support Supplement — 110.000",
            "116. Feline Probiotic Powder — 65.000",
            "182. Calming Treats with Valerian Root — 70.000",
            "207. Urinary Acidifier Supplement — 75.000",
            "208. Anti-Stress Drops for Travel — 85.000",
            "247. Omega-3 EPA/DHA Supplement — 100.000",
            "248. Appetite Stimulant Gel — 95.000",
            "287. Senior Care Multi-Vitamin Chews — 110.000",
            "288. Immunity Support L-Lysine Powder — 90.000",
            "336. Oral Care Water Additive — 60.000",
            "366. Multivitamin for Kittens (Liquid) — 75.000",
            "396. Skin Fungus Ointment — 65.000",
            "407. Joint Care Glucosamine Liquid — 105.000",
            "408. Hairball Soft Chews — 60.000",
            "452. Joint Support & Pain Relief Chews — 120.000",
            "472. Urinary pH Test Strips — 80.000"
        ]
    },

    anjing: {
        "1": [ // Makanan
            "9. Mighty Dog Beef & Rice (3kg) — 180.000",
            "10. Puppy Energy Bites (Snack) — 40.000",
            "49. Small Breed Chicken Formula (1kg) — 65.000",
            "50. Training Reward Soft Treats (200g) — 35.000",
            "87. Large Breed Puppy Food (5kg) — 280.000",
            "101. Senior Weight Control Formula (3kg) — 175.000",
            "102. Grain-Free Lamb Recipe (Wet) — 18.000",
            "151. Hypoallergenic Duck Formula (2kg) — 160.000",
            "176. Value Pack Bone Broth Topper — 80.000",
            "191. Freeze-Dried Raw Meal Mix-in — 120.000",
            "209. Performance Dog Food High Energy (4kg) — 250.000",
            "210. Dental Chew Bones Large (7 pcs) — 95.000",
            "249. Natural Turkey & Sweet Potato (Dry) — 185.000",
            "250. Rawhide Free Chews (Medium) — 70.000",
            "289. Weight Loss Diet Dry Food (3kg) — 210.000",
            "290. Joint Support Liquid Topper — 140.000",
            "327. Training Clicker & Treat Pouch Set — 40.000",
            "347. Vegetarian Formula Dry Food (2kg) — 150.000",
            "367. High Calorie Supplement Paste — 95.000",
            "387. Grain-Free Salmon Chews — 65.000",
            "409. Large Breed Joint Health (5kg) — 280.000",
            "410. Training Sausage Slices (Natural) — 55.000",
            "443. All Life Stages Salmon & Veggies — 220.000",
            "458. Training Jerky Treats (Beef) — 50.000",
            "488. Puppy Milk Replacer Powder (KMR) — 120.000"
        ],
        "2": [ // Aksesori
            "11. Heavy Duty Dog Leash (2m) — 70.000",
            "12. Chew-Resistant Tug Toy — 50.000",
            "51. Travel Crate 'Road Buddy' (Medium) — 350.000",
            "52. Reflective Safety Harness — 90.000",
            "82. GPS Tracker Collar 'PetFind' — 400.000",
            "103. Weatherproof Dog Coat (L size) — 120.000",
            "104. Slow Feeder Bowl 'No-Gulp' — 65.000",
            "141. Dog Seatbelt Tether — 50.000",
            "161. Remote Control Ball Launcher — 500.000",
            "181. Cooling Pad Gel Mat — 150.000",
            "211. Hands-Free Waist Leash — 110.000",
            "212. Heavy Duty Tie-Out Cable (10m) — 80.000",
            "251. Heavy Duty Crate Divider — 50.000",
            "252. Outdoor Poop Bag Dispenser & Refills — 30.000",
            "291. Reflective Vest for Night Walks — 85.000",
            "292. Portable Pet Water Bottle — 60.000",
            "322. Pet Ramp for Car Access — 450.000",
            "342. Bark Control Ultrasonic Device — 200.000",
            "357. Doorbell Communication System — 180.000",
            "372. Car Seat Cover Waterproof — 150.000",
            "392. Outdoor Poop Scooper Long Handle — 110.000",
            "411. Escape Proof Harness (XS-L) — 95.000",
            "412. Collapsible Silicone Bowl (Travel) — 40.000",
            "448. Reflective Bandana (Safety Gear) — 40.000",
            "478. Dog Pool Foldable (Large) — 350.000",
            "498. Calming Donut Bed (XL) — 400.000"
        ],
        "3": [ // Perawatan
            "13. Dental Care Toothbrush Set — 35.000",
            "14. Odor Neutralizing Spray — 65.000",
            "53. Moisturizing Paw Balm — 40.000",
            "54. Deshedding Tool 'Fur-Away' — 110.000",
            "92. Ear Cleaning Solution Wipes — 50.000",
            "105. All-Natural Tear Stain Remover — 75.000",
            "106. Professional Grooming Scissors — 90.000",
            "146. Whitening Shampoo for White Coats — 85.000",
            "166. Waterless Bath Foam (Tea Tree) — 70.000",
            "186. Toothpaste Enzymatic Formula — 45.000",
            "213. Coat Detangler Spray 'Silky Smooth' — 70.000",
            "214. Dog Goggles UV Protection — 100.000",
            "253. Self-Washing Dog Foot Cleaner — 130.000",
            "254. Ear Powder for Plucking & Cleaning — 65.000",
            "293. DeShedding Shampoo Formula — 95.000",
            "294. Hypoallergenic Conditioner — 75.000",
            "337. Flea & Tick Shampoo Max Strength — 90.000",
            "362. Dematting Rake Tool — 70.000",
            "377. Paw Cleaner Cup Portable — 80.000",
            "413. Rubber Curry Brush for Short Hair — 30.000",
            "414. Hypoallergenic Waterless Shampoo — 65.000",
            "453. Nose & Paw Butter Balm (Organic) — 60.000",
            "468. Ear Wipes Medicated (Tea Tree) — 55.000",
            "483. Pet Grooming Table Portable — 750.000"
        ],
        "4": [ // Kesehatan
            "15. Joint Support Glucosamine Tabs — 110.000",
            "16. De-Worming Tablets — 85.000",
            "55. Anxiety Relief Calming Bed — 250.000",
            "56. Digestive Enzyme Powder — 95.000",
            "97. Calming Hemp Oil Drops — 130.000",
            "107. Anxiety Vest (Thunder Calmer) — 220.000",
            "108. Skin Allergy Relief Chews — 105.000",
            "156. Hip & Joint Max Strength Soft Chews — 140.000",
            "171. Immune System Booster Liquid — 90.000",
            "196. Flea & Tick Preventative Collar — 180.000",
            "215. Calming Melatonin Tablets — 115.000",
            "216. Multivitamin for Large Breeds — 130.000",
            "255. Joint Supplement with Turmeric — 150.000",
            "256. Digestive Aid Probiotic Chews — 100.000",
            "295. Skin & Coat Omega Chews — 125.000",
            "296. Senior Cognitive Support — 160.000",
            "332. Bone & Teeth Growth Supplement — 100.000",
            "352. Eye Wash Solution Gentle — 50.000",
            "382. Wound Care Antiseptic Spray — 70.000",
            "397. Dental Plaque Control Powder — 85.000",
            "415. Probiotic Powder for Digestive Health — 110.000",
            "416. Wound Healing Spray with Silver — 85.000",
            "463. Stress & Separation Anxiety Chews — 130.000",
            "473. Anti-Diarrhea Liquid — 75.000",
            "493. Pain & Inflammation Relief Liquid — 140.000"
        ]
    },

    burung: {
        "1": [ // Makanan
            "17. Aviary Seed Mix Premium (1kg) — 35.000",
            "18. Fruit & Nut Foraging Blocks — 25.000",
            "57. Canary Premium Diet (500g) — 28.000",
            "58. Mineral Block with Iodine — 18.000",
            "88. Hand Feeding Formula (Lolo) — 50.000",
            "117. Cockatiel Delight Pellets (500g) — 40.000",
            "118. Millet Spray Clusters — 20.000",
            "148. Parrot Gourmet Nut Mix (1kg) — 80.000",
            "168. Budgie Maintenance Mix (1kg) — 30.000",
            "188. Nutri-Berries for Large Parrots — 70.000",
            "217. Lovebird Nutri-Pellets (300g) — 32.000",
            "218. Calcium & Mineral Grit Sand — 18.000",
            "257. Exotic Fruit Pellets (Small Birds) — 45.000",
            "258. Egg Food High Protein (Dry Mix) — 55.000",
            "297. Finch Seed Mix with Vitamins — 38.000",
            "298. Pelleted Diet for Conures — 60.000",
            "323. Vitamin A & D Spray Supplement — 60.000",
            "338. Wild Bird Suet Cake Feeder — 55.000",
            "368. Canary Pellets Fortified — 40.000",
            "378. Breeding Season Egg Food — 65.000",
            "388. Budgie Seed Mix with Probiotics — 35.000",
            "417. Safflower Seed Mix (No Sunflower) — 45.000",
            "418. Hard Boiled Egg Topper — 20.000",
            "454. Hand Feeding Syringe Set — 40.000",
            "479. Millet Spray Organic (Bulk) — 50.000",
            "494. Vitamin C Fortified Pellets — 45.000"
        ],
        "2": [ // Aksesori
            "19. Natural Wooden Perch Set — 40.000",
            "20. Large Flight Cage — 600.000",
            "59. Ladder & Swing Combo Toy — 30.000",
            "60. Automatic Seed Feeder — 55.000",
            "93. Cuttlebone Holder Metal — 12.000",
            "119. Stainless Steel Food & Water Cups — 35.000",
            "120. Rope Bungee Perch — 45.000",
            "143. Play Stand Tabletop — 180.000",
            "163. Bird Bath Inside Cage — 25.000",
            "173. Foraging Toy Wheel — 50.000",
            "179. Artificial Silk Plant Set — 25.000",
            "193. Ceramic Heater Lamp (Brooder) — 130.000",
            "219. Mirror Toy with Bell — 20.000",
            "220. Playgym Stand (Medium Size) — 280.000",
            "259. Thermal Perch Heater — 95.000",
            "260. Shredding Toy Hanging — 30.000",
            "299. Ceramic Bird Feeder Outdoor — 70.000",
            "300. Acrylic Mirror Toy with Swing — 35.000",
            "333. Acrylic Food Dispenser No-Spill — 45.000",
            "348. Hanging Foraging Sphere — 40.000",
            "363. Cotton Rope Perch (Large) — 50.000",
            "383. Automatic Bird Waterer — 60.000",
            "419. Shredding Paper Toy Pack — 25.000",
            "420. Stainless Steel Cage (Medium) — 700.000",
            "444. Heavy Duty Cage Lock — 25.000",
            "459. Acrylic Window Perch — 80.000",
            "484. Safety Cage Cover Blackout — 60.000",
            "499. Natural Chewing Block with Ropes — 35.000"
        ],
        "3": [ // Perawatan
            "21. Feather Shine Bath Spray — 55.000",
            "22. Beak & Nail Trimming Stone — 15.000",
            "61. Mite & Lice Spray for Cages — 60.000",
            "62. Cage Cleaner and Disinfectant — 45.000",
            "83. Feather Plucking Deterrent Spray — 90.000",
            "121. Beak Conditioner Gel — 30.000",
            "122. Feather Condition Spray (Aloe Vera) — 50.000",
            "153. Cage Sand Paper Liners — 15.000",
            "178. Nail Trimming Perch (Cement) — 35.000",
            "198. Cage Bottom Grate Replacement — 20.000",
            "221. Electrolyte & Vitamin Water Additive — 65.000",
            "222. Cage Disinfectant Spray Pet Safe — 50.000",
            "261. Cage Bottom Litter Granules — 40.000",
            "262. Molting & Feather Oil Drops — 70.000",
            "301. Avian First Aid Kit Essentials — 110.000",
            "302. Feather Condition Oil (Eucalyptus) — 60.000",
            "343. Toe Nail Grinder Electric — 110.000",
            "358. Anti-Fungal Cage Wipes — 45.000",
            "373. Leg Band Removal Pliers — 70.000",
            "393. Bird Cage Skirt Catcher — 30.000",
            "421. Beak Grinding Stone Natural — 15.000",
            "422. Anti-Feather Plucking Cream — 100.000",
            "449. Bird Diaper for Travel — 70.000",
            "469. Cage Liner Natural Wood Shavings — 40.000"
        ],
        "4": [ // Kesehatan
            "23. Probiotic Avian Powder — 70.000",
            "24. Respiratory Aid Drops — 80.000",
            "63. Molting Support Formula — 75.000",
            "64. Calcium Grit Supplement — 40.000",
            "98. Egg Food Supplement — 45.000",
            "123. Immune System Boost Drops — 75.000",
            "124. Vitamin A Supplement Powder — 60.000",
            "158. Egg Binding Aid Formula — 95.000",
            "183. Electrolyte Replacement Powder — 55.000",
            "223. Liver Support Drops — 75.000",
            "224. Crop Support Formula — 90.000",
            "263. Iron Supplement Liquid — 60.000",
            "264. Anti-Fungal Treatment Powder — 80.000",
            "303. Calcium D3 Supplement Liquid — 80.000",
            "304. Respiratory Infection Aid — 100.000",
            "328. Feather Plucking Bitter Spray — 85.000",
            "353. Vitamin B Complex Drops — 70.000",
            "398. Stress Relief Multivitamin — 75.000",
            "423. Broad Spectrum Antibiotic (Avian) — 120.000",
            "424. High-Energy Fat Supplement — 70.000",
            "464. Calcium Block with Seeds — 15.000",
            "474. Respiratory Clear Drops — 90.000",
            "489. Beak & Nail Trimmer Electric — 130.000"
        ]
    },

    ikan: {
        "1": [ // Makanan
            "25. Tropical Flake Formula (100g) — 20.000",
            "26. Bottom Feeder Sinking Pellets — 30.000",
            "65. Betta Floating Pellets (Mini) — 15.000",
            "66. Brine Shrimp Freeze Dried Cubes — 35.000",
            "99. Mosquito Larvae (Frozen Pack) — 25.000",
            "125. Goldfish Floating Pellets (200g) — 25.000",
            "126. Spirulina Flakes High Protein — 38.000",
            "159. Color Enhancing Pellets — 32.000",
            "174. Krill Freeze Dried Food — 45.000",
            "199. Daphnia Frozen Cubes — 28.000",
            "225. Cichlid Large Pellets (300g) — 45.000",
            "226. Algae Wafers Sinking (50 pcs) — 35.000",
            "265. Pleco Sinking Logs (Large) — 50.000",
            "266. Tubifex Worm Cubes (Freeze Dried) — 28.000",
            "305. Koi Growth Pellets (High Protein) — 85.000",
            "306. Marine Saltwater Pellets — 40.000",
            "334. Brine Shrimp Eggs Hatchery Kit — 75.000",
            "359. Live Black Worm Culture Kit — 60.000",
            "369. Floating Feeding Ring — 20.000",
            "389. Marine Invert Pellets — 42.000",
            "425. Discus Granules Slow Sinking — 55.000",
            "426. Vegetable Sticks for Herbivores — 30.000",
            "445. Daphnia Frozen (Blister Pack) — 30.000",
            "460. Premium Tropical Slow-Release Feeder — 35.000",
            "475. Bloodworm Frozen Cubes (50 pack) — 45.000",
            "495. Sinking Wafers for Catfish — 25.000"
        ],
        "2": [ // Aksesori
            "27. Aquarium LED Light System (60cm) — 150.000",
            "28. Ceramic Castle Ornament — 45.000",
            "67. Submersible Water Heater (100W) — 90.000",
            "68. Air Pump & Stone Kit — 60.000",
            "84. Bio-Filter Media Sponge — 25.000",
            "94. Background Poster 'Ocean View' — 30.000",
            "127. Internal Power Filter (50L Tank) — 85.000",
            "128. Driftwood & Moss Decor — 70.000",
            "144. Air Stone Diffuser Disk — 20.000",
            "154. Betta Tank Mini Filter — 45.000",
            "179. Artificial Silk Plant Set — 25.000",
            "189. Air Pump Silent Series — 75.000",
            "227. External Canister Filter (200L) — 480.000",
            "228. LED Air Bubble Stone — 60.000",
            "267. UV Sterilizer In-Line (Small Tank) — 250.000",
            "268. River Rock Aquarium Gravel (2kg) — 35.000",
            "307. Aquarium Chiller System (Small) — 900.000",
            "308. Artificial Anubias Plant Weighted — 30.000",
            "324. Air Pump Decorative Stone — 35.000",
            "339. Digital Aquarium Thermometer — 45.000",
            "349. Resin Shipwreck Ornament Large — 95.000",
            "374. Sump Filter Media Bag — 25.000",
            "394. Nano Tank LED Light Clip-on — 75.000",
            "427. CO2 Regulator System (Advanced) — 650.000",
            "428. Under Gravel Filter Plate — 40.000",
            "450. Live Rock for Marine Tank (1kg) — 100.000",
            "470. Ceramic Log Hideaway (Small) — 30.000",
            "480. Automatic Fish Feeder Digital — 110.000",
            "500. Background 3D Rock Texture — 120.000"
        ],
        "3": [ // Perawatan
            "29. Water Clarifier Solution — 50.000",
            "30. Algae Scraper Magnet — 35.000",
            "69. PH Regulator Kit — 40.000",
            "70. Siphon Gravel Cleaner — 55.000",
            "129. Ammonia Detox Solution — 45.000",
            "130. Aquarium Net Fine Mesh — 15.000",
            "164. Gravel Vacuum Cleaner Manual — 45.000",
            "184. Aquarium Test Strip Kit (6-in-1) — 90.000",
            "229. Water Hardness Adjuster — 55.000",
            "230. Aquarium Tongs & Scissors Kit — 70.000",
            "269. Slime Coat Protector & Repair — 65.000",
            "270. Filter Media Activated Carbon — 30.000",
            "309. Trace Element Replenisher — 70.000",
            "310. Biological Filter Enhancer — 50.000",
            "329. Plant Root Fertilizer Tabs — 30.000",
            "354. Water Pump Submersible (500L/H) — 80.000",
            "384. Aquarium Glass Cleaner Cloth — 15.000",
            "429. Water Change Pump Electric — 150.000",
            "430. Filter Floss Roll (Bulk) — 50.000",
            "455. Water Polisher & Filter Aid — 55.000",
            "485. Water Aging Solution (For New Water) — 70.000"
        ],
        "4": [ // Kesehatan
            "31. Anti-Ich Treatment (250ml) — 65.000",
            "32. Fin Rot & Fungus Cure — 75.000",
            "71. Stress Coat & Water Conditioner — 50.000",
            "72. General Tonic & Antiseptic — 80.000",
            "89. Live Bacteria Starter Culture — 55.000",
            "131. Fungus & Bacteria Fighter — 60.000",
            "132. Salt Bath Treatment Powder — 35.000",
            "149. Live Plant Fertilizer Liquid — 40.000",
            "169. Water Change Dechlorinator — 40.000",
            "194. Gill Fluke Treatment Liquid — 85.000",
            "231. White Spot Disease Cure — 75.000",
            "232. General Immunity Booster — 65.000",
            "271. Hole-in-the-Head Disease Cure — 95.000",
            "272. Water Hardness Test Kit — 50.000",
            "311. Blackwater Extract Humic Acid — 60.000",
            "312. Anti-Internal Parasite Food — 80.000",
            "344. Fin & Tail Repair Solution — 70.000",
            "364. General Bacterial Infection Treatment — 90.000",
            "379. pH Buffer Powder — 40.000",
            "399. Bloat & Constipation Relief Food — 60.000",
            "431. Dropsy Treatment Medication — 85.000",
            "432. Stress Guard Water Conditioner — 75.000",
            "465. Anti-Cloudy Water Solution — 50.000",
            "490. Stress Coat with Aloe Vera — 45.000"
        ]
    },

    kelinci: {
        "1": [ // Makanan
            "33. Timothy Hay Super Stack (2kg) — 90.000",
            "34. Bunny Pellet Essential Mix — 55.000",
            "73. Alfalfa Hay Cubes (Treat) — 30.000",
            "74. Senior Bunny Maintenance Food — 65.000",
            "90. Wild Berry Foraging Mix — 40.000",
            "133. Young Rabbit Growth Pellets (1kg) — 60.000",
            "134. Herbal Digestive Hay Topper — 45.000",
            "155. Meadow Hay with Dandelion — 50.000",
            "175. Digestive Cookies (Prebiotic) — 30.000",
            "185. Timothy Pellets with Mint — 58.000",
            "233. Digestive Support Hay (High Fibre) — 85.000",
            "234. Baked Veggie Treats (Low Sugar) — 40.000",
            "273. Orchard Grass Hay (Premium) — 70.000",
            "274. Carrot & Pea Crunch Treats — 35.000",
            "313. Pregnant & Nursing Pellets — 75.000",
            "314. Willow Chew Sticks Bundle — 30.000",
            "345. Flower Hay Topper (Dried Marigold) — 40.000",
            "360. Oxbow Hay Bag Dispenser — 65.000",
            "390. Junior Bunny Pellets (Alfalfa Base) — 60.000",
            "433. Papaya Digestive Support Tablets — 40.000",
            "434. Banana & Oat Small Bites — 30.000",
            "461. Edible House Hideaway (Hay Based) — 90.000",
            "481. Dried Apple Wood Chews — 35.000",
            "496. Herbal Treat Mix (Immunity) — 40.000"
        ],
        "2": [ // Aksesori
            "35. Large Wire Rabbit Hutch — 550.000",
            "36. Chew Toy Assortment Pack — 40.000",
            "75. Ceramic Food Bowl (Heavy Duty) — 35.000",
            "76. Exercise Pen Play Yard — 180.000",
            "85. Corner Litter Pan — 45.000",
            "135. Water Bottle Sipper Tube (1L) — 40.000",
            "136. Hideout Tunnel Toy — 75.000",
            "145. Outdoor Exercise Run — 350.000",
            "165. Ceramic Cooling Tile (Summer) — 55.000",
            "190. Chew-Proof Food Hopper — 50.000",
            "200. Hay Feeder Bag Mesh — 30.000",
            "235. Grass Mat Resting Pad — 25.000",
            "236. Ceramic Water Dispenser — 70.000",
            "275. Hideaway Cardboard Castle — 45.000",
            "276. Ceramic Litter Pan XL — 65.000",
            "315. Water Heater Mat for Cages — 90.000",
            "316. Hay & Pellet Feeder Combo — 55.000",
            "325. Hideaway Wooden Log — 40.000",
            "340. Tunnel System Modular — 150.000",
            "355. Ceramic Feeding Dish Heavy — 30.000",
            "370. Chew-Proof Edge Tray — 45.000",
            "385. Travel Carrier Soft Sided — 120.000",
            "435. Ceramic Hay Ball Dispenser — 60.000",
            "436. Portable Pet Playpen (Indoor/Outdoor) — 200.000",
            "446. Wooden Bridge Hideout — 50.000",
            "466. Pet Carrier Backpack — 180.000",
            "486. Water Crock Ceramic Heavy — 30.000"
        ],
        "3": [ // Perawatan
            "37. Rabbit Safe Grooming Brush — 30.000",
            "38. Urine Stain Remover Spray — 60.000",
            "77. Dry Bath Powder 'No-Rinse' — 50.000",
            "78. Ear Cleaner Solution Gentle — 45.000",
            "95. Flystrike Prevention Spray — 85.000",
            "137. Safe Deodorizing Bedding — 55.000",
            "138. Gentle Eye Wipe Pads — 35.000",
            "150. Nail Trimmers Guillotine Style — 25.000",
            "170. Scented Hay Rack Freshener — 35.000",
            "237. Anti-Chew Bitter Spray — 50.000",
            "238. Shedding Blade Groomer — 35.000",
            "277. Flea & Mite Dust Powder — 60.000",
            "278. Scented Pet-Safe Candle — 55.000",
            "317. Grooming Vacuum Attachment — 120.000",
            "318. Odor Eliminating Bedding — 65.000",
            "330. Grooming Brush Soft Bristle — 25.000",
            "375. Odor Absorbing Charcoal Inserts — 35.000",
            "395. Dry Bath Dust Powder (Safe) — 45.000",
            "437. Eye & Ear Wipes Sensitive — 35.000",
            "438. Cage Deodorizer Granules — 45.000",
            "456. Nail File (Gentle Emery) — 20.000",
            "471. Odor Neutralizing Powder (Hutch) — 60.000"
        ],
        "4": [ // Kesehatan
            "39. Gut Health Probiotic Paste — 75.000",
            "40. Vitamin C Supplement Drops — 50.000",
            "79. Bone Density Support Drops — 60.000",
            "80. Anti-Diarrhea Formula — 70.000",
            "100. Skin & Coat Omega-3 Chews — 60.000",
            "140. Emergency Critical Care Food — 95.000",
            "160. Dental Health Chew Toys (Mineral) — 40.000",
            "180. Hair Loss Skin Treatment — 65.000",
            "195. Multivitamin Water Supplement — 55.000",
            "239. Ear Mite Treatment Drops — 60.000",
            "240. Pain Relief Oral Suspension — 80.000",
            "279. Stress & Anxiety Calming Hay — 75.000",
            "280. Eye & Nose Clear Drops — 40.000",
            "319. Bloat Relief Drops — 70.000",
            "320. Urinary Support Formula Powder — 90.000",
            "335. Anti-Inflammatory Drops — 80.000",
            "350. Bone Density Calcium Chews — 50.000",
            "365. Giardia & Coccidia Treatment — 120.000",
            "380. Vitamin C Enriched Pellets — 55.000",
            "400. Fur Mite & Lice Spot-On — 95.000",
            "439. Hairball Prevention Paste — 65.000",
            "440. Diarrhea Stop Pellets — 50.000",
            "451. Anti-Shedding Supplement Drops — 75.000",
            "476. General Multivitamin Drops — 65.000",
            "491. Ear Mite Preventative Spray — 60.000"
        ]
    }
};

/* ================================
    FUNGSI LAIN (TIDAK BERUBAH)
================================ */

function generateAllProductsList() {
    const productCategories = {
        '1': 'Makanan',
        '2': 'Aksesori',
        '3': 'Perawatan',
        '4': 'Kesehatan'
    };
    let outputHtml = '<strong>✨ DAFTAR SEMUA PRODUK PETBOT (500 ITEM) ✨</strong><br>';
    
    // Iterasi setiap jenis hewan
    for (const animal in categoryProducts) {
        // Tentukan nama hewan yang diformat
        const formattedAnimal = animal.charAt(0).toUpperCase() + animal.slice(1);
        outputHtml += `<br><h4>=== ${formattedAnimal} ===</h4>`;

        // Iterasi setiap kategori produk (1, 2, 3, 4)
        for (const category in categoryProducts[animal]) {
            const categoryName = productCategories[category];
            outputHtml += `<strong>- ${categoryName} -</strong><ul>`;
            
            // Iterasi setiap produk dalam kategori tersebut
            categoryProducts[animal][category].forEach(product => {
                // Menghapus nomor urut di awal produk untuk tampilan yang lebih bersih
                const cleanProduct = product.replace(/^\d+\.\s*/, '');
                outputHtml += `<li>${cleanProduct}</li>`;
            });
            outputHtml += '</ul>';
        }
    }
    
    outputHtml += '<br>Silakan ketik nama hewan atau format *[hewan] [nomor kategori]* untuk informasi lebih detail.';
    return outputHtml;
}


/* ================================
    RESPONSES CHAT (Digenerate ulang dengan 500 produk)
================================ */
const responses = {
    "hi": "Halo juga! Ada yang bisa PetBot bantu hari ini? 😊",
    "produk": "kami menyediakan 500 produk untuk hewan kucing, anjing, burung, ikan, dan kelinci. 😊",
    "jam buka": "Toko kami buka setiap hari pukul 08.00–21.00.",
    "alamat": "Kami berlokasi di Jl. PawPet No. 5, Jakarta.",
    "cara pesan": "Kamu bisa pesan langsung di website ini atau lewat WhatsApp kami 💬.",
    "terima kasih": "Sama-sama kakak!",
    "chat admin": "Kamu bisa hubungi admin via WhatsApp: <a href='https://wa.me/6281234567890' target='_blank'>klik di sini</a> 📞",
    
    // Perintah Baru
    "tampilkan produk": generateAllProductsList(),

    "kucing": `
<strong>Kategori Produk Kucing 🐱</strong><br><br>
1. Makanan (${categoryProducts.kucing["1"].length} produk)<br>
2. Aksesori (${categoryProducts.kucing["2"].length} produk)<br>
3. Perawatan (${categoryProducts.kucing["3"].length} produk)<br>
4. Kesehatan (${categoryProducts.kucing["4"].length} produk)<br><br>
Ketik: <strong>kucing [nomor]</strong><br>
Contoh: <em>kucing 1</em>
`,

    "anjing": `
<strong>Kategori Produk Anjing 🐶</strong><br><br>
1. Makanan (${categoryProducts.anjing["1"].length} produk)<br>
2. Aksesori (${categoryProducts.anjing["2"].length} produk)<br>
3. Perawatan (${categoryProducts.anjing["3"].length} produk)<br>
4. Kesehatan (${categoryProducts.anjing["4"].length} produk)<br><br>
Ketik: <strong>anjing [nomor]</strong><br>
Contoh: <em>anjing 1</em>
`,

    "burung": `
<strong>Kategori Produk Burung 🦜</strong><br><br>
1. Makanan (${categoryProducts.burung["1"].length} produk)<br>
2. Aksesori (${categoryProducts.burung["2"].length} produk)<br>
3. Perawatan (${categoryProducts.burung["3"].length} produk)<br>
4. Kesehatan (${categoryProducts.burung["4"].length} produk)<br><br>
Ketik: <strong>burung [nomor]</strong><br>
Contoh: <em>burung 1</em>
`,

    "ikan": `
<strong>Kategori Produk Ikan 🐟</strong><br><br>
1. Makanan (${categoryProducts.ikan["1"].length} produk)<br>
2. Aksesori (${categoryProducts.ikan["2"].length} produk)<br>
3. Perawatan (${categoryProducts.ikan["3"].length} produk)<br>
4. Kesehatan (${categoryProducts.ikan["4"].length} produk)<br><br>
Ketik: <strong>ikan [nomor]</strong><br>
Contoh: <em>ikan 1</em>
`,

    "kelinci": `
<strong>Kategori Produk Kelinci 🐰</strong><br><br>
1. Makanan (${categoryProducts.kelinci["1"].length} produk)<br>
2. Aksesori (${categoryProducts.kelinci["2"].length} produk)<br>
3. Perawatan (${categoryProducts.kelinci["3"].length} produk)<br>
4. Kesehatan (${categoryProducts.kelinci["4"].length} produk)<br><br>
Ketik: <strong>kelinci [nomor]</strong><br>
Contoh: <em>kelinci 1</em>
`
};

/* ================================
    CHAT SYSTEM (TIDAK BERUBAH)
================================ */

function toggleChat() {
    const chatContainer = document.getElementById('chatContainer');
    chatContainer.style.display = (chatContainer.style.display === 'flex') ? 'none' : 'flex';
}

function sendMessage() {
    const input = document.getElementById('userInput');
    const messages = document.getElementById('chatMessages');
    const userText = input.value.trim();

    if (!userText) return;

    messages.innerHTML += `<div class="message user">${userText}</div>`;

    const lowerText = userText.toLowerCase();

    /* ======================================
      CEK FORMAT “kucing 1” / “anjing 3”
    ======================================= */
    const parts = lowerText.split(" ");
    if (parts.length === 2) {
        const animal = parts[0];
        const number = parts[1];

        if (categoryProducts[animal] && categoryProducts[animal][number]) {
            const productList = categoryProducts[animal][number]
                .map(item => `<li>${item}</li>`)
                .join("");

            const botHtml = `
                <strong>Daftar Produk ${animal} (Kategori ${number}):</strong><br>
                <ul>${productList}</ul>
            `;

            setTimeout(() => {
                messages.innerHTML += `<div class="message bot">${botHtml}</div>`;
                messages.scrollTop = messages.scrollHeight;
            }, 300);

            input.value = "";
            return;
        }
    }

    /* ======================================
      JAWABAN NORMAL
    ======================================= */
    const botReply = responses[lowerText] || "Maaf, saya belum paham pertanyaan itu 😅";

    setTimeout(() => {
        messages.innerHTML += `<div class="message bot">${botReply}</div>`;
        messages.scrollTop = messages.scrollHeight;
    }, 300);

    input.value = '';
    messages.scrollTop = messages.scrollHeight;
}