import { AnimalHealthData } from './types';

export const animalData: AnimalHealthData[] = [
  {
    id: 'horse',
    name: 'Horse',
    scientificName: 'Equus caballus',
    category: 'Farm',
    imageUrl: 'https://images.unsplash.com/photo-1553284965-83fd3e82fa5a?auto=format&fit=crop&q=80&w=800',
    searchQuery: 'veterinary clinical examination horse',
    vitals: {
      respiratory: { min: 8, max: 12, unit: 'breaths/min' },
      pulse: { min: 36, max: 42, unit: 'beats/min' },
      temperature: { min: 37.5, max: 38.0, unit: '°C' }
    },
    generalSigns: [
      'High carriage of the head indicates alertness',
      'Forward/backward ear movement',
      'Moderate to good body condition',
      'Intact & glistening coat',
      'Healthy appetite (2-3% body weight, feeds 8 times a day)'
    ],
    mucousMembrane: 'Rosy red or pink, moist & glistening',
    elimination: {
      defecation: '8 times/day; balls broken on touching ground',
      urination: 'Straddle posture; straw yellow colour'
    },
    abnormalities: [
      'Dull or lethargic (decreased attention)',
      'Mania or Frenzy (increased attention)',
      'Watery feces (diarrhea) or hard feces (constipation)',
      'Bloody urine (urinary tract affection) or brownish urine (Monday morning disease)'
    ],
    abnormalityVisuals: [
      { label: 'Equine Colic Stance', imageUrl: 'https://images.unsplash.com/photo-1596701550596-f94943f231e3?auto=format&fit=crop&q=80&w=400' },
      { label: 'Hoof Integrity', imageUrl: 'https://images.unsplash.com/photo-1550085448-f8602b36e864?auto=format&fit=crop&q=80&w=400' }
    ],
    diagnosticImages: [
      {
        category: 'Visual Abnormalities',
        images: [
          { label: 'Equine Colic Stance', imageUrl: 'https://images.unsplash.com/photo-1596701550596-f94943f231e3?auto=format&fit=crop&q=80&w=400' },
          { label: 'Hoof Integrity', imageUrl: 'https://images.unsplash.com/photo-1550085448-f8602b36e864?auto=format&fit=crop&q=80&w=400' }
        ]
      },
      {
        category: 'Anatomical Diagrams',
        images: [
          { 
            label: 'Equine Hoof Anatomy', 
            imageUrl: 'https://images.unsplash.com/photo-1599839619722-39751411ea63?auto=format&fit=crop&q=80&w=400',
            hotspots: [
              { x: 50, y: 30, label: 'Coronary Band', description: 'Primary source of growth for the hoof wall.' },
              { x: 50, y: 70, label: 'Frog', description: 'V-shaped pad that acts as a shock absorber.' }
            ]
          },
          { 
            label: 'Gastrointestinal Tract Focus', 
            imageUrl: 'https://plus.unsplash.com/premium_photo-1664303498877-e23a3a72d733?auto=format&fit=crop&q=80&w=400',
            hotspots: [
              { x: 40, y: 50, label: 'Cecum', description: 'Large fermentation vat, prone to impaction.' },
              { x: 60, y: 60, label: 'Large Colon', description: 'Site of numerous flexures where impactions can occur.' }
            ]
          }
        ]
      }
    ],
    scientificDetails: 'Clinical soundness in horses relies on observing symmetrical gait, alertness without nervousness, and normal resting postures (such as \'pointing\' one hind limb). Their unique physiological adaptations include a large cecum for hindgut fermentation, making them highly susceptible to colic (gastrointestinal disturbances), which remains a leading diagnostic challenge. Emaciation, abnormal stance, or uneven hair distribution can suggest systemic disease, poor nutrition, or conditions like Equine Metabolic Syndrome. Respiratory rates naturally increase during exercise and extreme weather, but elevated rates at rest can point to Equine Asthma or infections.',
    examinationMethods: [
      'Respiration: Count breaths per minute by watching the horse’s flank.',
      'Pulse: Palpate the external maxillary artery by pressing two fingers on the large artery under the horse’s cheekbone.',
      'Temperature: Evaluate through the rectum using a standard clinical thermometer.',
      'Gastrointestinal: Auscultate the four quadrants of the abdomen for borborygmi to assess gut motility.',
      'Hydration: Perform a skin tent test on the neck or chest and assess capillary refill time (CRT) in the gums.',
      'Locomotion: Evaluate the horse at a walk and trot in a straight line and on a circle to identify lameness or neurological deficits.'
    ]
  },
  {
    id: 'cattle',
    name: 'Cattle',
    scientificName: 'Bos taurus',
    category: 'Farm',
    imageUrl: 'https://images.unsplash.com/photo-1546445317-29f4545e9d53?auto=format&fit=crop&q=80&w=800',
    searchQuery: 'veterinary clinical examination cow cattle',
    vitals: {
      respiratory: { min: 15, max: 25, unit: 'breaths/min' },
      pulse: { min: 60, max: 70, unit: 'beats/min' },
      temperature: { min: 38, max: 38.5, unit: '°C' }
    },
    generalSigns: [
      'Slight movement of head and ear (naturally less alert than equines)',
      'Sternal recumbency with folded forelimbs while resting',
      'Glistening, evenly distributed hair with a freely movable skin',
      'Wet, sensitive muffle; healthy udder with spongy texture in females'
    ],
    mucousMembrane: 'Rosy red or pink, moist & glistening',
    elimination: {
      defecation: '10-24 times/day; softer than horse (cake-like) with no straining',
      urination: 'Clear-light or dark yellow; transparent. Bulls can urinate while walking.'
    },
    abnormalities: [
      'Lateral recumbency (abnormal flat lying position)',
      'Abnormal nasal discharge or pale conjunctiva',
      'Ulcers on the tongue and gum',
      'Hard feces (constipation) or bloody urine'
    ],
    abnormalityVisuals: [
      { label: 'Lateral Recumbency', imageUrl: 'https://images.unsplash.com/photo-1628009368231-7bb7cbcb8122?auto=format&fit=crop&q=80&w=400' },
      { label: 'Oral Ulcerations', imageUrl: 'https://images.unsplash.com/photo-1517451330947-7809dead78d5?auto=format&fit=crop&q=80&w=400' }
    ],
    diagnosticImages: [
      {
        category: 'Visual Abnormalities',
        images: [
          { label: 'Lateral Recumbency', imageUrl: 'https://images.unsplash.com/photo-1628009368231-7bb7cbcb8122?auto=format&fit=crop&q=80&w=400' },
          { label: 'Oral Ulcerations', imageUrl: 'https://images.unsplash.com/photo-1517451330947-7809dead78d5?auto=format&fit=crop&q=80&w=400' }
        ]
      },
      {
        category: 'Anatomical Diagrams',
        images: [
          { 
            label: 'Bovine Rumen Structure', 
            imageUrl: 'https://images.unsplash.com/photo-1546445317-29f4545e9d53?auto=format&fit=crop&q=80&w=400',
            hotspots: [
              { x: 40, y: 50, label: 'Rumen', description: 'Primary fermentation chamber filling the left side of the abdomen.' },
              { x: 30, y: 70, label: 'Reticulum', description: 'Honeycomb structure, common site for hardware disease.' }
            ]
          },
          { 
            label: 'Locomotion Biomechanics', 
            imageUrl: 'https://plus.unsplash.com/premium_photo-1661603588267-897db67773db?auto=format&fit=crop&q=80&w=400',
            hotspots: [
              { x: 60, y: 60, label: 'Hind Quarters', description: 'Cattle uniquely rise taking weight on their hind legs first.' }
            ]
          }
        ]
      }
    ],
    scientificDetails: 'Cattle uniquely rise taking weight on their hind legs first, then their forelegs. Observing this biomechanical sequence helps identify musculoskeletal or neurological deficiencies early. Ruminants possess a four-chambered stomach (rumen, reticulum, omasum, and abomasum) allowing complex fermentation, making hardware disease (traumatic reticuloperitonitis) and ruminal bloat common diagnostic challenges requiring ruminal auscultation and percussion. A dry, less sensitive, fleshy, and immobile muffle without beads of moisture is an immediate clinical sign of fever, dehydration, or systemic deterioration.',
    examinationMethods: [
      'Respiration: Count the number of breaths per minute by observing the cow’s flanks.',
      'Pulse: Assessed via the coccygeal artery by lightly pressing two fingers on the ventral aspect of the tail.',
      'Temperature: Measured through the rectum utilizing a standard thermometer.',
      'Digestive: Auscultate the rumen on the left paralumbar fossa; normal rate is 1-2 primary contractions per minute.',
      'Pain Assessment: Perform the "grunt test" or pinch the withers to identify traumatic reticuloperitonitis (hardware disease).',
      'Udder Examination: Strip each quarter, observe milk consistency, and palpate the udder for heat, swelling, or induration.'
    ]
  },
  {
    id: 'sheep',
    name: 'Sheep',
    scientificName: 'Ovis aries',
    category: 'Farm',
    imageUrl: 'https://images.unsplash.com/photo-1484557985045-edf25e08da73?auto=format&fit=crop&q=80&w=800',
    searchQuery: 'veterinary clinical examination sheep',
    vitals: {
      respiratory: { min: 12, max: 28, unit: 'breaths/min' },
      pulse: { min: 70, max: 80, unit: 'beats/min' },
      temperature: { min: 38.5, max: 40.0, unit: '°C' }
    },
    generalSigns: [
      'Gregarious nature; naturally stays in flocks',
      'Firm and unbroken fleece, free from mange',
      'Bright eyes without discharges',
      'Good appetite coupled with regular rumination'
    ],
    mucousMembrane: 'Rosy red or pink, moist & glistening',
    abnormalities: [
      'Separation from the flock indicates serious health issue',
      'Lameness when walking points to sound feet problems or infections like footrot',
      'Pale mucous membrane points to anaemia',
      'Cyanosed (bluish) mucous membrane denotes possible asphyxia or toxicity'
    ],
    abnormalityVisuals: [
      { label: 'Conjunctival Anemia', imageUrl: 'https://images.unsplash.com/photo-1497555301138-048753238a2e?auto=format&fit=crop&q=80&w=400' },
      { label: 'Fleece Deterioration', imageUrl: 'https://images.unsplash.com/photo-1544483786-8806ea9e1a47?auto=format&fit=crop&q=80&w=400' }
    ],
    diagnosticImages: [
      {
        category: 'Visual Abnormalities',
        images: [
          { label: 'Conjunctival Anemia', imageUrl: 'https://images.unsplash.com/photo-1497555301138-048753238a2e?auto=format&fit=crop&q=80&w=400' },
          { label: 'Fleece Deterioration', imageUrl: 'https://images.unsplash.com/photo-1544483786-8806ea9e1a47?auto=format&fit=crop&q=80&w=400' }
        ]
      },
      {
        category: 'Diagnostic Reference',
        images: [
          { 
            label: 'FAMACHA Scoring Guide', 
            imageUrl: 'https://images.unsplash.com/photo-1601053163777-1be665eefa73?auto=format&fit=crop&q=80&w=400',
            hotspots: [
              { x: 50, y: 40, label: 'Conjunctiva', description: 'Assessed for paleness to determine Haemonchus contortus burden.' }
            ]
          },
          { 
            label: 'Hoof Trimming Target', 
            imageUrl: 'https://images.unsplash.com/photo-1484557985045-edf25e08da73?auto=format&fit=crop&q=80&w=400',
            hotspots: [
              { x: 50, y: 70, label: 'Interdigital Space', description: 'Common site for contagious ovine digital dermatitis or footrot.' }
            ]
          }
        ]
      }
    ],
    scientificDetails: 'Sheep possess a strong flocking instinct; isolation is a definitive sign of severe distress or disease, as prey species naturally mask illness (the \'survival trait\'). Key diagnostic challenges include differentiating between causes of lameness (such as contagious ovine digital dermatitis vs. footrot). Profound parasitic burdens, particularly Haemonchus contortus, can cause severe anemia and hypoproteinemia (bottle jaw), requiring routine conjunctival evaluation (FAMACHA scoring). Their thick fleece can conceal profound weight loss, making tactile body condition scoring imperative along the lumbar spine.',
    examinationMethods: [
      'Respiration: Count breaths by watching the flank area.',
      'Pulse: Palpate the femoral artery inside the hind limb halfway between the stifle and hip joints.',
      'Temperature: Measured rectally utilizing a clinical thermometer.'
    ]
  },
  {
    id: 'camel',
    name: 'Camel',
    scientificName: 'Camelus dromedarius',
    category: 'Farm',
    imageUrl: 'https://images.unsplash.com/photo-1549479361-9c1db158784d?auto=format&fit=crop&q=80&w=800',
    searchQuery: 'veterinary clinical examination camel',
    vitals: {
      respiratory: { min: 6, max: 8, unit: 'breaths/min' },
      pulse: { min: 30, max: 50, unit: 'beats/min' },
      temperature: { min: 36, max: 38.5, unit: '°C' }
    },
    generalSigns: [
      'Coat clean, bright, and not matted or dirty',
      'Prominent eyeball with long eyelashes',
      'Well developed hump and well-muscled hindquarters',
      'Thick skin inside elbows without excessive folds that lead to rubbing'
    ],
    mucousMembrane: 'Purple colored, moist & glistening',
    elimination: {
      defecation: 'Small oval balls, hard consistency; un-healthy presents as elongated twisted ends',
      urination: 'Normal un-strained posture'
    },
    abnormalities: [
      'Small shrinkage hump indicates malnutrition or chronic disease',
      'Firing marks on knees or hocks indicate previous arthritis or rheumatism treatments',
      'Watery discharge from eyes or partial blindness in desert camels',
      'Cracks, sinus, and fistulas in the protective foot pads'
    ],
    abnormalityVisuals: [
      { label: 'Hump Depletion', imageUrl: 'https://images.unsplash.com/photo-1549479361-9c1db158784d?auto=format&fit=crop&q=80&w=400' },
      { label: 'Dermatological Lesions', imageUrl: 'https://images.unsplash.com/photo-1518776402450-cb41ddfb6d69?auto=format&fit=crop&q=80&w=400' }
    ],
    diagnosticImages: [
      {
        category: 'Visual Abnormalities',
        images: [
          { label: 'Hump Depletion', imageUrl: 'https://images.unsplash.com/photo-1549479361-9c1db158784d?auto=format&fit=crop&q=80&w=400' },
          { label: 'Dermatological Lesions', imageUrl: 'https://images.unsplash.com/photo-1518776402450-cb41ddfb6d69?auto=format&fit=crop&q=80&w=400' }
        ]
      },
      {
        category: 'Anatomical Diagrams',
        images: [
          { 
            label: 'Foot Pad Architecture', 
            imageUrl: 'https://images.unsplash.com/photo-1552554761-9cae32ac6d17?auto=format&fit=crop&q=80&w=400',
            hotspots: [
              { x: 50, y: 60, label: 'Foot Pad', description: 'Thick elastic pad susceptible to cracks, sinuses, and fistulas in harsh terrain.' }
            ]
          },
          { 
            label: 'Adipose Storage Zones', 
            imageUrl: 'https://images.unsplash.com/photo-1549479361-9c1db158784d?auto=format&fit=crop&q=80&w=400',
            hotspots: [
              { x: 50, y: 30, label: 'Hump', description: 'Fat storage proxy for metabolic reserves, shrinks during illness/malnutrition.' }
            ]
          }
        ]
      }
    ],
    scientificDetails: 'The camel requires distinct clinical methodologies. Their resilient physiology features oval red blood cells to withstand extreme dehydration and rapid rehydration, and they employ remarkable thermal variance to conserve water. This high tolerance masks early clinical signs of illness, creating significant diagnostic challenges. The adipose hump serves as an immediate, visible proxy for metabolic reserves. Common issues include trypanosomiasis (surra), mange, and foot pad lesions. Historical medical treatments are often visible as traditional \'firing marks\' (cauterisation) around affected joints and tendons.',
    examinationMethods: [
      'Respiration: Count breaths by observing the camel’s flank movements.',
      'Pulse: Palpate the external posterior tibial artery.',
      'Temperature: Measured via the rectum.',
      'Dermatological: Check the skin, especially in friction areas, for manifestations of sarcoptic mange or tick infestations.',
      'Hoof/Pad Assessment: Inspect the thick elastic foot pads for foreign bodies, deep infected fissures, or fistulas.',
      'Nutrition & Hydration: Evaluate the firmness and size of the adipose hump; use skin turgor noting that their adaptation delays classical dehydration signs.'
    ]
  },
  {
    id: 'dog',
    name: 'Dog',
    scientificName: 'Canis lupus familiaris',
    category: 'Pet',
    imageUrl: 'https://images.unsplash.com/photo-1543466835-00a7907e9de1?auto=format&fit=crop&q=80&w=800',
    searchQuery: 'veterinary clinical examination dog puppy',
    vitals: {
      respiratory: { min: 15, max: 25, unit: 'breaths/min' },
      pulse: { min: 60, max: 120, unit: 'beats/min', notes: 'Large breeds: 60-80, Small breeds: 80-120' },
      temperature: { min: 37.5, max: 39.0, unit: '°C', notes: 'Adult: 37.5-38.5°C, Young: 38-39°C' }
    },
    generalSigns: [
      'Active attitude; not lethargic or depressed',
      'Glossy hair without bare patches, scabs, fleas or ticks',
      'Moist nose (a common heuristic sign of adequate hydration)',
      'Fine pink mucous membranes without abnormal discoloration',
      'Eats food rapidly demonstrating a robust appetite'
    ],
    abnormalities: [
      'Discharge or strong, offensive odors emanating from the ears',
      'Cloudiness or redness in the eyes (often indicative of conjunctivitis or cataracts)',
      'Offensive smell from the buccal cavity',
      'Obvious limb deformity or lameness during locomotion'
    ],
    abnormalityVisuals: [
      { label: 'Corneal Cloudiness', imageUrl: 'https://images.unsplash.com/photo-1537151608828-ea2b11777ee8?auto=format&fit=crop&q=80&w=400' },
      { label: 'Aural Discharge', imageUrl: 'https://images.unsplash.com/photo-1534361960057-19889db9621e?auto=format&fit=crop&q=80&w=400' }
    ],
    diagnosticImages: [
      {
        category: 'Visual Abnormalities',
        images: [
          { label: 'Corneal Cloudiness', imageUrl: 'https://images.unsplash.com/photo-1537151608828-ea2b11777ee8?auto=format&fit=crop&q=80&w=400' },
          { label: 'Aural Discharge', imageUrl: 'https://images.unsplash.com/photo-1534361960057-19889db9621e?auto=format&fit=crop&q=80&w=400' }
        ]
      },
      {
        category: 'Anatomical Diagrams',
        images: [
          { 
            label: 'Canine Skeletal Structure', 
            imageUrl: 'https://images.unsplash.com/photo-1543466835-00a7907e9de1?auto=format&fit=crop&q=80&w=400',
            hotspots: [
              { x: 75, y: 50, label: 'Stifle Joint', description: 'Evaluation during locomotion helps identify patellar luxation or cranial cruciate ligament rupture.' },
              { x: 85, y: 40, label: 'Coxofemoral Joint', description: 'Common site for canine hip dysplasia, especially in large breeds.' }
            ]
          },
          { 
            label: 'Gastric Dilatation-Volvulus (GDV)', 
            imageUrl: 'https://images.unsplash.com/photo-1601758066596-f64e29ccae75?auto=format&fit=crop&q=80&w=400',
            hotspots: [
              { x: 40, y: 50, label: 'Stomach', description: 'Prone to twisting/volvulus in deep-chested breeds, constituting an acute emergency.' }
            ]
          }
        ]
      }
    ],
    scientificDetails: 'Canine physiological parameters have uniquely wide reference ranges due to extreme selective breeding, resulting in vast variations in size and morphology. Diagnostic challenges often correlate with breed predispositions (e.g., brachycephalic airway syndrome, gastric dilation-volvulus in deep-chested breeds, or degenerative joint conditions). Their cardiovascular system features a notable resting respiratory sinus arrhythmia (heart rate increases upon inspiration). Evaluation of leg conformation during locomotion helps identify orthopedic irregularities like patellar luxation or hip dysplasia. Core wellness markers involve assessing hydration via skin turgor and capillary refill time.',
    examinationMethods: [
      'Respiration: Count breaths per minute by observing the chest and flank area.',
      'Pulse: Placed via the femoral artery inside the hind limb halfway between the stifle and hip joint.',
      'Temperature: Typically through the rectum using a standardized veterinary clinical thermometer.'
    ]
  },
  {
    id: 'cat',
    name: 'Cat',
    scientificName: 'Felis catus',
    category: 'Pet',
    imageUrl: 'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?auto=format&fit=crop&q=80&w=800',
    searchQuery: 'veterinary clinical examination cat feline',
    vitals: {
      respiratory: { min: 20, max: 30, unit: 'breaths/min' },
      pulse: { min: 100, max: 140, unit: 'beats/min', notes: 'Adults: 100-120, Young: 130-140' },
      temperature: { min: 38, max: 40.0, unit: '°C', notes: 'Adult: 38-39.5°C, Young: 38.5-40°C' }
    },
    generalSigns: [
      'Active and alert attitude',
      'Inside of ears clean and odorless',
      'Clean, bright eyes lacking discharge',
      'Hair must be free from fleas, ticks, scabs, and unexplained loss'
    ],
    abnormalities: [
      'Unduly swollen abdomen in kittens frequently denotes high endoparasite loads',
      'Soft faeces or frank evidence of diarrhea',
      'Nasal discharge or sneezing suggestive of upper respiratory disease',
      'Lameness or obvious visible deformity'
    ],
    abnormalityVisuals: [
      { label: 'Gingival Inflammation', imageUrl: 'https://images.unsplash.com/photo-1513360371669-4adf3dd7dff8?auto=format&fit=crop&q=80&w=400' },
      { label: 'Ocular Exudate', imageUrl: 'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?auto=format&fit=crop&q=80&w=400' }
    ],
    diagnosticImages: [
      {
        category: 'Visual Abnormalities',
        images: [
          { label: 'Gingival Inflammation', imageUrl: 'https://images.unsplash.com/photo-1513360371669-4adf3dd7dff8?auto=format&fit=crop&q=80&w=400' },
          { label: 'Ocular Exudate', imageUrl: 'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?auto=format&fit=crop&q=80&w=400' }
        ]
      },
      {
        category: 'Anatomical Diagrams',
        images: [
          { 
            label: 'Feline Renal System', 
            imageUrl: 'https://images.unsplash.com/photo-1513360371669-4adf3dd7dff8?auto=format&fit=crop&q=80&w=400',
            hotspots: [
              { x: 60, y: 50, label: 'Kidneys', description: 'Chronic kidney disease (CKD) is exceptionally common in aging felines.' }
            ]
          },
          { 
            label: 'Respiratory Tract Focus', 
            imageUrl: 'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?auto=format&fit=crop&q=80&w=400',
            hotspots: [
              { x: 30, y: 30, label: 'Nares', description: 'Central to flagging pervasive feline upper respiratory viral infections.' }
            ]
          }
        ]
      }
    ],
    scientificDetails: 'Feline physiology is characterized by obligate carnivory, requiring specific dietary needs like taurine and arginine. A major diagnostic challenge is their evolutionary trait to profoundly mask clinical signs of illness and pain until diseases are advanced. Chronic kidney disease and hyperthyroidism are exceptionally common physiological challenges in aging felines. Nasal and ocular observations are central to flagging upper respiratory viral infections. Healthy mucous membranes remain bright pink; an inflamed gumline identifies stomatitis or resorptive lesions. Because cats frequently hide stress, heart rates observed in clinic often reflect stress-induced tachycardia rather than resting baselines.',
    examinationMethods: [
      'Respiration: Visually counting chest and flank excursions per minute.',
      'Pulse: Palpating the femoral artery on the medial aspect of the hind limb.',
      'Temperature: Core temperature evaluated via rectum.'
    ]
  },
  {
    id: 'rabbit',
    name: 'Rabbit',
    scientificName: 'Oryctolagus cuniculus',
    category: 'Pet',
    imageUrl: 'https://images.unsplash.com/photo-1585110396000-c9fd4e4e5030?auto=format&fit=crop&q=80&w=800',
    searchQuery: 'handling and examining a rabbit vet',
    vitals: {
      respiratory: { min: 50, max: 60, unit: 'breaths/min' },
      pulse: { min: 120, max: 150, unit: 'beats/min' },
      temperature: { min: 38.5, max: 40.0, unit: '°C' }
    },
    generalSigns: [
      'Alertness, interest, and innate curiosity',
      'Regular self-grooming behavior',
      'Shiny smooth, clear fur without any bare areas',
      'Normal caecotrophy and balanced eating and drinking'
    ],
    abnormalities: [
      'Ear mange or presence of excessive mites',
      'Sneezing, coughing, or nasal discharge',
      'Swelling or abscesses indicative of Pasteurella infections',
      'Abdominal distension and soft faeces around the anus'
    ],
    abnormalityVisuals: [
      { label: 'Psoroptes Cuniculi (Ear Mites)', imageUrl: 'https://images.unsplash.com/photo-1585110396000-c9fd4e4e5030?auto=format&fit=crop&q=80&w=400' },
      { label: 'Abscessations', imageUrl: 'https://images.unsplash.com/photo-1518717758536-85ae29035b6d?auto=format&fit=crop&q=80&w=400' }
    ],
    diagnosticImages: [
      {
        category: 'Visual Abnormalities',
        images: [
          { label: 'Psoroptes Cuniculi (Ear Mites)', imageUrl: 'https://images.unsplash.com/photo-1585110396000-c9fd4e4e5030?auto=format&fit=crop&q=80&w=400' },
          { label: 'Abscessations', imageUrl: 'https://images.unsplash.com/photo-1518717758536-85ae29035b6d?auto=format&fit=crop&q=80&w=400' }
        ]
      },
      {
        category: 'Anatomical Diagrams',
        images: [
          { 
            label: 'Lagomorph Digestive Tract', 
            imageUrl: 'https://images.unsplash.com/photo-1585110396000-c9fd4e4e5030?auto=format&fit=crop&q=80&w=400',
            hotspots: [
              { x: 50, y: 60, label: 'Cecum', description: 'Unique high-fiber hindgut fermentation site; disruption rapidly leads to GI stasis.' }
            ]
          },
          { 
            label: 'Skeletal Fragility Points', 
            imageUrl: 'https://images.unsplash.com/photo-1518717758536-85ae29035b6d?auto=format&fit=crop&q=80&w=400',
            hotspots: [
              { x: 70, y: 40, label: 'Lumbar Spine', description: 'Extremely fragile compared to powerful hind musculature; prone to luxation or fractures if mishandled.' }
            ]
          }
        ]
      }
    ],
    scientificDetails: 'Lagomorph health strictly hinges on continuous gastrointestinal motility and their unique high-fiber hindgut fermentation. Normal caecotrophy (ingestion of nutrient-rich cecotropes) is required for sound nutrition, and disruption signals severe gastrointestinal stasis—a primary diagnostic emergency. Because rabbits are obligate nasal breathers, any nasal discharge (\'snuffles\') or mouth breathing points to critically deleterious respiratory anomalies like Pasteurellosis. Their extraordinarily fragile, lightweight skeleton compared to their powerful hind musculature necessitates meticulous handling to prevent iatrogenic spinal luxation or fractures during examination.',
    examinationMethods: [
      'Respiration: Assessed via direct visual observance of nostril flaring and thoracic movement.',
      'Pulse: Auscultation over the thoracic region or palpation of central arteries.',
      'Temperature: Rectal evaluation (requires careful physical restraint to avoid spinal injury).'
    ]
  },
  {
    id: 'poultry',
    name: 'Poultry',
    scientificName: 'Gallus gallus domesticus',
    category: 'Poultry',
    imageUrl: 'https://images.unsplash.com/photo-1548509925-0e7ea5100ce5?auto=format&fit=crop&q=80&w=800',
    searchQuery: 'veterinary examination chicken poultry',
    vitals: {
      respiratory: { min: 12, max: 30, unit: 'breaths/min' },
      pulse: { min: 140, max: 180, unit: 'beats/min' },
      temperature: { min: 40.5, max: 42.0, unit: '°C' }
    },
    generalSigns: [
      'Clear comb and wattle free from wharts',
      'Clean, glossy feathers uniformly directed',
      'Strong, sound legs without excessive scaling',
      'High activity level characterized by searching for food'
    ],
    abnormalities: [
      'Wharts on the comb and wattle hinting at avian pox',
      'Scaly leg condition caused by burrowing mites',
      'Nasal discharge from the nares',
      'Roughened or fluffed feathers signalling lethargy or fever'
    ],
    abnormalityVisuals: [
      { label: 'Comb Lesions', imageUrl: 'https://images.unsplash.com/photo-1548509925-0e7ea5100ce5?auto=format&fit=crop&q=80&w=400' },
      { label: 'Fluffed/Ruffled Plumage', imageUrl: 'https://images.unsplash.com/photo-1560064227-2fa56baee4e4?auto=format&fit=crop&q=80&w=400' }
    ],
    diagnosticImages: [
      {
        category: 'Visual Abnormalities',
        images: [
          { label: 'Comb Lesions', imageUrl: 'https://images.unsplash.com/photo-1548509925-0e7ea5100ce5?auto=format&fit=crop&q=80&w=400' },
          { label: 'Fluffed/Ruffled Plumage', imageUrl: 'https://images.unsplash.com/photo-1560064227-2fa56baee4e4?auto=format&fit=crop&q=80&w=400' }
        ]
      },
      {
        category: 'Anatomical Diagrams',
        images: [
          { 
            label: 'Avian Air Sac System', 
            imageUrl: 'https://images.unsplash.com/photo-1548509925-0e7ea5100ce5?auto=format&fit=crop&q=80&w=400',
            hotspots: [
              { x: 50, y: 50, label: 'Air Sacs', description: 'Nine air sacs enable continuous unidirectional airflow, increasing vulnerability to aerosolized toxins.' }
            ]
          },
          { 
            label: 'Cloacal Anatomy', 
            imageUrl: 'https://images.unsplash.com/photo-1560064227-2fa56baee4e4?auto=format&fit=crop&q=80&w=400',
            hotspots: [
              { x: 80, y: 60, label: 'Cloaca', description: 'Joint exit for GI, urinary, and reproductive systems, complicating diagnostics.' }
            ]
          }
        ]
      }
    ],
    scientificDetails: 'Avian physiology differs profoundly from mammals; they possess a unique respiratory system with nine air sacs and non-expanding lungs, enabling continuous unidirectional airflow. This makes them highly susceptible to aerosolized toxins and respiratory pathogens (like Mycoplasma or Avian Influenza), framing a key diagnostic challenge. Poultry evaluation often focuses on rapid visual screens suited for flocks. Comb and wattle coloration closely matches vascular health, hydration, and disease status. The presence of a cloaca serves as a joint exit for gastrointestinal, urinary, and reproductive systems, complicating diagnostics regarding the source of abnormal discharges. Normal core temperatures border 41°C, functioning organically as a high-metabolism pathogen barrier.',
    examinationMethods: [
      'Respiration: Flank and respiratory distress observation.',
      'Pulse: Primarily monitored via direct heart auscultation or specific arterial palpation.',
      'Temperature: Insert the thermometer 10 to 20 mm into the cloaca smoothly to retrieve readings.'
    ]
  }
];
