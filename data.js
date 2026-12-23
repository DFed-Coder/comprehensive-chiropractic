/* ==========================================================================
   Comprehensive Chiropractic & Sports Performance — Complete Structured Data
   All authentic clinic data from cchiropractic.com, organized & modernized.
   ========================================================================== */

window.CCSP_DATA = {
  spineNav: [
    { id: 'hero', tab: 'home', code: 'C1', region: 'Cervical', label: 'Overview', boneLabel: 'Overview', sub: 'Eureka Chiropractic & Sports', color: '#0E7490' },
    { id: 'trending', tab: 'care', code: 'C2', region: 'Cervical', label: 'Trending Therapies', boneLabel: 'Modern Therapies', sub: 'Dry Needling · Laser · RPW · DTS', color: '#0E7490' },
    { id: 'chiropractic', tab: 'care', code: 'C3', region: 'Cervical', label: 'Chiropractic Care', boneLabel: 'Chiropractic Care', sub: '7 Hands-On & Instrument Methods', color: '#0E7490' },
    { id: 'conditions', tab: 'care', code: 'C4', region: 'Cervical', label: 'Conditions Treated', boneLabel: 'Conditions', sub: 'Interactive Relief Matcher', color: '#0E7490' },

    { id: 'specialties', tab: 'specialties', code: 'T2', region: 'Thoracic', label: 'Scoliosis & TPI Golf', boneLabel: 'Scoliosis & Golf', sub: 'SpineCor® Bracing & Titleist®', color: '#1E6091' },
    { id: 'knee-protocol', tab: 'specialties', code: 'T5', region: 'Thoracic', label: 'Chronic Knee Pain', boneLabel: 'Chronic Knee Pain', sub: 'Non-Surgical Restore Protocol', color: '#1E6091' },
    { id: 'training', tab: 'training', code: 'T8', region: 'Thoracic', label: 'Sports & Training', boneLabel: 'Sports & Training', sub: 'Structure CCSP Plans & Coaches', color: '#1E6091' },
    { id: 'studio', tab: 'studio', code: 'T11', region: 'Thoracic', label: 'The Studio', boneLabel: 'The Studio', sub: 'Yoga · Pilates · Massage Upstairs', color: '#1E6091' },

    { id: 'team', tab: 'patients', code: 'L1', region: 'Lumbar', label: 'Doctors & Team', boneLabel: 'Doctors & Team', sub: 'Feder · Gorman · Benton & Staff', color: '#0F766E' },
    { id: 'new-patients', tab: 'patients', code: 'L3', region: 'Lumbar', label: 'New Patients', boneLabel: 'New Patients', sub: 'First Visit · Intake · Insurance · VA', color: '#0F766E' },
    { id: 'testimonials', tab: 'home', code: 'L5', region: 'Lumbar', label: 'Patient Stories', boneLabel: 'Patient Stories', sub: 'Verified Eureka Reviews', color: '#0F766E' },

    { id: 'resources', tab: 'resources', code: 'S1', region: 'Sacral', label: 'FAQs & Glossary', boneLabel: 'FAQs & Glossary', sub: 'Knowledge Hub & Clinical Articles', color: '#B46B46' },
    { id: 'nutrition', tab: 'specialties', code: 'S2', region: 'Sacral', label: 'Nutrition & Store', boneLabel: 'Nutrition & Store', sub: 'Fullscript & Targeted Support', color: '#B46B46' },
    { id: 'contact', tab: 'resources', code: 'S3', region: 'Sacral', label: 'Locations & Book', boneLabel: 'Book & Hours', sub: 'Hours · Maps · Schedule Now', color: '#B46B46' }
  ],

  trendingTherapies: [
    {
      id: 'dry-needling',
      badge: 'Most Requested',
      tag: 'Neuromuscular Reset',
      title: 'Trigger Point Dry Needling',
      shortDesc: 'Precision thin-filament needles release stubborn muscle knots, trigger a restorative twitch response, boost blood flow, and break chronic pain cycles.',
      duration: '15–25 min',
      nonInvasive: 'Western Musculoskeletal Medicine',
      providers: 'Dr. Caleb Gorman, D.C. & Dr. Jordan Benton, D.C., M.S.',
      fullDesc: 'Dry needling uses ultra-thin monofilament needles to target myofascial trigger points—tight knots in muscle tissue that restrict mobility and radiate pain. Unlike traditional acupuncture, dry needling is rooted in Western musculoskeletal anatomy and neurophysiology, creating a local twitch response that resets neuromuscular tension and accelerates natural tissue healing.',
      benefits: [
        'Releases deep myofascial trigger points unreachable by manual pressure alone',
        'Rapidly restores range of motion for athletes, runners, and desk workers',
        'Increases local blood flow and breaks persistent pain-spasm cycles',
        'Pairs seamlessly with DNS rehabilitation and chiropractic adjustments'
      ],
      conditions: ['Chronic Neck & Shoulder Tightness', 'Low Back Spasms', 'Sciatica & Piriformis Syndrome', 'Running & Sports Overuse', 'Plantar Fasciitis', 'Tennis & Golfer’s Elbow'],
      serviceValue: 'Chiropractic Care'
    },
    {
      id: 'shockwave-rpw',
      badge: 'Fast 10-Min Recovery',
      tag: 'Acoustic Wave Therapy',
      title: 'Shockwave / RPW Therapy',
      shortDesc: 'High-energy acoustic radial pressure waves stimulate connective tissue repair, boost microcirculation, and resolve stubborn tendonitis without drugs or surgery.',
      duration: '~10 min / session (4–6 sessions)',
      nonInvasive: 'Non-Invasive · No Downtime',
      providers: 'Full Clinical Team',
      fullDesc: 'Radial Pressure Wave (RPW) Shockwave Therapy (also known as ESWT) delivers targeted acoustic waves that generate therapeutic oscillations deep in damaged tissue. It activates connective tissue remodeling, temporarily increases local blood flow, and breaks up calcifications or stubborn scar tissue—often producing noticeable relief in just minutes.',
      benefits: [
        'Short ~10-minute treatment sessions that cover large or stubborn areas',
        'Non-invasive drug-free alternative with no known significant adverse effects',
        'Typically requires 4–6 treatments (up to 8 for chronic tendon issues)',
        'Comfortable over healthy tissue; mild thumping/soreness only over dysfunctional spots'
      ],
      conditions: ['Plantar Fasciitis & Heel Pain', 'Achilles Tendonitis', 'Shoulder & Rotator Cuff Pain', 'Trapezius Tension', 'Tennis / Golfer’s Elbow', 'Knee & Hip Tendonitis'],
      quote: {
        text: 'How is this even possible after only one treatment? I’ve been in therapy for months, had injections, been on medication—and now I feel great after one treatment.',
        author: 'Diane · Cervical Spine Degeneration Patient'
      },
      serviceValue: 'Chiropractic Care'
    },
    {
      id: 'laser-therapy',
      badge: 'Drug-Free Cellular Healing',
      tag: 'Photobiomodulation',
      title: 'Lightforce® Deep Tissue Laser',
      shortDesc: 'Clinically proven Class IV laser energy triggers a photochemical cellular response to calm inflammation and accelerate tissue regeneration.',
      duration: '8–15 min',
      nonInvasive: 'Soothing Warmth · Zero Side Effects',
      providers: 'Full Clinical Team',
      fullDesc: 'Lightforce® Deep Tissue Laser Therapy uses targeted wavelengths of light to penetrate deep into injured muscles, discs, nerves, and joints. By stimulating mitochondrial ATP production (photobiomodulation), it speeds up tissue repair and reduces pain and swelling without medications, injections, or surgery.',
      benefits: [
        'Scientifically proven to reduce inflammation and accelerate cellular healing',
        'Gentle, soothing warmth—safe for acute injuries and sensitive joints',
        'No medication side effects or post-session recovery downtime',
        'Effective for both superficial wounds/sprains and deep spinal disc inflammation'
      ],
      conditions: ['Sciatica & Disc Herniations', 'Cervical & Lumbar Spine Pain', 'Muscle Spasms & Sprains', 'Knee, Foot & Ankle Pain', 'Wrist & Carpal Tunnel Pain', 'Plantar Fasciitis & Wound Therapy'],
      serviceValue: 'Laser Therapy'
    },
    {
      id: 'spinal-decompression',
      badge: 'Non-Surgical Disc Care',
      tag: 'DTS Traction System',
      title: 'DTS Spinal Decompression',
      shortDesc: 'Computer-guided gentle spinal decompression relieves pressure on herniated or bulging discs, calming pinched nerves and chronic sciatica.',
      duration: '15–20 min (Custom Plan)',
      nonInvasive: 'Gentle · Computer-Controlled',
      providers: 'Full Clinical Team',
      fullDesc: 'DTS Spinal Decompression Therapy® modernizes centuries-old traction principles into a safe, precision in-office therapy used by over 50,000 patients annually. By creating controlled negative intradiscal pressure, it helps retract bulging disc material, improves nutrient exchange, and takes pressure off compressed spinal nerves.',
      benefits: [
        'Non-surgical, drug-free alternative for disc herniations and sciatica',
        'Previously hospital-based technology now delivered safely in our Eureka clinic',
        'Individualized treatment plans calibrated to your comfort and spinal imaging',
        'Supports long-term disc hydration and joint mobility alongside rehab exercises'
      ],
      conditions: ['Herniated & Bulging Discs', 'Sciatica & Radiating Leg Pain', 'Degenerative Disc Disease', 'Spinal Stenosis', 'Chronic Neck & Low Back Arthritis', 'Pinched Nerves'],
      serviceValue: 'Spinal Decompression'
    },
    {
      id: 'sports-soft-tissue',
      badge: 'Pro-Athlete Standard',
      tag: 'ART · Graston · DNS · SFMA',
      title: 'Elite Sports Soft-Tissue & Rehab',
      shortDesc: 'The exact movement assessments and soft-tissue systems our doctors use with XFL Battlehawks players, college athletes, and local runners.',
      duration: 'Integrated with Care',
      nonInvasive: 'Functional Movement & Manual Therapy',
      providers: 'Dr. Feder · Dr. Gorman · Dr. Benton',
      fullDesc: 'Modern chiropractic goes far beyond quick adjustments. We combine Active Release Technique® (ART), Graston stainless-steel instrument-assisted mobilization, Dynamic Neuromuscular Stabilization (DNS), Selective Functional Movement Assessment (SFMA), and running Gait Analysis to fix the root biomechanical cause of recurring injury.',
      benefits: [
        'Breaks down stubborn scar tissue and fascial adhesions in muscles, tendons & ligaments',
        'Re-trains core stability and neurological movement patterns via DNS & SFMA',
        'Specialized running gait analysis and sports rehabilitation led by athletic doctors',
        'Trusted by collegiate athletes, runners, golfers, and XFL St. Louis Battlehawks'
      ],
      conditions: ['IT Band Syndrome & Shin Splints', 'Rotator Cuff & Shoulder Impingement', 'Carpal Tunnel & Repetitive Strain', 'Post-Surgical Scar Mobility', 'Running Mechanics & Overuse', 'Athletic Performance Plateaus'],
      serviceValue: 'Sports Performance'
    },
    {
      id: 'restore-knee',
      badge: 'FDA-Cleared Protocol',
      tag: 'PEMF · Infrared · Nutrition',
      title: 'Restore Knee Pain Protocol',
      shortDesc: 'A comprehensive 3-pillar non-surgical protocol combining Atomic Spin PEMF, wearable Electromagnetic Infrared, and targeted joint nutrition.',
      duration: 'Personalized Multi-Phase Plan',
      nonInvasive: 'Non-Surgical Alternative',
      providers: 'Eureka Clinic Team (Ask for Brooklyn)',
      fullDesc: 'Designed for osteoarthritis, bone spurs, degenerative arthritis, and trauma-related knee pain, our Restore Protocol evaluates structural, neurologic, and metabolic factors. By pairing high-intensity PEMF Atomic Spin therapy, BluePrint Electromagnetic Infrared home therapy (peer-reviewed studies show up to 90% knee pain reduction), and nitric-oxide joint nutrition, we help patients avoid surgery and regain active mobility.',
      benefits: [
        'Atomic Spin PEMF quiets abnormal pain nerve networks stuck in chronic inflammation',
        'Wearable Electromagnetic Infrared boosts cellular ATP and circulation at home',
        'Advanced metabolic & nitric-oxide nutrition fuels joint and cartilage recovery',
        'Noticeable comfort and mobility gains often seen within the first few sessions'
      ],
      conditions: ['Knee Osteoarthritis', 'Bone Spurs & Degenerative Arthritis', 'Trauma-Related Knee Pain', 'Knee Locking, Grinding & Popping', 'Joint Instability & Stiffness', 'Radiating Hip & Back Compensation'],
      serviceValue: 'Injury Treatment'
    }
  ],

  chiropracticTechniques: [
    {
      num: '01',
      name: 'Diversified Manual Adjustment',
      category: 'Spinal Alignment',
      desc: 'The gold-standard hands-on chiropractic adjustment restoring proper joint motion, relieving nerve interference, and rebalancing spinal mechanics.'
    },
    {
      num: '02',
      name: 'Active Release Technique® (ART)',
      category: 'Soft Tissue',
      desc: 'Patented movement-based soft-tissue system targeting muscles, tendons, ligaments, fascia, and nerves for headaches, sciatica, carpal tunnel, shin splints, and sports overuse.'
    },
    {
      num: '03',
      name: 'Decompression Traction System (DTS)',
      category: 'Disc Relief',
      desc: 'Targeted motorized spinal decompression gently unloading compressed cervical and lumbar discs for herniations, bulges, stenosis, and nerve pain.'
    },
    {
      num: '04',
      name: 'Graston Technique®',
      category: 'Instrument Assisted',
      desc: 'Specialized stainless-steel instruments detect and break down scar tissue and fascial restrictions—ideal for tendinitis, plantar fasciitis, IT band syndrome, and post-surgical scars.'
    },
    {
      num: '05',
      name: 'Activator Method®',
      category: 'Gentle Low-Force',
      desc: 'Quick, precise, gentle impulse instrument adjustment with zero twisting or cracking—ideal for children, seniors, and patients preferring ultra-gentle care.'
    },
    {
      num: '06',
      name: 'Cox Flexion-Distraction',
      category: 'Gentle Decompression',
      desc: 'Specialized rhythmic table decompression that gently realigns the spine and decompresses discs for back, neck, shoulder, hip pain, or post-surgical rehab.'
    },
    {
      num: '07',
      name: 'Dynamic Neuromuscular Stabilization (DNS)',
      category: 'Movement Rehab',
      desc: 'Developmental kinesiology system retraining deep core stability, breathing mechanics, and brain-to-muscle coordination so your adjustments actually hold.'
    }
  ],

  conditions: [
    { name: 'Low Back Pain & Spasms', region: 'spine', therapies: ['Diversified Adjustment', 'DTS Decompression', 'Dry Needling', 'Deep Tissue Laser'] },
    { name: 'Neck Pain & Tech Neck', region: 'spine', therapies: ['Diversified / Activator', 'Dry Needling', 'Shockwave RPW', 'DNS Stability'] },
    { name: 'Sciatica & Pinched Nerves', region: 'spine', therapies: ['DTS Decompression', 'Cox Flexion-Distraction', 'Deep Tissue Laser', 'ART'] },
    { name: 'Herniated & Bulging Discs', region: 'spine', therapies: ['DTS Decompression', 'Cox Flexion-Distraction', 'Deep Tissue Laser'] },
    { name: 'Spinal Stenosis & Arthritis', region: 'spine', therapies: ['Cox Flexion-Distraction', 'Activator Method', 'Deep Tissue Laser'] },
    { name: 'Adolescent & Adult Scoliosis', region: 'spine', therapies: ['SpineCor® Dynamic Bracing', '3-Exam Scoliosis Evaluation', 'DNS Rehab'] },

    { name: 'Headaches & Migraines', region: 'head', therapies: ['Cervical Adjustment', 'Active Release (ART)', 'Dry Needling', 'Massage Therapy'] },
    { name: 'Whiplash & Auto Accidents', region: 'head', therapies: ['Gentle Activator / Cox', 'Deep Tissue Laser', 'Soft-Tissue Rehab'] },
    { name: 'Jaw Pain & TMJ Tension', region: 'head', therapies: ['Soft-Tissue Release', 'Deep Tissue Laser', 'Cervical Alignment'] },

    { name: 'Chronic Knee Pain & Osteoarthritis', region: 'extremities', therapies: ['Restore Protocol (PEMF + Infrared)', 'Shockwave RPW', 'Deep Tissue Laser', 'Rehab'] },
    { name: 'Plantar Fasciitis & Heel Pain', region: 'extremities', therapies: ['Shockwave RPW', 'Graston Technique', 'Deep Tissue Laser', 'Gait Analysis'] },
    { name: 'Shoulder Pain & Frozen Shoulder', region: 'extremities', therapies: ['Active Release (ART)', 'Shockwave RPW', 'Dry Needling', 'Pilates Mobility'] },
    { name: 'Carpal Tunnel & Wrist Pain', region: 'extremities', therapies: ['Active Release (ART)', 'Graston Technique', 'Deep Tissue Laser'] },
    { name: 'Hip & SI Joint Pain', region: 'extremities', therapies: ['Cox Flexion-Distraction', 'Diversified Adjustment', 'DNS & Pilates'] },
    { name: 'Foot, Ankle & Achilles Pain', region: 'extremities', therapies: ['Shockwave RPW', 'Deep Tissue Laser', 'Gait Analysis'] },

    { name: 'Runner’s Knee, Shin Splints & IT Band', region: 'sports', therapies: ['Gait Analysis', 'Graston Technique', 'ART', 'Dry Needling'] },
    { name: 'Tennis & Golfer’s Elbow', region: 'sports', therapies: ['Shockwave RPW', 'ART', 'Graston Technique', 'TPI Golf Screening'] },
    { name: 'Athletic Sprains & Muscle Strains', region: 'sports', therapies: ['Deep Tissue Laser', 'Dry Needling', 'Blueprint Sports Rehab'] },
    { name: 'Golf Swing Limitations', region: 'sports', therapies: ['TPI® Medical Screening', 'Custom Home Program', 'Structure CCSP Training'] },

    { name: 'Fibromyalgia & Chronic Pain', region: 'wholebody', therapies: ['Gentle Activator Method', 'Deep Tissue Laser', 'Nutrition Support', 'The Studio Yoga/Massage'] },
    { name: 'Workers Compensation Injuries', region: 'wholebody', therapies: ['Comprehensive Chiropractic', 'Injury Rehabilitation', 'Functional Training'] },
    { name: 'Veterans Musculoskeletal Care', region: 'wholebody', therapies: ['VA Community Care Chiropractic', 'Sports Rehab', 'Spinal Care'] },
    { name: 'Wellness, Posture & Prevention', region: 'wholebody', therapies: ['Maintenance Adjustments', 'Pilates & Yoga', 'Nutrition Consults', 'Small Group Training'] }
  ],

  doctors: [
    {
      photo: 'assets/team/dr-feder.jpg',
      photoPos: '50% 14%',
      name: 'Dr. Patrick Feder, D.C.',
      role: 'Founder & Owner · Since 1997',
      education: 'Doctor of Chiropractic, Logan College of Chiropractic (Chesterfield, MO) · Rockhurst College & UMSL',
      credentials: ['Diversified Technique', 'Active Release Technique® (ART)', 'Graston Technique', 'Certified Scoliosis Specialist (SpineCor®)', 'Titleist® Performance Institute (TPI) Certified', 'Myofascial Release'],
      bio: 'A Eureka native and proud part of the community for over 40 years, Dr. Patrick Feder founded Comprehensive Chiropractic in 1997 in an 800-square-foot office with two tables and a vision to treat the whole person. Together with his wife Julie and their three children—all Eureka High School alumni—he built one of the St. Louis area’s most respected chiropractic, scoliosis, and sports performance centers.',
      community: 'Eureka Chamber of Commerce member since 1997 (Board of Directors 2000–Present), Chairman of the Board for the Eureka Fire Protection District, and regular F3 early-morning workout participant.'
    },
    {
      photo: 'assets/team/dr-gorman.jpg',
      photoPos: '50% 12%',
      name: 'Dr. Caleb Gorman, D.C.',
      role: 'Chiropractor & Sports Rehab Specialist',
      education: 'Doctor of Chiropractic, Logan University (Chesterfield, MO) · B.S. Exercise Science, Central Christian College',
      credentials: ['Active Release Technique® (ART)', 'Dynamic Neuromuscular Stabilization (DNS)', 'Selective Functional Movement Assessment (SFMA)', 'Trigger Point Dry Needling'],
      bio: 'A former four-year All-Conference collegiate baseball player and two-year anatomy & neuroanatomy tutor in Logan University’s Cadaver Lab, Dr. Gorman brings deep anatomical precision to every visit. His clinical experience spans neurological rehab at Paraquad’s Health & Wellness Center (spinal cord injury, stroke, cerebral palsy, Parkinson’s), collegiate St. Louis athletes, and treating the XFL’s St. Louis Battlehawks.',
      community: 'Lives right in Eureka with his family and dog Jade; stays active playing golf, volleyball, and softball.'
    },
    {
      photo: 'assets/team/dr-benton.jpg',
      photoPos: '50% 10%',
      name: 'Dr. Jordan Benton, D.C., M.S.',
      role: 'Chiropractor & Sports Rehabilitation',
      education: 'Doctor of Chiropractic & M.S. in Sports Rehabilitation, Logan University · B.S. Exercise Science, Webster University',
      credentials: ['M.S. Sports Rehabilitation', 'Dynamic Neuromuscular Stabilization (DNS)', 'Trigger Point Dry Needling', 'Running Gait Analysis', 'Functional Movement Rehab'],
      bio: 'A collegiate cross country and track athlete at Webster University who still trains daily, Dr. Benton combines his Doctorate of Chiropractic with a Master’s in Sports Rehabilitation. He specializes in functional movement, injury recovery, sports performance, and keeping runners pain-free and performing at their best.',
      community: 'Enjoys working out, running, disc golf, renovating his home, and spending time with friends, his dog, and two tabby cats.'
    }
  ],

  supportTeam: [
    { name: 'Julie', role: 'Clinic Administrator', group: 'Clinic Team', photo: 'assets/team/julie.jpg', photoPos: '54% 16%', detail: 'Co-steward of our warm, welcoming Eureka family clinic since 1997.' },
    { name: 'Jeanne', role: 'Billing & Insurance Specialist', group: 'Clinic Team', photo: 'assets/team/jeanne.jpg', photoPos: '48% 18%', detail: 'Guides patients seamlessly through insurance benefits, VA care, and payment plans.' },
    { name: 'Selena', role: 'Front Desk Coordinator', group: 'Clinic Team', photo: 'assets/team/selena.jpg', photoPos: '53% 16%', detail: 'Welcomes every visitor like a guest and keeps scheduling effortless.' },
    { name: 'Brooklyn', role: 'Patient & Knee Protocol Coordinator', group: 'Clinic Team', detail: 'Your point of contact for Chronic Knee Pain evaluations at (636) 938-9310.' },
    { name: 'Maggie Robinson, LMT', role: 'Lead Massage Therapist', group: 'The Studio', photo: 'assets/team/maggie.jpg', photoPos: '50% 8%', detail: 'Custom therapeutic massage from relaxation to deep tissue & cupping.', link: 'https://www.vagaro.com/mrlybs', linkLabel: 'Book on Vagaro' },
    { name: 'Maureen', role: 'Pilates Instructor', group: 'The Studio', photo: 'assets/team/maureen.jpg', photoPos: '50% 5%', detail: 'Teaches Classic Pilates Method for core support, balance, SI joint & shoulder relief.', link: 'https://clients.mindbodyonline.com/classic/mainclass?studioid=3123', linkLabel: 'Schedule Class' },
    { name: 'Coach Kevin Dineen', role: 'Personal Trainer', group: 'Structure CCSP', photo: 'assets/team/kevin.jpg', photoPos: '50% 0%', detail: '60-min 1-on-1 training for strength, weight loss, posture & injury recovery at Structure CCSP.' }
  ],

  trainingPlans: {
    memberships: [
      {
        name: 'Small Group 1x / Week',
        price: '$200',
        period: '/ month',
        highlight: false,
        desc: '1 personalized semi-private session per week backed by our clinicians.',
        features: ['1 semi-private session / week', 'Unlimited Structure CCSP gym access', '15% off cash Chiropractic services', '15% off Coach’s Coffee or Luigi’s Olive Oil']
      },
      {
        name: 'Small Group 2x / Week',
        price: '$360',
        period: '/ month',
        highlight: true,
        badge: 'Most Popular',
        desc: 'Individualized coaching in small groups (up to 6) for consistent strength & mobility.',
        features: ['2 semi-private sessions / week', 'Unlimited Structure CCSP gym access', '15% off cash Chiropractic services', '15% off Coach’s Coffee or Luigi’s Olive Oil']
      },
      {
        name: 'Small Group 3x / Week',
        price: '$585',
        period: '/ month',
        highlight: false,
        desc: 'High-frequency athletic coaching for rapid transformation and peak performance.',
        features: ['3 semi-private sessions / week', 'Unlimited Structure CCSP gym access', '15% off cash Chiropractic services', '15% off Coach’s Coffee or Luigi’s Olive Oil']
      },
      {
        name: '10-Pass Punch Card',
        price: '$175',
        period: '/ month',
        highlight: false,
        desc: 'Flexible access for self-directed schedules and class variety.',
        features: ['10 flexible training passes', 'Clinician-backed training environment', 'Individual registration (non-shareable)']
      }
    ],
    sessions: [
      { name: '1-on-1 (60 Min) w/ Coach Kevin Dineen', price: '$300', location: '86 Hilltop Village Center Dr', note: 'Comprehensive strength, mobility, posture & injury-recovery coaching.' },
      { name: 'Semi-Private 1-on-1 Session', price: '$85', location: '113 West 5th Street', note: 'Focused functional conditioning.' },
      { name: '30-Min 1-on-1 Session', price: '$55', location: 'Structure CCSP', note: 'Valid 1 month. Focused strength & mobility training.' },
      { name: '1-Hour 1-on-1 Session', price: '$100', location: 'Structure CCSP', note: 'Valid 1 month. Full individualized workout session.' },
      { name: 'Athletic Balance Class', price: '$240', location: 'Valid 1 Month', note: 'Targeted balance, stability & neuromuscular control.' },
      { name: 'Youth Sports Performance Class', price: '$30', location: '86 Hilltop Village Center Dr', note: 'Speed, strength, balance & coordination. Contact us for next open cohort.' },
      { name: '7-Day Risk-Free Training Trial', price: '$29', location: 'Contact for Availability', note: 'Includes 2 small group sessions, unlimited gym access, custom plan, 1 class & consult.' }
    ]
  },

  testimonials: [
    {
      quote: 'Dr. Benton has worked a miracle… my pain was easily a 10 and now is nearly gone. The staff is so friendly and helpful!',
      author: 'Tom Corbett',
      tag: 'Google 5-Star Review · Chiropractic Care'
    },
    {
      quote: 'Dr. Feder and staff have helped me to fix or improve many of the nagging injuries I accumulated from years of physical labor and sports. Words cannot describe what an improvement they have made in my quality of life! Five stars are not enough!',
      author: 'Andrew H.',
      tag: 'Verified Patient · Chronic Injury Recovery'
    },
    {
      quote: 'I canceled the MRI and the surgical consult and my pain level is almost non-existent—this thing has been amazing. I am 90% back to work already.',
      author: 'Joe',
      tag: 'Shockwave RPW Therapy · Low Back Injury'
    },
    {
      quote: 'How is this even possible after only one treatment? I can’t believe how good I feel and how much motion I have after months of therapy, injections, and medication.',
      author: 'Diane',
      tag: 'Shockwave RPW Therapy · Cervical Degeneration'
    },
    {
      quote: 'Pilates has helped my flexibility, balance, SI joint, and frozen shoulder—I can put my socks on standing up again! Maureen is a great teacher and Pilates makes you feel full of energy.',
      author: 'Kim S.',
      tag: 'The Studio · Classic Pilates'
    },
    {
      quote: 'The Studio is an awesome place to refuel your body, mind and spirit each week. The instructors are excellent and I’m always at peace when I am there!',
      author: 'Samantha B.',
      tag: 'The Studio · Hatha Yoga'
    }
  ],

  faqs: [
    // Chiropractic FAQs
    {
      cat: 'chiropractic',
      q: 'Are Chiropractors real doctors?',
      a: 'Yes. Doctors of Chiropractic (D.C.) complete extensive undergraduate pre-medical coursework followed by a rigorous doctoral degree in chiropractic medicine—including thousands of clinical hours in anatomy, neurology, orthopedics, radiology, and manual diagnosis—and must pass national board examinations and state licensure.'
    },
    {
      cat: 'chiropractic',
      q: 'Are spinal adjustments dangerous?',
      a: 'Chiropractic spinal adjustments are extremely safe when performed by licensed chiropractors. In fact, chiropractic adjustments are widely recognized as among the safest, most conservative drug-free treatments available for most back, neck, and joint problems.'
    },
    {
      cat: 'chiropractic',
      q: 'Do spinal adjustments hurt?',
      a: 'Most patients experience immediate relief and find adjustments very comfortable. Depending on your condition and preference, our doctors tailor force—from classic Diversified manual care to ultra-gentle Activator instrument and Cox Flexion-Distraction techniques. Mild temporary soreness (similar to starting a new workout) can occasionally occur as tight joints begin moving again.'
    },
    {
      cat: 'chiropractic',
      q: 'Do I have to continue care for the rest of my life?',
      a: 'Not at all. Your treatment plan is built around your personal goals—whether that is quick relief from an acute injury or ongoing preventative performance care. Many patients choose periodic wellness visits simply because they feel, move, and perform better, just like maintaining regular exercise or dental checkups.'
    },
    {
      cat: 'chiropractic',
      q: 'Do you treat anything else besides back pain?',
      a: 'Yes! Because the spine protects the central nervous system and coordinates whole-body biomechanics, we treat neck pain, headaches, migraines, sciatica, knee osteoarthritis, plantar fasciitis, shoulder and hip injuries, sports performance limitations, scoliosis, carpal tunnel, auto/work injuries, and even support patients dealing with chronic pain, fibromyalgia, jaw pain, allergies, menstrual pain (dysmenorrhea), and pediatric wellness.'
    },
    {
      cat: 'chiropractic',
      q: 'Is Chiropractic care expensive?',
      a: 'Chiropractic care is one of the most cost-effective healthcare options—often helping patients avoid costly surgeries, ongoing prescriptions, or repeated injections. We work with major chiropractic insurance carriers, accept VA Community Care, Auto Accident, and Workers Comp cases, and offer affordable cash & payment plans.'
    },
    {
      cat: 'chiropractic',
      q: 'Is there scientific backing for Chiropractic care?',
      a: 'Yes. Decades of peer-reviewed clinical trials and major medical guidelines (including the American College of Physicians and National Library of Medicine) support spinal manipulation, soft-tissue rehabilitation, laser therapy, and active exercise as first-line evidence-based care for musculoskeletal pain.'
    },

    // Spinal Decompression FAQs
    {
      cat: 'decompression',
      q: 'Is DTS Spinal Decompression Therapy new?',
      a: 'Although spinal traction has been used for thousands of years, modern computer-guided Decompression Traction System (DTS) therapy is a relatively recent clinical breakthrough. Once available only in hospitals, it is now safely delivered in-office and helps over 50,000 patients every year.'
    },
    {
      cat: 'decompression',
      q: 'How long will my DTS treatment program be?',
      a: 'Each treatment plan is determined by the individual patient’s specific spinal condition, disc severity, and clinical goals following a thorough exam and review of any imaging.'
    },
    {
      cat: 'decompression',
      q: 'Will DTS Therapy hurt and is it safe?',
      a: 'DTS Therapy is very gentle, safe, and non-invasive. Most patients describe a comfortable, rhythmic stretching sensation along the spine—many even relax or doze off during sessions. Computer sensors continuously monitor tension to prevent muscle guarding.'
    },
    {
      cat: 'decompression',
      q: 'How much does DTS Spinal Decompression cost?',
      a: 'Costs depend on the number of sessions recommended for your diagnosis and whether insurance benefits apply. We review all transparent pricing and affordable payment options with you upfront before beginning care.'
    },

    // Knee Pain Restore Protocol FAQs
    {
      cat: 'knee',
      q: 'What is the Restore Protocol for Chronic Knee Pain?',
      a: 'Our FDA-cleared, non-surgical Restore Protocol targets long-term joint health and mobility by combining Atomic Spin PEMF Knee Therapy, wearable Electromagnetic Infrared Therapy, and Advanced Joint Nutrition—alongside structural, neurologic, and metabolic evaluation.'
    },
    {
      cat: 'knee',
      q: 'How quickly do knee patients typically see results?',
      a: 'While every joint is unique, many patients begin noticing reduced stiffness, less inflammation, and easier movement within just the first few sessions. Peer-reviewed studies on our infrared modality have reported up to 90% knee pain reduction.'
    },
    {
      cat: 'knee',
      q: 'Is the Restore Protocol safe and suitable for all ages?',
      a: 'Yes! Because it is completely non-invasive and drug-free with minimal to no side effects, it is suitable for adults and seniors of all ages—including those wanting a safer, faster-recovery alternative to knee replacement surgery or steroid injections.'
    },
    {
      cat: 'knee',
      q: 'How do Radial Pressure Wave (RPW) and rehabilitation fit into knee care?',
      a: 'When appropriate, we integrate SRPW Radial Pressure Wave therapy to stimulate stubborn connective tissue healing plus targeted rehabilitation exercises to rebuild quad, hip, and joint-stabilizing muscle strength.'
    },
    {
      cat: 'knee',
      q: 'Does insurance cover Chronic Knee Pain care?',
      a: 'Coverage varies by plan. Our Eureka team assists directly with insurance inquiries and offers flexible financing options so care remains accessible. Call Brooklyn at (636) 938-9310 to review your options.'
    }
  ],

  glossary: [
    { term: 'Activator Method', def: 'A gentle, low-force chiropractic technique using a specialized spring-loaded hand instrument to deliver precise adjustments—safe for all ages including children.' },
    { term: 'Active Release Technique (ART)', def: 'A patented, movement-based soft-tissue massage technique that resolves scar tissue and adhesions in muscles, tendons, ligaments, fascia, and nerves.' },
    { term: 'Acupressure', def: 'A hands-on therapy applying targeted finger pressure to specific anatomical points to release muscle tension, calm pain signals, and promote circulation.' },
    { term: 'Alternative Medicine', def: 'Healthcare practices used in place of conventional drug or surgical interventions to support natural recovery and whole-body balance.' },
    { term: 'Chiropractic', def: 'From the Greek meaning "done by hand"—a healthcare profession focused on diagnosing and manually treating musculoskeletal and nervous system disorders.' },
    { term: 'Chiropractic Adjustment', def: 'A precise, controlled movement applied to a spinal or extremity joint to restore motion, improve alignment, and support optimal nervous system function.' },
    { term: 'Chiropractor', def: 'A licensed Doctor of Chiropractic (D.C.) trained in spinal biomechanics, neurology, orthopedics, manual therapy, and whole-person rehabilitation.' },
    { term: 'Complementary Medicine', def: 'Evidence-informed natural therapies—such as chiropractic, massage, yoga, and nutrition—integrated alongside conventional medical care.' },
    { term: 'Cox Flexion-Distraction', def: 'A gentle, non-force spinal decompression technique performed on a specialized moving table to relieve disc pressure and restore spinal motion.' },
    { term: 'Decompression Traction System (DTS)', def: 'Computer-controlled spinal decompression therapy relieving pressure on herniated, bulging, or degenerated discs in the neck and lower back.' },
    { term: 'Dietary Supplement', def: 'Targeted vitamins, minerals, enzymes, amino acids, or botanicals used to correct nutritional deficiencies and support cellular & joint healing.' },
    { term: 'Diversified Technique', def: 'The most widely practiced manual chiropractic adjusting method using precise hands-on thrusts to restore normal joint biomechanics.' },
    { term: 'Dysmenorrhea', def: 'Painful menstrual cramping that may respond positively to pelvic/lumbar alignment, nervous system balance, and holistic wellness support.' },
    { term: 'Electric Stimulation', def: 'Therapeutic low-level electrical currents applied to muscles to calm acute spasms, reduce pain signals, and stimulate tissue circulation.' },
    { term: 'Graston Technique', def: 'Instrument-assisted soft-tissue mobilization using beveled stainless-steel tools to break down scar tissue and fascial restrictions.' },
    { term: 'Laser Therapy', def: 'Class IV deep tissue photobiomodulation (Lightforce®) that triggers cellular photochemical healing to reduce pain and deep inflammation without drugs.' },
    { term: 'Massage Therapy', def: 'Hands-on soft-tissue manipulation improving circulation, lymphatic flow, range of motion, muscle recovery, and nervous system calm.' },
    { term: 'Migraine', def: 'A recurrent, often intense headache condition frequently accompanied by tension or neurological sensitivity that can benefit from cervical and soft-tissue care.' },
    { term: 'Musculoskeletal System', def: 'The integrated framework of bones, spine, joints, muscles, tendons, ligaments, and fascia that enables human posture and movement.' },
    { term: 'Pilates', def: 'A disciplined movement method developed by Joseph Pilates strengthening the deep core "girdle of support," spinal alignment, balance, and flexibility.' },
    { term: 'Radial Pressure Wave (RPW) / Shockwave', def: 'Non-invasive acoustic wave therapy (ESWT) generating tissue oscillations to break up chronic tendonitis, stimulate blood flow, and speed healing.' },
    { term: 'Sciatica', def: 'Pain, tingling, or numbness radiating along the sciatic nerve from the lower back through the glute and down the leg, often caused by disc or joint irritation.' },
    { term: 'Wellness', def: 'An active, whole-person approach to health combining pain-free movement, spinal integrity, nutrition, fitness, and stress resilience.' },
    { term: 'Yoga', def: 'Mind-body movement practice integrating Hatha postures, breathwork, and mindfulness to build strength, flexibility, and inner calm.' }
  ],

  articles: [
    {
      category: 'Chiropractic Care',
      date: 'Featured Guide',
      author: 'Dr. Caleb Gorman, D.C.',
      title: 'How to Find a Good Chiropractor: A Complete Guide',
      summary: 'What credentials, movement assessments, and individualized care signs to look for when choosing a modern evidence-based chiropractic clinic.'
    },
    {
      category: 'Condition & Treatments',
      date: 'April 2025',
      author: 'Dr. Caleb Gorman, D.C.',
      title: 'Do You Have Plantar Fasciitis Pain? What the Latest Research Says Works (and What Doesn’t)',
      summary: 'Why passive rest often falls short—and how acoustic Shockwave RPW, progressive tendon loading, and soft-tissue mobility resolve stubborn heel pain.'
    },
    {
      category: 'Preventative Care',
      date: 'November 2024',
      author: 'Dr. Patrick Feder, D.C.',
      title: 'Comprehensive Chiropractic Now Offers VA Community Care for Veterans',
      summary: 'Proudly serving Eureka and St. Louis veterans with approved Veterans Affairs Community Care chiropractic and sports rehabilitation services.'
    },
    {
      category: 'Athletic Performance',
      date: 'TPI Golf Insight',
      author: 'Titleist® Performance Institute',
      title: 'Does Swing Speed Matter in Golf? Mobility, Power & Spinal Mechanics',
      summary: 'How TPI biomechanical screenings identify hip, thoracic, and core restrictions holding back both distance and pain-free golf longevity.'
    }
  ],

  libraryCategories: [
    { name: 'Condition & Treatments', count: 10 },
    { name: 'Preventative Care', count: 9 },
    { name: 'Injury Rehab', count: 7 },
    { name: 'Athletic Performance', count: 6 },
    { name: 'Chiropractic Care', count: 6 },
    { name: 'Physical Therapy', count: 2 },
    { name: 'Nutrition', count: 1 }
  ]
};
